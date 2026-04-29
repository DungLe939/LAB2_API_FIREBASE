import json
import os

import firebase_admin
from dotenv import load_dotenv
from firebase_admin import credentials, firestore

load_dotenv()


def init_firebase_admin():
    if firebase_admin._apps:
        return

    cred_json = os.getenv("FIREBASE_ADMIN_CREDENTIALS_JSON")
    cred_path = os.getenv("FIREBASE_ADMIN_CREDENTIALS") or os.getenv("GOOGLE_APPLICATION_CREDENTIALS")

    if cred_json:
        cred = credentials.Certificate(json.loads(cred_json))
    elif cred_path:
        cred = credentials.Certificate(cred_path)
    else:
        raise RuntimeError(
            "Missing Firebase Admin credentials. Set FIREBASE_ADMIN_CREDENTIALS or FIREBASE_ADMIN_CREDENTIALS_JSON."
        )

    firebase_admin.initialize_app(cred)


def get_firestore():
    init_firebase_admin()
    return firestore.client()