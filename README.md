# FluentMate AI

A responsive English practice MVP built with React, TypeScript, Vite, and an optional server-side OpenAI conversation endpoint.

## Start

1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env`, then optionally add `OPENAI_API_KEY` (and `OPENAI_MODEL`).
4. Run `npm run start` and open the Vite URL shown in the terminal.

Without an API key the conversation UI, browser speech, curriculum, vocabulary, and local progress work; the coach returns a friendly local follow-up. Speech recognition needs browser support and microphone permission. Voice output uses browser speech synthesis.

Data is stored in localStorage on this browser. Reset it in Settings. The daily plan contains five practice areas totalling 180 minutes; this MVP records speaking elapsed time and manually completed practice can be added in later sessions. The API never sends an API key to the browser.
