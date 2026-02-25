import { useState, useEffect } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { UserCheck, UserX, Mail, ShieldAlert } from "lucide-react";

export default function AdminUsersPage() {
    const [pendingUsers, setPendingUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingUsers = async () => {
        try {
            const res = await API.get("/admin/pending-users");
            setPendingUsers(res.data);
        } catch (err) {
            toast.error("Failed to load pending users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const handleApprove = async (id) => {
        try {
            await API.put(`/admin/approve/${id}`);
            toast.success("User approved! 🎉");
            fetchPendingUsers();
        } catch (err) {
            toast.error("Approval failed");
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm("Are you sure you want to reject and delete this user?")) return;
        try {
            await API.delete(`/admin/user/${id}`);
            toast.success("User rejected and removed.");
            fetchPendingUsers();
        } catch (err) {
            toast.error("Rejection failed");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-12">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-black uppercase tracking-tight text-gray-900 dark:text-white mb-2 underline decoration-red-600 decoration-4 underline-offset-8">User Verification</h1>
                    <p className="text-gray-500 font-bold italic">Review and authorize new platform registrations</p>
                </div>
            </header>

            {pendingUsers.length === 0 ? (
                <div className="glass rounded-[3rem] p-20 text-center border border-white/5">
                    <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <UserCheck className="text-green-500" size={40} />
                    </div>
                    <EmptyState
                        title="NO PENDING APPROVALS"
                        subtitle="All current registration requests have been processed. Great job!"
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pendingUsers.map(user => (
                        <div key={user._id} className="glass rounded-3xl p-8 border border-white/5 hover:-translate-y-2 transition-all group overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/10 rounded-bl-full -mr-8 -mt-8"></div>

                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center font-black text-blue-600 text-xl">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">{user.name}</h3>
                                    <p className="text-xs font-bold text-blue-500 tracking-widest uppercase">{user.role}</p>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-sm text-gray-500 font-bold italic">
                                    <Mail size={16} className="text-gray-400" />
                                    {user.email}
                                </div>
                                <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <ShieldAlert size={14} className="text-amber-500" />
                                    Awaiting Authorization
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => handleApprove(user._id)}
                                    className="bg-green-600 hover:bg-green-500 text-white font-black py-4 rounded-2xl shadow-lg shadow-green-600/20 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] active:scale-95"
                                >
                                    <UserCheck size={16} /> Approve
                                </button>
                                <button
                                    onClick={() => handleReject(user._id)}
                                    className="bg-white/5 hover:bg-red-600/10 hover:text-red-600 text-slate-400 font-black py-4 rounded-2xl border border-white/5 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] active:scale-95"
                                >
                                    <UserX size={16} /> Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
