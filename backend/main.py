import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

TOOLS_PATH = Path(__file__).parent / "config" / "tools.json"

app = FastAPI(title="Atria Tools API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


def load_tools() -> list[dict]:
    # Read on every request so edits to tools.json apply without a restart
    return json.loads(TOOLS_PATH.read_text(encoding="utf-8"))


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/tools")
def list_tools():
    return load_tools()


@app.get("/api/tools/{tool_id}")
def get_tool(tool_id: str):
    for tool in load_tools():
        if tool["id"] == tool_id:
            return tool
    raise HTTPException(status_code=404, detail="Tool not found")
