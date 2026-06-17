# AI Chat

A web-based chat interface for AI models built with React and Node.js/Express. Supports OpenAI and any local LLM with an OpenAI-compatible API (e.g. Ollama via [local-llm-rag](https://github.com/anatolii-semochko/local-llm-rag)).

![Chat interface](doc/Chat.png)

## Features

- Chat with **OpenAI** (gpt-4.1-mini) or a **local LLM** — switchable per session via dropdown
- System prompt support — create and assign prompts with context from the Settings tab
- Session history stored in `localStorage`; request/response logs with token counts
- Full-screen responsive layout (Bootstrap 5)
- Docker-first workflow with Make commands

## Architecture

```
Browser (localhost:3031 dev / :3030 prod)
    │
    ├── React frontend (Vite)
    │     Vite dev proxy: /api → Express :3007
    │
    └── Express server (container, port 3007)
          ├── POST /api/chat  →  OpenAI API
          └── POST /api/chat  →  Local LLM (host.docker.internal:LOCAL_LLM_PORT)
```

### Project structure

```
llm-chat/
├── server/
│   └── server.js              # Express API: /api/chat router + static serving
├── src/
│   ├── components/
│   │   ├── common/            # Popup, FormElements
│   │   ├── forms/main/
│   │   │   ├── Chat.jsx       # Message list + input, real LLM calls
│   │   │   ├── Header.jsx     # Model selector, New Chat button
│   │   │   ├── Tabs.jsx       # Sidebar tabs wrapper
│   │   │   └── tabs/
│   │   │       ├── Session.jsx
│   │   │       ├── Settings.jsx   # Prompt management
│   │   │       └── Logs.jsx
│   │   ├── Message.jsx
│   │   ├── MessageInput.jsx
│   │   └── MessageList.jsx
│   ├── contexts/
│   │   └── ChatContext.jsx    # Global state: model, prompt, sessions, messages
│   └── utils/
│       ├── cookies.js         # model, prompt, sessionId, sideBarTab
│       ├── localStorage.js    # chat messages, sessions, logs, prompts
│       └── sessionManager.js  # session lifecycle
├── doc/
│   └── Chat.png
├── .env                       # Local config (copy from .env.dist)
├── .env.dist                  # Config template
├── Dockerfile                 # Production image
├── Dockerfile.dev             # Development image
├── docker-compose.yml
├── Makefile
└── vite.config.js
```

## Quick start

### Requirements

- Docker + Docker Compose
- Make

### Setup

1. Copy the environment template:

```bash
cp .env.dist .env
```

2. Edit `.env` and fill in your values (see [Configuration](#configuration)).

3. Start:

```bash
# Production (http://localhost:3030)
make build

# Development with hot reload (http://localhost:3031)
make dev
```

## Configuration

All variables live in `.env`:

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3007` | Express server port inside the container |
| `CHAT_LOG_NUMBER_MESSAGES` | `100` | Max chat messages kept per session |
| `CHAT_LOG_NUMBER_SESSIONS` | `100` | Max sessions kept |
| `CHAT_LOG_NUMBER_LOGS` | `100` | Max log entries kept |
| `LOCAL_LLM_ADDRESS` | `host.docker.internal` | Hostname of the local LLM service |
| `LOCAL_LLM_PORT` | `3007` | Port of the local LLM service |
| `LOCAL_LLM_MODEL` | `qwen3:14b` | Model name sent to the local LLM |
| `LOCAL_LLM_API_KEY` | — | API key for the local LLM service |
| `LOCAL_LLM_TIMEOUT_MS` | `1800000` | Request timeout for local LLM (ms, 30 min default) |
| `OPENAI_API_KEY` | — | Your OpenAI API key |
| `OPENAI_MODEL` | `gpt-4.1-mini` | OpenAI model name |

> **Note:** `host.docker.internal` resolves to the Docker host on Linux via the `extra_hosts: host-gateway` entry in `docker-compose.yml`. If running locally without Docker, set `LOCAL_LLM_ADDRESS=127.0.0.1`.

## Make commands

| Command | Description |
|---|---|
| `make build` | Build and start the production container |
| `make dev` | Start the dev container with hot reload |
| `make start` | Start the production container (no rebuild) |
| `make stop` | Stop all containers |
| `make restart` | Stop → build → start |
| `make clean` | Remove containers and images |

## Local LLM

The local provider expects an **OpenAI-compatible** `/v1/chat/completions` endpoint. Tested with [local-llm-rag](https://github.com/anatolii-semochko/local-llm-rag) (Ollama backend, `qwen3:14b`).

> Large reasoning models (qwen3, DeepSeek-R1) can take minutes per request. The thinking mode is disabled by default in `local-llm-rag`'s `OllamaService` (`think: false`).

## Storage

All data is stored client-side:

| Storage | Key | Content |
|---|---|---|
| `localStorage` | `chat` | Message history |
| `localStorage` | `sessions` | Session index with summaries |
| `localStorage` | `logs` | Full request/response logs with token counts |
| `localStorage` | `prompts` | User-defined system prompts |
| `cookie` | `model` | Selected provider (`local` / `openai`) |
| `cookie` | `prompt` | Selected prompt name |
| `cookie` | `sessionId` | Active session ID |
| `cookie` | `sideBarTab` | Active sidebar tab |

## License

MIT
