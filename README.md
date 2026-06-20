# Financial Education Assistant — Local Stub Server

This repository contains a single-file frontend `index.html` and a small Node.js Express stub server `server.js` that serves the frontend and responds to POST /chat with a canned, helpful reply.

How to run locally (macOS / zsh):

1. Install dependencies:

```bash
cd /Users/ajayshankargiridharan/Desktop/Chatbot
npm install
```

2. Start the server:

```bash
npm start
```

This starts the server on http://localhost:3000 and serves `index.html` at `/`. Open that URL in your browser to try the chat.

What the server does:
- Serves static files from the folder (so `index.html` is available at `/`).
- POST /chat expects JSON `{ "message": "..." }` and returns `{ "response": "..." }`.
- Basic heuristics provide simple financial guidance for common topics.

Notes:
- The frontend POSTs to `/chat` (relative path), so running the server and opening `http://localhost:3000` is the simplest way to try the full round-trip without CORS issues.
- This is a local stub meant for development and testing only — do not expose it publicly without adding proper security and rate-limiting.

Running the server
------------------

This starts the server on http://localhost:3000 and serves `index.html` at `/`. Open that URL in your browser to try the chat.

To run locally (macOS / zsh):

```bash
cd /Users/ajayshankargiridharan/Desktop/Chatbot
npm install
npm start
```

The frontend POSTs to `/chat` (relative path), so running the server and opening `http://localhost:3000` is the simplest way to try the full round-trip without CORS issues. The server returns canned, helpful replies for development and testing.

If you want, I can also:
- Add a Node script to automatically open the browser when the server starts.
- Add a tiny test script that verifies the /chat endpoint.
- Convert this to a Python stub instead.
