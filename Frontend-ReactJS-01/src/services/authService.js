import {
    createUserWithEmailAndPassword,
    getRedirectResult,
    signInWithEmailAndPassword,
    signInWithPopup,
    signInWithRedirect,
    signOut,
} from "firebase/auth";

import { auth, googleProvider } from "./firebase";

const TOKEN_KEY = "idToken";

const persistToken = async (user) => {
    const token = await user.getIdToken();
    localStorage.setItem(TOKEN_KEY, token);
    return token;
};

const clearToken = () => {
    localStorage.removeItem(TOKEN_KEY);
};

const getToken = () => localStorage.getItem(TOKEN_KEY);

const registerWithEmail = async (email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await persistToken(result.user);
    return result.user;
};

const loginWithEmail = async (email, password) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    await persistToken(result.user);
    return result.user;
};

const loginWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        await persistToken(result.user);
        return result.user;
    } catch (error) {
        if (error?.code === "auth/popup-blocked" || error?.code === "auth/popup-closed-by-user") {
            await signInWithRedirect(auth, googleProvider);
            return null;
        }
        throw error;
    }
};

const handleRedirectLogin = async () => {
    const result = await getRedirectResult(auth);
    if (result?.user) {
        await persistToken(result.user);
        return result.user;
    }
    return null;
};

const logout = async () => {
    await signOut(auth);
    clearToken();
};

const getAuthErrorMessage = (error) => {
    switch (error?.code) {
        case "auth/unauthorized-domain":
            return "Domain is not authorized. Add http://localhost:5173 in Firebase Auth settings.";
        case "auth/popup-blocked":
            return "Popup is blocked. Allow popups or we will redirect you.";
        case "auth/popup-closed-by-user":
            return "Popup was closed before completing sign-in.";
        case "auth/invalid-credential":
        case "auth/wrong-password":
            return "Invalid email or password.";
        case "auth/user-not-found":
            return "Account not found. Please sign up first.";
        case "auth/email-already-in-use":
            return "Email is already in use.";
        case "auth/weak-password":
            return "Password should be at least 6 characters.";
        case "auth/operation-not-allowed":
            return "Auth provider is not enabled in Firebase.";
        default:
            return error?.message || "Authentication failed. Please try again.";
    }
};

export { registerWithEmail, loginWithEmail, loginWithGoogle, handleRedirectLogin, logout, getToken, getAuthErrorMessage };
