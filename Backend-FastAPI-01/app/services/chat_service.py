from datetime import datetime, timezone
from firebase_admin import firestore
from app.core.firebase_config import get_firestore

COLLECTION = "chat_history"

def _user_chat_collection(uid: str):
    db = get_firestore()
    return db.collection("users").document(uid).collection(COLLECTION)

def list_chat_history(uid: str, limit: int = 50) -> list[dict]:
    docs = (
        _user_chat_collection(uid)
        .order_by("timestamp", direction=firestore.Query.ASCENDING)
        .limit(limit)
        .stream()
    )
    return [
        {
            "role": doc.to_dict().get("role"),
            "content": doc.to_dict().get("content"),
            "timestamp": doc.to_dict().get("timestamp")
        }
        for doc in docs
    ]

def save_chat_message(uid: str, role: str, content: str):
    data = {
        "role": role,
        "content": content,
        "timestamp": datetime.now(timezone.utc)
    }
    _user_chat_collection(uid).document().set(data)
