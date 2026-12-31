from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Literal
import httpx
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

ollama_url = "http://localhost:11434/api/chat"
ollama_model = "qwen3:4b-instruct-2507-q4_K_M"

class Message(BaseModel):
    role: Literal["system", "user", "assistant"]
    content: str

class chatReq(BaseModel):
    messages: list[Message]

@app.post("/chat")
async def chat(request: chatReq):
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            response = await client.post(
                ollama_url, json={
                    "model" : ollama_model,
                    "messages": [message.model_dump() for message in request.messages],
                    "stream": False,
                },
            )
            response.raise_for_status()
    except httpx.TimeoutException as exc:
        raise HTTPException(status_code=504, detail="Ollama req timed out") from exc
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail="ollama returned status {exc.response.status_code}",)from exc
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to Ollama.",) from exc

    data = response.json()
    return {"reply": data["message"]["content"],
            "model": data.get("model", ollama_model),}


