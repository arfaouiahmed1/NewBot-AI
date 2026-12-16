import pytest
from fastapi.testclient import TestClient
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

from api import app as api

client = TestClient(api.app)


@pytest.fixture
def toy_model(monkeypatch):
    texts = ["profit rose", "sales grew", "profit fell", "sales dropped", "the meeting is today", "the office is here"]
    labels = ["positive", "positive", "negative", "negative", "neutral", "neutral"]
    model = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(texts, labels)
    monkeypatch.setattr(api, "model", lambda: model)


def test_classify_returns_label_probabilities_and_words(toy_model):
    body = client.post("/api/classify", json={"text": "profit rose", "explain": True}).json()
    assert body["label"] == "positive"
    assert sum(body["probabilities"].values()) == pytest.approx(1)
    assert {w["word"] for w in body["words"]} <= {"profit", "rose"}


def test_classify_explains_only_when_asked(toy_model):
    assert "words" not in client.post("/api/classify", json={"text": "profit rose"}).json()


@pytest.mark.parametrize("payload", [{}, {"text": ""}, {"text": "x" * 2001}])
def test_classify_rejects_bad_input(payload):
    assert client.post("/api/classify", json=payload).status_code == 422


def test_classify_says_how_to_train_when_there_is_no_model(monkeypatch):
    def missing():
        raise FileNotFoundError

    monkeypatch.setattr(api, "model", missing)
    response = client.post("/api/classify", json={"text": "profit rose"})
    assert response.status_code == 503
    assert "ml.train" in response.json()["detail"]


def test_chat_without_a_key_is_refused(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    response = client.post("/api/chat", json={"messages": [{"sender": "user", "text": "hi"}]})
    assert response.status_code == 503
