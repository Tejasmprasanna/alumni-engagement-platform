import { useState, useEffect } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { Users, GraduationCap, Shield, Briefcase, Mail, UserCheck } from "lucide-react";

export default function AdminDashboard() {
    const { token } = useAuth();
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        setLoading(true);
        try {
            const [statsData, usersData] = await Promise.all([
                API.get("/admin/dashboard"),
                API.get("/admin/users")
            ]);
            setStats(statsData.data);
            setUsers(usersData.data);
        } catch (err) {
            toast.error("Failed to fetch admin data");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    const StatCard = ({ icon: Icon, label, value, color }) => (
        <div className={`${color} p-6 rounded-2xl shadow-xl text-white transform hover:scale-105 transition-all duration-300`}>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-1">{label}</p>
                    <p className="text-4xl font-black">{value}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl">
                    <Icon size={24} />
                </div>
            </div>
        </div>
    );

    return (
        <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-12">
            <header>
                <h1 className="text-4xl font-black uppercase tracking-tight text-gray-900 dark:text-white mb-2">Platform Administration</h1>
                <p className="text-gray-500 font-bold italic">Centralized control and analytics dashboard</p>
            </header>

            {/* STATS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                <StatCard icon={Users} label="Total Users" value={stats?.totalUsers || 0} color="bg-blue-600" />
                <StatCard icon={GraduationCap} label="Students" value={stats?.students || 0} color="bg-green-600" />
                <StatCard icon={UserCheck} label="Alumni" value={stats?.alumni || 0} color="bg-purple-600" />
                <StatCard icon={Briefcase} label="Open Roles" value={stats?.jobs || 0} color="bg-amber-600" />
                <StatCard icon={Users} label="Applications" value={stats?.applications || 0} color="bg-red-600" />
            </div>

            {/* USER LIST */}
            <section className="bg-white dark:bg-[#0f172a] rounded-[2rem] shadow-2xl border border-transparent dark:border-gray-800 overflow-hidden">
                <div className="p-8 border-b dark:border-gray-800 flex justify-between items-center">
                    <h2 className="text-xl font-black uppercase tracking-widest flex items-center gap-2">
                        <Users className="text-blue-600" size={24} />
                        User Directory
                    </h2>
                    <span className="text-xs font-black bg-blue-100 text-blue-600 px-4 py-2 rounded-full uppercase tracking-widest">
                        {users.length} Registered
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-gray-900/50 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
                            <tr>
                                <th className="p-6">Identity</th>
                                <th className="p-6">Role</th>
                                <th className="p-6">Status</th>
                                <th className="p-6">Joined</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y dark:divide-gray-800">
                            {users.map((user) => (
                                <tr key={user._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center font-black text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                                                <p className="text-xs text-gray-500 flex items-center gap-1 italic"><Mail size={10} /> {user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className={`text-[10px] font-black uppercase px-3 py-1 rounded-lg tracking-widest border ${user.role === 'admin' ? 'bg-red-50 text-red-600 border-red-100 dark:bg-red-900/20 dark:border-red-900/30' :
                                            user.role === 'alumni' ? 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20 dark:border-purple-900/30' :
                                                'bg-green-50 text-green-600 border-green-100 dark:bg-green-900/20 dark:border-green-900/30'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        {user.role === 'alumni' ? (
                                            <span className={`text-[10px] font-black uppercase flex items-center gap-1.5 ${user.isVerifiedAlumni ? 'text-green-600' : 'text-orange-500'}`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${user.isVerifiedAlumni ? 'bg-green-600 animate-pulse' : 'bg-orange-500'}`}></div>
                                                {user.isVerifiedAlumni ? 'Verified' : 'Pending'}
                                            </span>
                                        ) : (
                                            <span className="text-[10px] font-black uppercase text-gray-400">Active</span>
                                        )}
                                    </td>
                                    <td className="p-6 text-xs font-bold text-gray-400 italic">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </div>
    );
}
