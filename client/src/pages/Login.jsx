import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (loading) return;

        setLoading(true);
        try {
            const res = await api.post("/api/auth/login", {
                email,
                password
            });

            if (res.data.success) {
                // Atomic session refresh in AuthContext
                await login();

                toast.success("Welcome back!");

                const role = res.data.user.role;
                if (role === "admin") navigate("/admin/dashboard");
                else if (role === "alumni") navigate("/alumni/dashboard");
                else navigate("/student/dashboard");
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 py-20">
            <div className="w-full max-w-[450px] glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-6">
                        AS
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight mb-2">Welcome Back</h1>
                    <p className="text-slate-400 font-medium text-sm">Access your alumni network</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Institutional Email</label>
                        <input
                            type="email"
                            className="w-full p-4 border border-white/5 rounded-xl bg-white/5 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Secure Password</label>
                        <input
                            type="password"
                            className="w-full p-4 border border-white/5 rounded-xl bg-white/5 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white font-black py-4 rounded-xl shadow-xl shadow-blue-600/20 hover:bg-blue-500 disabled:opacity-60 transition-all active:scale-95 uppercase tracking-widest text-[10px]"
                    >
                        {loading ? "Verifying..." : "Sign in to Network"}
                    </button>
                </form>

                <p className="mt-8 text-center text-xs text-slate-500 font-bold">
                    New here?{" "}
                    <Link to="/register" className="text-blue-400 hover:underline">
                        Request Access
                    </Link>
                </p>
            </div>
        </div>
    );
}
