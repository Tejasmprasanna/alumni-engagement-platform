import { useEffect, useState } from "react";
import API from "../services/api";
import StatCard from "../components/StatCard";
import { Activity, Shield, RefreshCcw, Box } from "lucide-react";

export default function Portal() {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);

    const fetchStats = async () => {
        try {
            const res = await API.get("/admin/dashboard-stats");
            setStats(res.data);
        } catch (err) {
            console.error("Failed to fetch stats:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="p-10 text-white min-h-screen bg-[#020617] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <RefreshCcw className="w-10 h-10 text-blue-500 animate-spin" />
                    <p className="font-bold uppercase tracking-widest text-xs text-slate-400">Synchronizing Data Stream...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-10 text-white min-h-screen bg-[#020617] animate-in fade-in duration-700">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20">
                            <Activity className="text-blue-500" size={24} />
                        </div>
                        <h1 className="text-3xl font-black uppercase tracking-tight">Admin Intelligence</h1>
                    </div>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] ml-1">Real-time Platform Operational Metrics</p>
                </div>

                <div className="flex items-center gap-3 glass px-6 py-3 rounded-2xl border border-white/5 shadow-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Hub Status: Optimal</span>
                </div>
            </header>

            <div className="space-y-10">
                {/* PRIMARY METRICS */}
                <section>
                    <div className="flex items-center gap-2 mb-6 px-1">
                        <Box size={14} className="text-blue-500" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Core User Distribution</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard title="Total Users" value={stats?.totalUsers} />
                        <StatCard title="Approved Users" value={stats?.approvedUsers} />
                        <StatCard title="Pending Approvals" value={stats?.pendingUsers} />
                        <StatCard title="Admins" value={stats?.admins} />
                    </div>
                </section>

                {/* ROLE BREAKDOWN & GROWTH */}
                <section>
                    <div className="flex items-center gap-2 mb-6 px-1">
                        <Activity size={14} className="text-purple-500" />
                        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Growth & Role Breakdown</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatCard title="Students" value={stats?.students} />
                        <StatCard title="Alumni" value={stats?.alumni} />
                        <StatCard title="New Today" value={stats?.newToday} />
                        <StatCard title="New This Week" value={stats?.newWeek} />
                    </div>
                </section>
            </div>

            <footer className="mt-20 text-center opacity-40">
                <p className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-600">AlumniSphere Analytics Engine v3.0.1 — 60hz Refresh Active</p>
            </footer>
        </div>
    );
}
