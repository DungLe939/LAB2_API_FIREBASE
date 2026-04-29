from datetime import datetime, timezone

from firebase_admin import firestore

from app.core.firebase_config import get_firestore
from app.schemas.todo import TodoCreate, TodoUpdate

COLLECTION = "todos"


def _doc_to_todo(doc) -> dict:
    data = doc.to_dict() or {}
    return {
        "id": doc.id,
        "name": data.get("name", ""),
        "done": bool(data.get("done", False)),
    }


def _user_collection(uid: str):
    db = get_firestore()
    return db.collection("users").document(uid).collection(COLLECTION)


def list_todos(uid: str) -> list[dict]:
    docs = (
        _user_collection(uid)
        .order_by("createdAt", direction=firestore.Query.DESCENDING)
        .stream()
    )
    return [_doc_to_todo(doc) for doc in docs]


def create_todo(uid: str, payload: TodoCreate) -> dict:
    data = {
        "name": payload.name,
        "done": False,
        "createdAt": datetime.now(timezone.utc),
        "updatedAt": datetime.now(timezone.utc),
    }

    doc_ref = _user_collection(uid).document()
    doc_ref.set(data)

    return {"id": doc_ref.id, "name": data["name"], "done": data["done"]}


def update_todo(uid: str, todo_id: str, payload: TodoUpdate) -> dict | None:
    doc_ref = _user_collection(uid).document(todo_id)
    snapshot = doc_ref.get()
    if not snapshot.exists:
        return None

    updates = payload.model_dump(exclude_none=True)
    if updates:
        updates["updatedAt"] = datetime.now(timezone.utc)
        doc_ref.update(updates)

    return _doc_to_todo(doc_ref.get())


def delete_todo(uid: str, todo_id: str) -> bool:
    doc_ref = _user_collection(uid).document(todo_id)
    snapshot = doc_ref.get()
    if not snapshot.exists:
        return False

    doc_ref.delete()
    return True
