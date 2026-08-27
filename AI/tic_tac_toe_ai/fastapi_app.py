from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from ai import get_best_move

app = FastAPI(title="Tic-Tac-Toe AI API")


# Allow Flask frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5000",
        "http://localhost:5000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class GameRequest(BaseModel):
    board: list[str]


@app.get("/")
def home():
    return {"message": "Tic-Tac-Toe AI API is running"}


@app.post("/ai-move")
def ai_move(request: GameRequest):
    move = get_best_move(request.board)

    return {
        "move": move,
        "player": "O"
    }