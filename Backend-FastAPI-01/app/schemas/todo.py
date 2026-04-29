from pydantic import BaseModel


class TodoCreate(BaseModel):
    name: str


class TodoUpdate(BaseModel):
    name: str | None = None
    done: bool | None = None


class TodoOut(BaseModel):
    id: str
    name: str
    done: bool
