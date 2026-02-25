import { useState, useEffect } from "react";
import { getPendingAlumni, verifyAlumni, getAdminAnalytics } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

export default function AdminPanel() {
    const { token } = useAuth();
    const [pendingAlumni, setPendingAlumni] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [alumniData, statsData] = await Promise.all([
                getPendingAlumni(token),
                getAdminAnalytics(token)
            ]);
            setPendingAlumni(alumniData);
            setStats(statsData);
        } catch (err) {
            toast.error("Failed to fetch admin data");
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (id, action) => {
        try {
            const res = await verifyAlumni(id, action, token);
            toast.success(res.message);
            setPendingAlumni(pendingAlumni.filter(a => a._id !== id));
            // Refresh stats
            const statsData = await getAdminAnalytics(token);
            setStats(statsData);
        } catch (err) {
            toast.error("Action failed");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-10">
            <h1 className="text-3xl font-bold border-b pb-4">Admin Control Center</h1>

            {/* STATS GRID */}
            {stats && (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                    {[
                        { label: "Total Users", val: stats.totalUsers, color: "bg-blue-500" },
                        { label: "Students", val: stats.totalStudents, color: "bg-green-500" },
                        { label: "Alumni", val: stats.totalAlumni, color: "bg-purple-500" },
                        { label: "Opportunities", val: stats.totalOpportunities, color: "bg-orange-500" },
                        { label: "Mentorship", val: stats.totalMentorshipRequests, color: "bg-red-500" },
                        { label: "Referrals", val: stats.totalReferralRequests, color: "bg-yellow-500" },
                        { label: "Interviews", val: stats.totalInterviewPosts, color: "bg-cyan-500" },
                    ].map((s, i) => (
                        <div key={i} className={`${s.color} text-white p-4 rounded-xl shadow-lg`}>
                            <p className="text-xs opacity-80 uppercase font-bold">{s.label}</p>
                            <p className="text-2xl font-black">{s.val}</p>
                        </div>
                    ))}
                </div>
            )}

            {/* PENDING VERIFICATION */}
            <section className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border dark:border-gray-800">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    🛡️ Pending Alumni Verification
                    <span className="bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full text-xs">
                        {pendingAlumni.length} Pending
                    </span>
                </h2>

                {pendingAlumni.length === 0 ? (
                    <p className="text-gray-500 text-center py-10">No pending verifications found.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 dark:bg-gray-800 text-sm uppercase text-gray-500">
                                <tr>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Info</th>
                                    <th className="p-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y dark:divide-gray-800">
                                {pendingAlumni.map((alumnus) => (
                                    <tr key={alumnus._id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                                        <td className="p-4">
                                            <p className="font-bold">{alumnus.name}</p>
                                            <p className="text-sm text-gray-500">{alumnus.email}</p>
                                        </td>
                                        <td className="p-4 text-sm">
                                            <p>Dept: <span className="font-medium">{alumnus.department}</span></p>
                                            <p>Batch: <span className="font-medium">{alumnus.graduationYear}</span></p>
                                        </td>
                                        <td className="p-4 flex gap-2">
                                            <button
                                                onClick={() => handleVerify(alumnus._id, "approve")}
                                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition-all"
                                            >
                                                Approve
                                            </button>
                                            <button
                                                onClick={() => handleVerify(alumnus._id, "reject")}
                                                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm transition-all"
                                            >
                                                Reject
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}
