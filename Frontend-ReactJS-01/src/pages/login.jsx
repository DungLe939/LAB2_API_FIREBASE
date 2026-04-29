
import "../styles/auth.css";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    getAuthErrorMessage,
    handleRedirectLogin,
    loginWithEmail,
    loginWithGoogle,
} from "../services/authService";

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [info, setInfo] = useState("");

    useEffect(() => {
        const checkRedirect = async () => {
            const user = await handleRedirectLogin();
            if (user) {
                navigate("/");
            }
        };
        checkRedirect();
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setInfo("");
        try {
            await loginWithEmail(email, password);
            navigate("/");
        } catch (err) {
            setError(getAuthErrorMessage(err));
            console.error(err);
        }
    };

    const handleGoogle = async () => {
        setError("");
        setInfo("");
        try {
            const user = await loginWithGoogle();
            if (user) {
                navigate("/");
            } else {
                setInfo("Redirecting to Google...");
            }
        } catch (err) {
            setError(getAuthErrorMessage(err));
            console.error(err);
        }
    };

    return (
        <div className="auth-shell min-h-screen">
            <div className="auth-orb auth-orb-1" />
            <div className="auth-orb auth-orb-2" />

            <div className="auth-grid">
                <section className="auth-panel auth-fade-1">
                    <span className="auth-pill">Secure sign-in</span>
                    <h1 className="auth-brand text-4xl lg:text-5xl text-white">
                        Pick up right where you left off.
                    </h1>
                    <p className="text-lg text-slate-400 leading-relaxed">
                        Keep your tasks synced across devices with Firebase-backed auth.
                        Log in once, then focus on finishing what matters.
                    </p>

                    <div className="auth-list auth-fade-2">
                        <div className="auth-list-item">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-700">
                                ✓
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800">Trusted sign-in</p>
                                <p className="text-sm text-slate-500">Firebase handles the heavy lifting for you.</p>
                            </div>
                        </div>
                        <div className="auth-list-item">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center text-amber-700">
                                ⏱
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800">Quick access</p>
                                <p className="text-sm text-slate-500">Jump back to your todo list in seconds.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="auth-card auth-fade-3">
                    <div className="mb-6">
                        <p className="text-sm font-semibold text-emerald-400">Welcome back</p>
                        <h2 className="text-2xl font-bold text-white">Sign in to TodoFlow</h2>
                        <p className="text-sm text-slate-400">Use your email or Google account.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                                required
                            />
                        </div>

                        {error && <p className="text-sm text-red-600">{error}</p>}
                        {info && <p className="text-sm text-emerald-700">{info}</p>}

                        <button
                            type="submit"
                            className="w-full bg-emerald-600 text-white rounded-lg py-2.5 font-semibold hover:bg-emerald-700 transition-colors"
                        >
                            Sign In
                        </button>
                    </form>

                    <div className="my-4 flex items-center gap-3">
                        <div className="h-px flex-1 bg-slate-200" />
                        <span className="text-xs text-slate-400">OR</span>
                        <div className="h-px flex-1 bg-slate-200" />
                    </div>

                    <button
                        className="w-full border border-slate-200 rounded-lg py-2.5 font-semibold google-btn transition-all"
                        onClick={handleGoogle}
                    >
                        Continue with Google
                    </button>

                    <p className="text-sm text-slate-500 mt-6">
                        Don't have an account?{" "}
                        <Link to="/register" className="text-emerald-400 hover:underline font-semibold">
                            Sign up
                        </Link>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default LoginPage;