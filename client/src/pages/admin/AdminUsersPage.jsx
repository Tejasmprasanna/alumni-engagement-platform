import { useEffect, useState } from "react";
import API from "../../services/api";
import toast from "react-hot-toast";
// Corrected path to services/api

export default function AdminUsersPage() {
    const [users, setUsers] = useState([]);

    const fetchUsers = async () => {
        try {
            const res = await API.get("/admin/users");
            setUsers(res.data);
        } catch (err) {
            console.error("Failed to fetch users", err);
        }
    };

    useEffect(() => { fetchUsers(); }, []);

    const deleteUser = async (id) => {
        try {
            await API.delete(`/admin/users/${id}`);
            fetchUsers();
        } catch (err) {
            console.error("Delete failed", err);
        }
    };

    const toggleApprove = async (id) => {
        try {
            const res = await API.patch(`/admin/users/${id}/toggle-approval`);
            // Immediate state update for better UX
            setUsers(users.map(u =>
                u._id === id ? { ...u, isApproved: res.data.isApproved } : u
            ));
            toast.success("User approval status updated");
        } catch (err) {
            console.error("Toggle failed", err);
            toast.error("Failed to update approval status");
        }
    };

    return (
        <div className="p-6 text-white min-h-screen bg-[#020617]">
            <h1 className="text-2xl font-black mb-6 uppercase tracking-tight">Users Management</h1>

            <div className="grid gap-4">
                {users.map(u => (
                    <div key={u._id} className="glass p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-blue-500/30 transition-all">
                        <div>
                            <p className="font-bold text-lg uppercase tracking-tight">{u.name}</p>
                            <p className="text-slate-500 font-medium">{u.email}</p>
                            <div className="flex gap-4 mt-2">
                                <span className="text-[10px] font-black uppercase px-2 py-1 bg-blue-600/10 text-blue-400 rounded border border-blue-500/20">Role: {u.role}</span>
                                <span className={`text-[10px] font-black uppercase px-2 py-1 rounded border ${u.isApproved ? 'bg-green-600/10 text-green-500 border-green-500/20' : 'bg-red-600/10 text-red-500 border-red-500/20'}`}>
                                    Status: {u.isApproved ? "Approved" : "Pending Approval"}
                                </span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => toggleApprove(u._id)}
                                className={`text-[10px] font-black uppercase px-4 py-2 rounded-xl border transition-all outline-none ${u.isApproved
                                    ? "bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500 hover:text-white"
                                    : "bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500 hover:text-white"
                                    }`}
                            >
                                {u.isApproved ? "Revoke Approval" : "Grant Approval"}
                            </button>
                            <button
                                onClick={() => deleteUser(u._id)}
                                className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white text-[10px] font-black uppercase px-4 py-2 rounded-xl border border-red-500/20 transition-all outline-none"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
