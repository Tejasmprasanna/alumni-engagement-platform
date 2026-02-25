import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { User, LogOut, Shield } from "lucide-react";

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="h-20 border-b border-white/5 bg-slate-950/50 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-black text-xl italic shadow-lg shadow-indigo-500/20">A</div>
                <Link to="/" className="text-xl font-black tracking-tighter hover:text-indigo-400 transition-colors">ALUMNISPHERE</Link>
            </div>

            <div className="flex items-center gap-6">
                {user ? (
                    <>
                        <div className="flex flex-col items-end">
                            <span className="text-xs font-black uppercase tracking-widest text-slate-500">{user.role}</span>
                            <span className="text-sm font-bold">{user.name}</span>
                        </div>
                        <button
                            onClick={logout}
                            className="p-3 bg-red-500/10 text-red-400 rounded-xl border border-red-500/20 hover:bg-red-500 hover:text-white transition-all group"
                        >
                            <LogOut size={20} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </>
                ) : (
                    <Link
                        to="/login"
                        className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-indigo-500/20"
                    >
                        Login
                    </Link>
                )}
            </div>
        </nav>
    );
}
