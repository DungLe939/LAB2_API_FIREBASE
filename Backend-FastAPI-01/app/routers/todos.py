from fastapi import APIRouter, Depends, HTTPException

from app.dependencies.auth import get_current_user
from app.schemas.todo import TodoCreate, TodoOut, TodoUpdate
from app.services.todo_service import create_todo, delete_todo, list_todos, update_todo

router = APIRouter(prefix="/api/todos", tags=["todos"])


@router.get("", response_model=list[TodoOut])
def get_todos(user=Depends(get_current_user)):
    return list_todos(user["uid"])


@router.post("", response_model=TodoOut)
def create_todo_api(payload: TodoCreate, user=Depends(get_current_user)):
    return create_todo(user["uid"], payload)


@router.put("/{todo_id}", response_model=TodoOut)
def update_todo_api(todo_id: str, payload: TodoUpdate, user=Depends(get_current_user)):
    updated = update_todo(user["uid"], todo_id, payload)
    if not updated:
        raise HTTPException(status_code=404, detail="Todo not found")
    return updated


@router.delete("/{todo_id}")
def delete_todo_api(todo_id: str, user=Depends(get_current_user)):
    ok = delete_todo(user["uid"], todo_id)
    if not ok:
        raise HTTPException(status_code=404, detail="Todo not found")
    return {"message": "Todo deleted"}
