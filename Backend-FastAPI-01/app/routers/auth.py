import os

import requests
from fastapi import APIRouter, Depends, HTTPException

from app.dependencies.auth import get_current_user
from app.schemas.auth import AuthResponse, LoginRequest, SignupRequest

router = APIRouter(prefix="/auth", tags=["auth"])


def _get_firebase_api_key() -> str:
    api_key = os.getenv("FIREBASE_WEB_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="Missing FIREBASE_WEB_API_KEY")
    return api_key


def _firebase_error(response: requests.Response) -> str:
    try:
        data = response.json()
        return data.get("error", {}).get("message", "Firebase error")
    except ValueError:
        return "Firebase error"


def _auth_response(data: dict) -> AuthResponse:
    return AuthResponse(
        email=data.get("email"),
        uid=data.get("localId"),
        idToken=data.get("idToken"),
        refreshToken=data.get("refreshToken"),
    )


@router.post("/signup", response_model=AuthResponse)
def signup(payload: SignupRequest):
    api_key = _get_firebase_api_key()
    response = requests.post(
        f"https://identitytoolkit.googleapis.com/v1/accounts:signUp?key={api_key}",
        json={
            "email": payload.email,
            "password": payload.password,
            "returnSecureToken": True,
        },
        timeout=20,
    )

    if not response.ok:
        raise HTTPException(status_code=400, detail=_firebase_error(response))

    return _auth_response(response.json())


@router.post("/login", response_model=AuthResponse)
def login(payload: LoginRequest):
    api_key = _get_firebase_api_key()
    response = requests.post(
        f"https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key={api_key}",
        json={
            "email": payload.email,
            "password": payload.password,
            "returnSecureToken": True,
        },
        timeout=20,
    )

    if not response.ok:
        raise HTTPException(status_code=401, detail=_firebase_error(response))

    return _auth_response(response.json())


@router.get("/me")
def me(user=Depends(get_current_user)):
    return {
        "email": user.get("email"),
        "uid": user.get("uid"),
    }