# 🚀 MiMo Content Studio

AI-powered content generation web application built on **Xiaomi MiMo-V2.5-Pro** model via the MiMo API Platform.

![MiMo Content Studio](https://img.shields.io/badge/Powered%20by-Xiaomi%20MiMo-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **💬 AI Chat** — Conversational interface powered by MiMo-V2.5-Pro with context memory
- **📝 Article Generation** — Create well-structured articles from topics
- **📱 Social Media Posts** — Generate engaging content for Twitter/X, LinkedIn, Instagram
- **📧 Email Writer** — Professional email drafting assistant
- **📋 Text Summarization** — Condense long texts into key points
- **🌐 Translation** — Multi-language translation (EN, ZH, ID, JA, KO)
- **💻 Code Generation** — Generate clean, documented code snippets

## Tech Stack

- **Frontend:** React 18 + Vite
- **Backend:** Node.js + Express
- **AI Model:** Xiaomi MiMo-V2.5-Pro (via OpenAI-compatible API)
- **Deployment:** Docker / Vercel / any Node.js host

## Quick Start

```bash
# Clone the repo
git clone https://github.com/kofkdk/mimo-content-studio.git
cd mimo-content-studio

# Install dependencies
npm install
cd client && npm install && cd ..

# Configure API key
cp .env.example .env
# Edit .env with your MiMo API key from platform.xiaomimimo.com

# Build frontend
npm run build

# Start server
npm start
```

## Configuration

Create a `.env` file:

```env
MIMO_API_KEY=your-xiaomi-mimo-api-key
MIMO_BASE_URL=https://api.xiaomimimo.com/v1
MIMO_MODEL=MiMo-V2.5-Pro
PORT=3000
```

Get your API key at [platform.xiaomimimo.com](https://platform.xiaomimimo.com)

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/chat` | POST | Chat with MiMo model |
| `/api/generate` | POST | Generate content (article, social, email, etc.) |
| `/api/health` | GET | Health check |

### Chat Request

```json
{
  "messages": [
    {"role": "user", "content": "Hello!"}
  ]
}
```

### Generate Request

```json
{
  "type": "article|social|email|summary|translate|code",
  "prompt": "Your prompt here",
  "language": "en|zh|id|ja|ko"
}
```

## Architecture

```
mimo-content-studio/
├── server.js          # Express API server
├── client/            # React frontend (Vite)
│   ├── src/
│   │   ├── App.jsx    # Main application
│   │   └── App.css    # Styling
│   └── ...
├── .env.example       # Environment config template
├── Dockerfile         # Container deployment
└── README.md
```

## Use Cases

- **Content Creators** — Generate blog posts, social media content at scale
- **Developers** — Quick code generation and documentation
- **Business** — Professional email drafting, meeting summaries
- **Multilingual Teams** — Real-time translation across 5 languages

## Token Usage

This project leverages the MiMo-V2.5-Pro model which offers:
- 1T total parameters, 42B active
- 1M extended context window
- Agent-level performance matching Claude Opus 4.6

## License

MIT

## Acknowledgments

Built with [Xiaomi MiMo API Platform](https://platform.xiaomimimo.com) as part of the MiMo Orbit 100T Token Creator Incentive Program.
