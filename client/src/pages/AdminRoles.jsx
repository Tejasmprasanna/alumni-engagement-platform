import React, { useEffect, useState } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';
import {
    Shield,
    Plus,
    Trash2,
    Lock,
    Key,
    ShieldAlert,
    Check
} from 'lucide-react';
import Loader from '../components/Loader';

const AVAILABLE_PERMISSIONS = [
    'users.view', 'users.edit', 'users.delete',
    'roles.manage', 'reports.view', 'settings.edit',
    'jobs.post', 'jobs.approve', 'alumni.verify'
];

export default function AdminRoles() {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newRole, setNewRole] = useState({ name: '', permissions: [] });
    const [isAdding, setIsAdding] = useState(false);

    const fetchRoles = async () => {
        try {
            const res = await API.get('/admin/roles');
            setRoles(res.data);
        } catch (err) {
            toast.error("Failed to fetch roles");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

    const togglePermission = (perm) => {
        setNewRole(prev => ({
            ...prev,
            permissions: prev.permissions.includes(perm)
                ? prev.permissions.filter(p => p !== perm)
                : [...prev.permissions, perm]
        }));
    };

    const handleCreateRole = async (e) => {
        e.preventDefault();
        if (!newRole.name) return toast.error("Role name required");
        try {
            await API.post('/admin/roles', newRole);
            toast.success("Security tier provisioned");
            setNewRole({ name: '', permissions: [] });
            setIsAdding(false);
            fetchRoles();
        } catch (err) {
            toast.error("Role creation failed");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this security tier?")) return;
        try {
            await API.delete(`/admin/roles/${id}`);
            toast.success("Role purged");
            fetchRoles();
        } catch (err) {
            toast.error("Purge failed");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black mb-1 uppercase tracking-tight text-white">Security Tiers</h1>
                    <p className="text-slate-500 font-bold italic">Define granular access control and platform permissions</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 shadow-xl shadow-blue-600/20 transition-all active:scale-95"
                >
                    {isAdding ? <ShieldAlert size={16} /> : <Plus size={16} />}
                    {isAdding ? "CANCEL" : "PROVISION ROLE"}
                </button>
            </header>

            {isAdding && (
                <div className="glass p-8 rounded-[2.5rem] border border-blue-500/20 mb-10 animate-in zoom-in duration-300">
                    <form onSubmit={handleCreateRole} className="space-y-6">
                        <div>
                            <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-3 block">TIER IDENTIFIER</label>
                            <input
                                type="text"
                                placeholder="e.g. Moderator, Auditor, Faculty"
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold"
                                value={newRole.name}
                                onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] mb-4 block text-center underline decoration-blue-500/50 underline-offset-8">PERMISSIONS GRID</label>
                            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                                {AVAILABLE_PERMISSIONS.map(perm => (
                                    <button
                                        type="button"
                                        key={perm}
                                        onClick={() => togglePermission(perm)}
                                        className={`px-4 py-3 rounded-xl border text-[9px] font-black uppercase tracking-widest text-left flex items-center justify-between transition-all ${newRole.permissions.includes(perm)
                                                ? 'bg-blue-600/20 border-blue-600 text-blue-400'
                                                : 'bg-white/5 border-white/5 text-slate-500 hover:border-slate-700'
                                            }`}
                                    >
                                        {perm}
                                        {newRole.permissions.includes(perm) && <Check size={12} />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className="w-full bg-white text-black font-black py-4 rounded-2xl hover:bg-blue-50 transition-all uppercase tracking-widest text-[11px]">
                            INITIALIZE SECURITY TIER
                        </button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {roles.length === 0 ? (
                    <div className="col-span-full glass p-12 rounded-[3rem] border border-white/5 text-center">
                        <Shield className="text-slate-700 mx-auto mb-4" size={48} />
                        <h3 className="text-xl font-bold text-slate-400">NO CUSTOM TIERS DEFINED</h3>
                    </div>
                ) : (
                    roles.map(role => (
                        <div key={role._id} className="glass p-6 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all group overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-600/10 rounded-bl-[4rem] flex items-center justify-center -mr-4 -mt-4 transition-transform group-hover:scale-125">
                                <Shield className="text-blue-500" size={24} />
                            </div>
                            <h3 className="text-xl font-black uppercase mb-4 tracking-tight">{role.name}</h3>
                            <div className="space-y-2 mb-6">
                                {role.permissions.slice(0, 4).map(perm => (
                                    <div key={perm} className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                                        <Lock size={12} className="text-slate-700" />
                                        {perm}
                                    </div>
                                ))}
                                {role.permissions.length > 4 && (
                                    <p className="text-[10px] font-black text-blue-500 uppercase">+{role.permissions.length - 4} MORE PRIVILEGES</p>
                                )}
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase py-2.5 rounded-xl transition-all tracking-widest">DETAILS</button>
                                <button
                                    onClick={() => handleDelete(role._id)}
                                    className="p-2.5 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 transition-all border border-red-500/20"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
