# NewsBot AI

A React + Vite prototype of a news app: a feed, an article deep-dive page, a forecast page and a chat assistant backed by the Gemini API. Most data in the UI is mock data from `constants.ts`.

## Setup

1. `npm install`
2. Create `.env.local` with `GEMINI_API_KEY=<your key>` (needed for the assistant only).
3. `npm run dev` (http://localhost:3000)

`npm run build` makes a production build. Note that Vite inlines the key into the client bundle, so do not deploy a build made with a real key.
