import { useEffect, useState } from "react";
import API from "../../services/api";
import Toggle from "../../components/Toggle";
import {
    Shield,
    Users,
    UserCheck,
    Briefcase,
    ClipboardList,
    Settings,
    RefreshCcw,
    Zap,
    Lock
} from "lucide-react";
import toast from "react-hot-toast";

export default function AdminRolesPage() {
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRoles = async () => {
        try {
            const res = await API.get("/roles");
            setRoles(res.data);
        } catch (err) {
            console.error("Error fetching roles:", err);
            toast.error("Failed to load permissions matrix");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoles();
    }, []);

    const handleToggle = async (roleId, permissionKey, newValue) => {
        const role = roles.find(r => r._id === roleId);
        if (!role) return;

        const updatedPermissions = { ...role.permissions, [permissionKey]: newValue };

        // Optimistic UI update
        const updatedRoles = roles.map(r =>
            r._id === roleId ? { ...r, permissions: updatedPermissions } : r
        );
        setRoles(updatedRoles);

        try {
            await API.put(`/roles/${roleId}`, { permissions: updatedPermissions });
            toast.success(`${role.name} permissions updated!`, {
                style: {
                    background: '#0f172a',
                    color: '#fff',
                    border: '1px solid rgba(59, 130, 246, 0.2)'
                }
            });
        } catch (err) {
            toast.error("Update failed. Reverting changes...");
            fetchRoles(); // Revert on failure
        }
    };

    const getIcon = (key) => {
        switch (key) {
            case "manageUsers": return <Users size={16} />;
            case "approveUsers": return <UserCheck size={16} />;
            case "postJobs": return <Briefcase size={16} />;
            case "applyJobs": return <Zap size={16} />;
            case "viewReports": return <ClipboardList size={16} />;
            case "manageSettings": return <Settings size={16} />;
            default: return <Lock size={16} />;
        }
    };

    const formatLabel = (key) => {
        return key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <RefreshCcw className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Scanning Access Matrix...</p>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto p-6 text-white min-h-screen animate-in fade-in duration-700">
            <header className="mb-12">
                <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20">
                        <Shield className="text-blue-500" size={24} />
                    </div>
                    <h1 className="text-3xl font-black uppercase tracking-tight">Access Control</h1>
                </div>
                <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em] ml-1">Platform Permissions & Role Management</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {roles.map((role) => (
                    <div
                        key={role._id}
                        className="glass rounded-[2rem] border border-white/5 overflow-hidden flex flex-col group hover:border-blue-500/30 transition-all duration-500"
                    >
                        <div className="p-8 border-b border-white/5 bg-white/5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 -mr-16 -mt-16 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-all duration-500" />
                            <h2 className="text-xl font-black uppercase tracking-tighter text-white mb-1">{role.name}</h2>
                            <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest opacity-60">System Security Tier</p>
                        </div>

                        <div className="p-6 space-y-2 flex-grow">
                            {Object.entries(role.permissions).map(([key, value]) => (
                                <Toggle
                                    key={key}
                                    label={formatLabel(key)}
                                    value={value}
                                    onChange={(v) => handleToggle(role._id, key, v)}
                                    icon={getIcon(key)}
                                />
                            ))}
                        </div>

                        <div className="p-4 bg-black/20 text-center border-t border-white/5">
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                                Validated Security Policies Applied
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <footer className="mt-16 text-center border-t border-white/5 pt-8 opacity-40">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Lock size={12} className="text-blue-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest">Enterprise Role Management Engine v2.4</span>
                </div>
                <p className="text-[10px] font-bold italic text-slate-500 uppercase">Changes are applied immediately across all active cluster nodes</p>
            </footer>
        </div>
    );
}
