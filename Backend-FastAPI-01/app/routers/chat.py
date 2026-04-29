import os
import requests
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Dict
from app.dependencies.auth import get_current_user
from app.services.chat_service import list_chat_history, save_chat_message

router = APIRouter(prefix="/api/chat", tags=["chat"])

class ChatRequest(BaseModel):
    message: str

@router.get("/history")
async def get_history(user=Depends(get_current_user)):
    history = list_chat_history(user["uid"])
    # If history is empty, the frontend will show the default welcome message
    return {"history": history}

@router.post("")
async def chat_with_ai(request: ChatRequest, user=Depends(get_current_user)):
    api_key = os.getenv("DEEPSEEK_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="DeepSeek API key not configured")

    uid = user["uid"]
    
    # Get recent history from Firestore for context
    db_history = list_chat_history(uid, limit=20)
    
    # DeepSeek is OpenAI compatible
    url = "https://api.deepseek.com/chat/completions"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }

    # Prepare messages for DeepSeek
    messages = [{"role": "system", "content": "Bạn là trợ lý AI thông minh của ứng dụng TodoFlow. Hãy trả lời ngắn gọn, thân thiện và hỗ trợ người dùng quản lý công việc."}]
    
    for msg in db_history:
        role = "assistant" if msg["role"] == "ai" else "user"
        messages.append({"role": role, "content": msg["content"]})
    
    messages.append({"role": "user", "content": request.message})

    payload = {
        "model": "deepseek-chat",
        "messages": messages,
        "stream": False
    }

    try:
        # Save user message to Firestore
        save_chat_message(uid, "user", request.message)

        response = requests.post(url, headers=headers, json=payload, timeout=30)
        response.raise_for_status()
        data = response.json()
        
        ai_message = data["choices"][0]["message"]["content"]
        
        # Save AI response to Firestore
        save_chat_message(uid, "ai", ai_message)
        
        return {"response": ai_message}
    except requests.exceptions.RequestException as e:
        print(f"DeepSeek API Error: {e}")
        raise HTTPException(status_code=500, detail="Failed to connect to DeepSeek API")
