"""Serves the classifier and keeps the Gemini key on the server."""

import json
import logging
import os
from functools import lru_cache
from typing import Literal

from fastapi import FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from ml import explain

CHAT_MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")
SYSTEM_PROMPT = (
    "You are NewsBot Assistant, a research assistant inside a news application. "
    "Use Google Search for recent events and cite the pages you used. "
    "Be neutral and concise, and format answers in Markdown."
)

app = FastAPI(title="NewsBot API")
log = logging.getLogger("newsbot")


class ClassifyRequest(BaseModel):
    text: str = Field(min_length=1, max_length=2000)
    explain: bool = False


class Message(BaseModel):
    sender: Literal["user", "bot"]
    text: str = Field(max_length=20000)


class ChatRequest(BaseModel):
    messages: list[Message] = Field(min_length=1, max_length=50)


@lru_cache(maxsize=1)
def model():
    return explain.load_model()


@app.post("/api/classify")
def classify(request: ClassifyRequest):
    try:
        classifier = model()
    except FileNotFoundError:
        raise HTTPException(503, "No model yet. Run: python -m ml.train")
    run = explain.explain if request.explain else explain.predict
    return run(classifier, request.text)


def stream_reply(messages):
    """Yield one JSON object per line: {text, sources} or {error}."""
    from google import genai
    from google.genai import types

    contents = [
        types.Content(
            role="user" if m.sender == "user" else "model",
            parts=[types.Part(text=m.text)],
        )
        for m in messages
    ]
    try:
        client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
        stream = client.models.generate_content_stream(
            model=CHAT_MODEL,
            contents=contents,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                tools=[types.Tool(google_search=types.GoogleSearch())],
            ),
        )
        for chunk in stream:
            metadata = chunk.candidates[0].grounding_metadata if chunk.candidates else None
            sources = [
                {"uri": g.web.uri, "title": g.web.title or ""}
                for g in (metadata.grounding_chunks or [] if metadata else [])
                if g.web and g.web.uri
            ]
            yield json.dumps({"text": chunk.text or "", "sources": sources}) + "\n"
    except Exception:
        log.exception("Gemini request failed")
        yield json.dumps({"error": "The assistant could not reach Gemini."}) + "\n"


@app.post("/api/chat")
def chat(request: ChatRequest):
    if not os.environ.get("GEMINI_API_KEY"):
        raise HTTPException(503, "The assistant needs GEMINI_API_KEY on the server.")
    return StreamingResponse(stream_reply(request.messages), media_type="application/x-ndjson")
