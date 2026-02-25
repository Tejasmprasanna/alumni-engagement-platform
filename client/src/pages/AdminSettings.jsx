import React, { useEffect, useState } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';
import {
    Settings as SettingsIcon,
    Save,
    Globe,
    UserPlus,
    ShieldCheck,
    Cpu,
    RefreshCcw
} from 'lucide-react';
import Loader from '../components/Loader';

export default function AdminSettings() {
    const [settings, setSettings] = useState({ siteName: '', allowRegistrations: true });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchSettings = async () => {
        try {
            const res = await API.get('/admin/settings');
            setSettings(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleSave = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await API.put('/admin/settings', settings);
            toast.success("Global config updated");
        } catch (err) {
            toast.error("Save failed");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl">
            <header className="mb-10">
                <h1 className="text-3xl font-black mb-1 uppercase tracking-tight text-white">System Config</h1>
                <p className="text-slate-500 font-bold italic">Global platform parameters and administrative defaults</p>
            </header>

            <form onSubmit={handleSave} className="space-y-8">
                {/* Site Branding */}
                <div className="glass p-8 rounded-[3rem] border border-white/5">
                    <h2 className="text-lg font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                        <Globe className="text-blue-500" />
                        Platform Branding
                    </h2>
                    <div>
                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-3 block">ECOSYSTEM NAME</label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                            value={settings.siteName}
                            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                        />
                    </div>
                </div>

                {/* Registration Control */}
                <div className="glass p-8 rounded-[3rem] border border-white/5">
                    <h2 className="text-lg font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                        <UserPlus className="text-green-500" />
                        Infrastructure Limits
                    </h2>
                    <div className="flex items-center justify-between p-6 bg-white/5 rounded-[2rem] border border-white/5 hover:bg-white/[0.07] transition-all cursor-pointer" onClick={() => setSettings({ ...settings, allowRegistrations: !settings.allowRegistrations })}>
                        <div>
                            <p className="font-black uppercase text-sm tracking-tight mb-1 text-white">Allow Registrations</p>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Enable or disable new user account creation</p>
                        </div>
                        <div className={`w-14 h-8 rounded-full p-1 transition-all duration-300 ${settings.allowRegistrations ? 'bg-green-600' : 'bg-slate-700'}`}>
                            <div className={`w-6 h-6 bg-white rounded-full transition-transform duration-300 ${settings.allowRegistrations ? 'translate-x-6' : 'translate-x-0'}`}></div>
                        </div>
                    </div>
                </div>

                {/* System Diagnostics */}
                <div className="glass p-8 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center gap-8 justify-between opacity-50 pointer-events-none">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 border border-blue-500/20">
                            <Cpu size={32} />
                        </div>
                        <div>
                            <h3 className="font-black uppercase tracking-tight">Node Optimization</h3>
                            <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Automatic background scaling</p>
                        </div>
                    </div>
                    <div className="bg-white/5 px-6 py-3 rounded-xl border border-white/5 flex items-center gap-2">
                        <RefreshCcw size={14} className="animate-spin text-slate-500" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Syncing...</span>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-[2rem] shadow-2xl shadow-blue-600/20 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                    >
                        {saving ? "TRANSMITTING CONFIG..." : <><Save size={20} /> DEPLOY SYSTEM CHANGES</>}
                    </button>
                </div>
            </form>
        </div>
    );
}
