# Atria University — AI Tools Portal

A landing site for Atria University's AI learning tools: **Course Copilot**, **Rehit**, **Tool A**, and **Video Tutorials**. Each tool is shown as a card with a description and a button that redirects to the tool.

## Structure

```
atria-website/
├── frontend/          # React + Vite + Tailwind CSS
│   └── src/
│       ├── components/   # Navbar, Hero, ToolsGrid, ToolCard, Footer, icons
│       └── data/         # Fallback tool data (used if API is down)
└── backend/           # Python + FastAPI
    ├── main.py           # GET /api/tools, GET /api/tools/:id, GET /api/health
    ├── requirements.txt
    └── config/tools.json # Tool names, descriptions, and redirect URLs
```

## Running locally

**Backend** (port 5001):

```bash
cd backend
python3 -m venv venv
./venv/bin/pip install -r requirements.txt
./venv/bin/uvicorn main:app --port 5001 --reload
```

**Frontend** (port 5173, proxies `/api` to the backend):

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

## Updating tool links and descriptions

Edit `backend/config/tools.json` — changes apply on the next page refresh, no server restart needed. The current `url` values are placeholders (`example.com`); replace them with the real tool URLs. "Tool A" is marked `"status": "coming-soon"`, which disables its button; change it to `"live"` when ready.

## Production build

```bash
cd frontend && npm run build   # outputs to frontend/dist/
```
