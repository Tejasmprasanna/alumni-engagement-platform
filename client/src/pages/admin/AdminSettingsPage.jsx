import { useEffect, useState } from "react";
import API from "../../services/api";
import Toggle from "../../components/Toggle";
import {
    Users,
    ShieldCheck,
    Hammer,
    Bell,
    FileText,
    Save,
    RefreshCcw,
    Shield,
    Database,
    Zap
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await API.get("/settings");
            setSettings(res.data);
        } catch (err) {
            console.error(err);
            toast.error("Failed to load system settings");
        } finally {
            setLoading(false);
        }
    };

    const updateSetting = async (key, value) => {
        const updated = { ...settings, [key]: value };
        setSettings(updated);
        try {
            await API.put("/settings", updated);
            toast.success("Settings updated successfully", {
                style: {
                    background: '#1e293b',
                    color: '#fff',
                    border: '1px solid rgba(255,255,255,0.1)'
                },
                icon: '⚙️'
            });
        } catch (err) {
            toast.error("Failed to save setting");
            fetchSettings(); // Revert on failure
        }
    };

    const handleApplicationLimitChange = (e) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value)) {
            updateSetting("maxApplicationsPerUser", value);
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <RefreshCcw className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Accessing System Core...</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 text-white min-h-screen animate-in fade-in duration-700">
            <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20">
                            <Shield className="text-blue-500" size={24} />
                        </div>
                        <h1 className="text-3xl font-black uppercase tracking-tight">System Settings</h1>
                    </div>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">Platform Gateway & Policy Control</p>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* REGISTRATION CONTROL */}
                <section className="glass rounded-3xl border border-white/5 overflow-hidden group hover:border-blue-500/20 transition-all duration-500">
                    <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
                        <Users size={20} className="text-blue-400" />
                        <h2 className="font-black uppercase tracking-widest text-xs">Registration Gateway</h2>
                    </div>
                    <div className="p-4 space-y-1">
                        <Toggle
                            label="Allow New Registrations"
                            value={settings.allowRegistrations}
                            onChange={(v) => updateSetting("allowRegistrations", v)}
                            icon={<Zap size={16} />}
                        />
                        <Toggle
                            label="Auto-Approve Students"
                            value={settings.autoApproveStudents}
                            onChange={(v) => updateSetting("autoApproveStudents", v)}
                            icon={<ShieldCheck size={16} />}
                        />
                    </div>
                </section>

                {/* SECURITY & STATUS */}
                <section className="glass rounded-3xl border border-white/5 overflow-hidden group hover:border-red-500/20 transition-all duration-500">
                    <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
                        <Hammer size={20} className="text-red-400" />
                        <h2 className="font-black uppercase tracking-widest text-xs">Security & Ops</h2>
                    </div>
                    <div className="p-4 space-y-1">
                        <Toggle
                            label="Maintenance Mode"
                            value={settings.maintenanceMode}
                            onChange={(v) => updateSetting("maintenanceMode", v)}
                            icon={<ShieldCheck size={16} />}
                        />
                        <Toggle
                            label="Email Notifications"
                            value={settings.enableEmailNotifications}
                            onChange={(v) => updateSetting("enableEmailNotifications", v)}
                            icon={<Bell size={16} />}
                        />
                    </div>
                </section>

                {/* SMTP CONFIGURATION */}
                <section className="glass rounded-3xl border border-white/5 overflow-hidden group hover:border-purple-500/20 transition-all duration-500">
                    <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
                        <Bell size={20} className="text-purple-400" />
                        <h2 className="font-black uppercase tracking-widest text-xs">Email (SMTP) Config</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">SMTP Host</label>
                            <input
                                className="w-full bg-[#0a0f1d] border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:ring-2 focus:ring-purple-500 outline-none"
                                value={settings.smtpHost || ""}
                                onChange={(e) => updateSetting("smtpHost", e.target.value)}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Port</label>
                                <input
                                    className="w-full bg-[#0a0f1d] border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:ring-2 focus:ring-purple-500 outline-none"
                                    value={settings.smtpPort || ""}
                                    onChange={(e) => updateSetting("smtpPort", e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">Sender</label>
                                <input
                                    className="w-full bg-[#0a0f1d] border border-white/10 rounded-xl px-4 py-3 text-white font-medium focus:ring-2 focus:ring-purple-500 outline-none"
                                    value={settings.senderEmail || ""}
                                    onChange={(e) => updateSetting("senderEmail", e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* SECURITY PROTOCOLS */}
                <section className="glass rounded-3xl border border-white/5 overflow-hidden group hover:border-amber-500/20 transition-all duration-500">
                    <div className="p-6 border-b border-white/5 bg-white/5 flex items-center gap-3">
                        <Shield size={20} className="text-amber-400" />
                        <h2 className="font-black uppercase tracking-widest text-xs">Security Protocols</h2>
                    </div>
                    <div className="p-6 space-y-4">
                        <div>
                            <label className="block text-[10px] font-black uppercase text-slate-500 mb-2">JWT Expiry</label>
                            <select
                                className="w-full bg-[#0a0f1d] border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:ring-2 focus:ring-amber-500 outline-none"
                                value={settings.jwtExpiry}
                                onChange={(e) => updateSetting("jwtExpiry", e.target.value)}
                            >
                                <option value="1d">1 Day</option>
                                <option value="7d">7 Days</option>
                                <option value="30d">30 Days</option>
                            </select>
                        </div>
                        <button
                            onClick={() => updateSetting("forceLogoutTimestamp", new Date())}
                            className="w-full py-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/20 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all"
                        >
                            Force Logout All Sessions
                        </button>
                    </div>
                </section>
            </div>

            <footer className="mt-12 text-center">
                <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em]">System Core v1.0.4 — Build Stable</p>
                <p className="text-[9px] text-slate-700 font-bold uppercase mt-2 italic">Last updated: {new Date(settings.updatedAt).toLocaleString()}</p>
            </footer>
        </div>
    );
}
