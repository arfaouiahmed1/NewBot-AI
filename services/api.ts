import type { ChatMessage, Classification, WebGroundingSource } from '../types';

async function post(path: string, body: unknown): Promise<Response> {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    const detail = await response.json().then(d => d.detail).catch(() => null);
    throw new Error(typeof detail === 'string' ? detail : `Request failed (${response.status})`);
  }
  return response;
}

export async function classify(text: string, explain: boolean): Promise<Classification> {
  return (await post('/api/classify', { text, explain })).json();
}

/** Streams the assistant's reply, one JSON object per line. */
export async function* chat(messages: ChatMessage[]): AsyncGenerator<{ text: string; sources: WebGroundingSource[] }> {
  const response = await post('/api/chat', { messages: messages.map(({ sender, text }) => ({ sender, text })) });
  const reader = response.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) return;
    buffer += value;
    const lines = buffer.split('\n');
    buffer = lines.pop()!;
    for (const line of lines) {
      const chunk = JSON.parse(line);
      if (chunk.error) throw new Error(chunk.error);
      yield chunk;
    }
  }
}
