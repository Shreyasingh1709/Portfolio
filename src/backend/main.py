
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import httpx
import os

load_dotenv()

app = FastAPI(title="Portfolio AI Assistant")

# Allow Angular frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:4200",
        "https://portfolio-y4vu.onrender.com"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Model selected for the portfolio assistant
MODEL_NAME = "gemini-3.5-flash-lite"

GEMINI_URL = (
    f"https://generativelanguage.googleapis.com/v1beta/"
    f"models/{MODEL_NAME}:generateContent"
)


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def home():
    return {
        "message": "Portfolio AI Assistant Backend is running!"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "gemini_configured": bool(GEMINI_API_KEY)
    }


@app.post("/chat")
async def chat(request: ChatRequest):

    if not GEMINI_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is not configured."
        )

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Please enter a question."
        )

    payload = {
        "systemInstruction": {
            "parts": [{
                "text": (
                    "You are a friendly and helpful AI assistant "
                    "on a developer's portfolio website. "
                    "Give clear, concise and useful answers."
                )
            }]
        },
        "contents": [{
            "role": "user",
            "parts": [{"text": question}]
        }],
        "generationConfig": {
            "temperature": 0.7,
            "maxOutputTokens": 400
        }
    }

    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY
    }

    try:
        async with httpx.AsyncClient(timeout=45.0) as client:
            response = await client.post(
                GEMINI_URL,
                headers=headers,
                json=payload
            )

        if response.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"Gemini API error ({response.status_code}): "
                       f"{response.text}"
            )

        result = response.json()

        answer = result["candidates"][0]["content"]["parts"][0]["text"]

        return {"answer": answer}

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="Could not connect to Gemini. Please try again."
        )

    except (KeyError, IndexError, TypeError):
        raise HTTPException(
            status_code=502,
            detail="Gemini returned an unexpected response."
        )
