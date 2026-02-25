import { useEffect, useState } from "react";
import API from "../../services/api"; // Updated path
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ShieldAlert, UserCheck, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminApprovalsPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingUsers = async () => {
        try {
            const res = await API.get("/admin/users?pending=true");
            setUsers(res.data);
        } catch (err) {
            console.error("Error fetching approvals:", err);
            toast.error("Failed to fetch pending approvals");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const approveUser = async (id) => {
        try {
            await API.patch(`/admin/users/${id}/toggle-approval`);
            toast.success("Identity verified and approved!");
            fetchPendingUsers();
        } catch (err) {
            toast.error("Approval failed");
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to reject and delete this application?")) return;
        try {
            await API.delete(`/admin/users/${id}`);
            toast.success("Application rejected and removed");
            fetchPendingUsers();
        } catch (err) {
            toast.error("Rejection failed");
        }
    };

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Scanning Security Queue...</p>
            </div>
        );
    }

    return (
        <div className="p-6 text-white min-h-screen bg-[#020617] animate-in fade-in duration-700">
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl font-black mb-2 tracking-tight uppercase">User Approvals</h1>
                <p className="text-slate-400 font-medium font-bold uppercase text-[10px] tracking-[0.2em]">Platform Gateway Control</p>
            </div>

            <div className="grid gap-4">
                <AnimatePresence mode="popLayout">
                    {users.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass p-12 rounded-[3rem] border border-white/5 text-center flex flex-col items-center justify-center gap-4"
                        >
                            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 border border-green-500/20">
                                <Check size={32} />
                            </div>
                            <p className="text-slate-400 font-bold italic text-lg uppercase tracking-widest">No pending approvals 🎉</p>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-tighter">Your gateway queue is clear.</p>
                        </motion.div>
                    ) : (
                        users.map(user => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={user._id}
                                className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 group hover:border-blue-500/30 transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-black">
                                        {user.name?.[0]?.toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg uppercase tracking-tight">{user.name}</p>
                                        <p className="text-slate-500 font-medium text-sm">{user.email}</p>
                                        <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-blue-600/10 text-blue-400 rounded-full border border-blue-500/20 mt-2 inline-block">Role: {user.role}</span>
                                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 ml-2 rounded-full border border-yellow-500/20 bg-yellow-600/10 text-yellow-500`}>Pending Approval</span>
                                    </div>
                                </div>

                                <div className="flex gap-3 w-full md:w-auto">
                                    <button
                                        onClick={() => approveUser(user._id)}
                                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-black uppercase text-[10px] tracking-widest px-6 py-3 rounded-xl transition-all shadow-lg shadow-green-600/20"
                                    >
                                        <UserCheck size={14} /> Approve
                                    </button>

                                    <button
                                        onClick={() => deleteUser(user._id)}
                                        className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-red-600/10 hover:bg-red-600 text-red-600 hover:text-white font-black uppercase text-[10px] tracking-widest px-6 py-3 rounded-xl border border-red-500/20 transition-all"
                                    >
                                        <X size={14} /> Reject
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
