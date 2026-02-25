import React, { useEffect, useState } from 'react';
import API from '../services/api';
import {
    BarChart3,
    PieChart,
    TrendingUp,
    Users,
    Briefcase,
    CheckCircle2,
    Calendar,
    Download
} from 'lucide-react';
import Loader from '../components/Loader';

export default function AdminReports() {
    const [reports, setReports] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchReports = async () => {
        try {
            const res = await API.get('/admin/reports');
            setReports(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, []);

    if (loading) return <Loader />;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black mb-1 uppercase tracking-tight text-white underline decoration-blue-600 decoration-4 underline-offset-8">Platform Intel</h1>
                    <p className="text-slate-500 font-bold italic mt-2">Aggregated data analysis and system distribution metrics</p>
                </div>
                <button className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-3 border border-white/5 transition-all">
                    <Download size={18} /> EXPORT DATA.PDF
                </button>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Distribution Chart */}
                <div className="glass p-8 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <PieChart size={120} />
                    </div>
                    <h2 className="text-xl font-black mb-10 flex items-center gap-3">
                        <Users className="text-blue-500" />
                        ROLE DISTRIBUTION
                    </h2>
                    <div className="space-y-6">
                        {reports?.usersPerRole.map(item => {
                            const total = reports.usersPerRole.reduce((acc, curr) => acc + curr.count, 0);
                            const percentage = Math.round((item.count / total) * 100);
                            return (
                                <div key={item._id} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="font-black uppercase text-[10px] tracking-widest text-slate-400">{item._id || 'UNSET'}</span>
                                        <span className="font-black text-white">{item.count} <span className="text-xs text-slate-500 ml-1">({percentage}%)</span></span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ${item._id === 'admin' ? 'bg-purple-600' :
                                                    item._id === 'alumni' ? 'bg-blue-600' : 'bg-green-600'
                                                }`}
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Status Chart */}
                <div className="glass p-8 rounded-[3rem] border border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingUp size={120} />
                    </div>
                    <h2 className="text-xl font-black mb-10 flex items-center gap-3">
                        <CheckCircle2 className="text-green-500" />
                        VERIFICATION STATUS
                    </h2>
                    <div className="space-y-6">
                        {reports?.approvedVsPending.map(item => {
                            const total = reports.approvedVsPending.reduce((acc, curr) => acc + curr.count, 0);
                            const percentage = Math.round((item.count / total) * 100);
                            const label = item._id ? "VERIFIED" : "PENDING REVIEW";
                            return (
                                <div key={label} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="font-black uppercase text-[10px] tracking-widest text-slate-400">{label}</span>
                                        <span className="font-black text-white">{item.count} <span className="text-xs text-slate-500 ml-1">({percentage}%)</span></span>
                                    </div>
                                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ${item._id ? 'bg-green-600' : 'bg-red-600'}`}
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Snapshot Card */}
                <div className="lg:col-span-2 glass p-10 rounded-[4rem] border border-blue-500/10 flex flex-col md:flex-row items-center justify-between gap-10 bg-gradient-to-br from-blue-600/[0.03] to-purple-600/[0.03]">
                    <div className="flex-1">
                        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 border border-blue-500/20">
                            <Calendar size={32} />
                        </div>
                        <h3 className="text-3xl font-black mb-3 uppercase tracking-tighter">System Snapshot</h3>
                        <p className="text-slate-400 font-bold leading-relaxed max-w-md">
                            AlumniSphere intellectual property and database metrics are automatically synchronized every 24 hours. Last sync: {new Date().toLocaleDateString()}.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 text-center">
                            <p className="text-[10px] font-black uppercase text-slate-500 mb-1">DATA NODES</p>
                            <p className="text-2xl font-black text-blue-500">1.4K</p>
                        </div>
                        <div className="bg-white/5 p-6 rounded-3xl border border-white/5 text-center">
                            <p className="text-[10px] font-black uppercase text-slate-500 mb-1">DB LATENCY</p>
                            <p className="text-2xl font-black text-green-500">42ms</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
