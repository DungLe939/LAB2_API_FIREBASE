import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from app.routers.auth import router as auth_router
from app.routers.todos import router as todos_router
from app.routers.chat import router as chat_router

app = FastAPI(title="Mika Backend")

load_dotenv()

cors_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
allowed_origins = [origin.strip() for origin in cors_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(todos_router)
app.include_router(chat_router)

@app.get("/")
def read_root():
    return {"message": "Welcome to TodoFlow API", "version": "1.0.0", "status": "running"}

@app.get("/health")
def health():
    return {"status": "ok"}