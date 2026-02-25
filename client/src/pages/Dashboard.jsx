import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import {
    Briefcase,
    PlusCircle,
    Users,
    LayoutDashboard,
    Clock,
    Star,
    TrendingUp,
    ShieldCheck,
    BookOpen,
    MessageSquare,
    Award,
    CheckCircle,
    Bell,
    Settings,
    BarChart,
    Activity
} from "lucide-react";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import API from "../services/api";

const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="bg-white dark:bg-[#0f172a] rounded-xl shadow-lg p-6 flex items-center gap-4 hover:scale-105 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent dark:border-gray-800 group">
        <div className={`p-4 rounded-xl ${color}`}>
            <Icon size={24} className="text-blue-600 dark:text-blue-400" />
        </div>
        <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
            <p className="text-3xl font-black text-gray-900 dark:text-white leading-none">{value}</p>
        </div>
    </div>
);

export default function Dashboard() {
    const { user, token, logout } = useAuth();
    const [stats, setStats] = useState({
        totalUsers: 0,
        students: 0,
        alumni: 0,
        totalJobs: 0,
        totalApplications: 0,
        totalMentorshipRequests: 0,
        myOpportunities: [],
        appliedOpportunities: []
    });
    const [adminStats, setAdminStats] = useState({
        totalUsers: 0,
        totalStudents: 0,
        totalAlumni: 0,
        totalOpportunities: 0,
        totalMentorshipRequests: 0,
        totalReferralRequests: 0,
        totalInterviewPosts: 0,
        totalApplications: 0,
        applications: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        const fetchDashboardData = async () => {
            try {
                if (user.role === "admin" || user.role === "superadmin") {
                    const res = await API.get("/admin/stats");
                    setAdminStats(res.data);
                } else {
                    const res = await fetch(`http://localhost:5000/api/dashboard/${user?._id || user?.id}`);
                    const data = await res.json();
                    setStats(data);
                }
            } catch (err) {
                console.error("Dashboard stats error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, [user]);

    if (loading) return <Loader />;

    const isAlumni = user?.role === "alumni";
    const isStudent = user?.role === "student";
    const isAdmin = user?.role === "admin" || user?.role === "superadmin";

    const OpportunityCard = ({ opp }) => (
        <div className="bg-white dark:bg-[#0f172a] rounded-xl shadow-lg p-6 hover:scale-105 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-transparent dark:border-gray-800 group h-full flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">{opp.title}</h3>
            <p className="text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-2">{opp.company}</p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4 flex items-center gap-1">
                <Clock size={14} />
                {opp.location}
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 leading-relaxed mb-4 flex-1">{opp.description}</p>
            <Link to="/opportunities" className="text-blue-600 text-xs font-black uppercase tracking-widest hover:underline mt-auto">View Details →</Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-[#020617] p-6 md:p-10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <LayoutDashboard className="text-blue-600" size={32} />
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">Overview</h1>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 font-medium italic">
                            Welcome back, <span className="text-blue-600 font-bold">{user?.name || "User"}</span> 👋
                            Role: <span className="uppercase text-xs font-black px-2 py-0.5 bg-gray-200 dark:bg-gray-800 rounded ml-2">{user?.role}</span>
                        </p>
                    </div>
                    {isAdmin && (
                        <Link to="/admin" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2">
                            <ShieldCheck size={20} /> Admin Panel
                        </Link>
                    )}
                </header>

                {/* Admin Stats Grid */}
                {isAdmin && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <StatCard icon={Users} title="Total Users" value={adminStats?.totalUsers || 0} color="bg-blue-100/50 dark:bg-blue-900/20" />
                        <StatCard icon={ShieldCheck} title="Pending" value={adminStats?.pendingUsers || 0} color="bg-red-100/50 dark:bg-red-900/20" />
                        <StatCard icon={TrendingUp} title="Students" value={adminStats?.studentsCount || 0} color="bg-green-100/50 dark:bg-green-900/20" />
                        <StatCard icon={Award} title="Alumni" value={adminStats?.alumniCount || 0} color="bg-purple-100/50 dark:bg-purple-900/20" />
                    </div>
                )}

                {/* Regular User Stats Grid */}
                {(isStudent || isAlumni) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {isStudent && (
                            <StatCard
                                icon={Briefcase}
                                title="My Applications"
                                value={stats?.appliedOpportunities?.length || 0}
                                color="bg-blue-100/50 dark:bg-blue-900/20"
                            />
                        )}
                        {isAlumni && (
                            <StatCard
                                icon={PlusCircle}
                                title="My Postings"
                                value={stats?.myOpportunities?.length || 0}
                                color="bg-green-100/50 dark:bg-green-900/20"
                            />
                        )}
                        <StatCard
                            icon={Users}
                            title="Total Engagements"
                            value={(stats?.appliedOpportunities?.length || 0) + (stats?.myOpportunities?.length || 0)}
                            color="bg-purple-100/50 dark:bg-purple-900/20"
                        />
                        <StatCard icon={Star} title="System Profile" value="Active" color="bg-yellow-100/50 dark:bg-yellow-900/20" />
                    </div>
                )}

                {isAdmin ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white dark:bg-[#0f172a] p-8 rounded-2xl shadow-xl border border-transparent dark:border-gray-800">
                            <h2 className="text-xl font-black mb-6 flex items-center gap-2">
                                <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                                PLATFORM METRICS
                            </h2>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                    <span className="font-bold text-gray-500 uppercase text-xs tracking-widest">Mentorship Requests</span>
                                    <span className="font-black text-xl">{adminStats?.totalMentorshipRequests || 0}</span>
                                </div>
                                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                    <span className="font-bold text-gray-500 uppercase text-xs tracking-widest">Referral Requests</span>
                                    <span className="font-black text-xl">{adminStats?.totalReferralRequests || 0}</span>
                                </div>
                                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                                    <span className="font-bold text-gray-500 uppercase text-xs tracking-widest">Interview Blogs</span>
                                    <span className="font-black text-xl">{adminStats?.totalInterviewPosts || 0}</span>
                                </div>
                            </div>
                            <Link to="/admin" className="w-full mt-8 block bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-center py-4 rounded-xl font-bold transition-all">
                                Manage Platform Components
                            </Link>
                        </div>

                        <div className="bg-white dark:bg-[#0f172a] p-8 rounded-2xl shadow-xl border border-transparent dark:border-gray-800 flex flex-col justify-center items-center text-center">
                            <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 mb-6">
                                <ShieldCheck size={40} />
                            </div>
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tighter">System Health</h3>
                            <p className="text-gray-500 font-medium mb-8">All systems are running smoothly. Alumni verification queue is active.</p>
                            <div className="flex gap-4 w-full">
                                <div className="flex-1 p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/30">
                                    <p className="text-[10px] font-black uppercase text-green-600 mb-1">Database</p>
                                    <p className="text-lg font-bold text-green-700">Online</p>
                                </div>
                                <div className="flex-1 p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/30">
                                    <p className="text-[10px] font-black uppercase text-green-600 mb-1">Auth API</p>
                                    <p className="text-lg font-bold text-green-700">Secure</p>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Activity Feed / List */}
                        <section>
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                                <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                                {isStudent ? "MY APPLICATIONS" : "MY POSTINGS"}
                            </h2>

                            {(isStudent ? (stats?.appliedOpportunities || []) : (stats?.myOpportunities || [])).length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {(isStudent ? (stats?.appliedOpportunities || []) : (stats?.myOpportunities || [])).map(opp => (
                                        <OpportunityCard key={opp._id} opp={opp} />
                                    ))}
                                </div>
                            ) : (
                                <div className="bg-white dark:bg-[#0f172a] p-8 rounded-2xl shadow-xl flex flex-col items-center text-center border border-transparent dark:border-gray-800">
                                    <EmptyState
                                        title={isStudent ? "No applications yet" : "No postings yet"}
                                        subtitle={isStudent ? "Explore opportunities and start applying today!" : "Help students by sharing opportunities with them."}
                                    />
                                    <Link
                                        to={isStudent ? "/opportunities" : "/create-opportunity"}
                                        className={`mt-8 inline-block px-8 py-3 rounded-xl font-black text-sm uppercase tracking-widest text-white shadow-lg transition active:scale-95 ${isStudent ? 'bg-blue-600 hover:bg-blue-700' : 'bg-green-600 hover:bg-green-700'}`}
                                    >
                                        {isStudent ? "Explore Jobs" : "Post Opportunity"}
                                    </Link>
                                </div>
                            )}
                        </section>

                        {/* Right Side: Quick Links */}
                        <section className="bg-white dark:bg-[#0f172a] p-8 rounded-2xl shadow-xl border border-transparent dark:border-gray-800">
                            <h2 className="text-xl font-black text-gray-900 dark:text-white mb-8 flex items-center gap-2">
                                <span className="w-2 h-6 bg-purple-600 rounded-full"></span>
                                QUICK ACCESS
                            </h2>
                            <div className="grid grid-cols-1 gap-4">
                                <Link to="/interviews" className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 flex gap-4 items-center group hover:bg-blue-600 transition-all">
                                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg text-blue-600 group-hover:bg-white group-hover:text-blue-600 transition-colors">
                                        <MessageSquare size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-blue-900 dark:text-blue-300 text-sm group-hover:text-white">Interview Experiences</h4>
                                        <p className="text-[10px] text-blue-700 dark:text-blue-400 group-hover:text-blue-100 font-bold uppercase">Browse Blog</p>
                                    </div>
                                </Link>

                                <Link to="/guidance" className="p-5 rounded-2xl bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 flex gap-4 items-center group hover:bg-green-600 transition-all">
                                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg text-green-600 group-hover:bg-white group-hover:text-green-600 transition-colors">
                                        <BookOpen size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-green-900 dark:text-green-300 text-sm group-hover:text-white">Guidance Articles</h4>
                                        <p className="text-[10px] text-green-700 dark:text-green-400 group-hover:text-green-100 font-bold uppercase">Career Insights</p>
                                    </div>
                                </Link>

                                <Link to="/referrals" className="p-5 rounded-2xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30 flex gap-4 items-center group hover:bg-purple-600 transition-all">
                                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg text-purple-600 group-hover:bg-white group-hover:text-purple-600 transition-colors">
                                        <Star size={20} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-purple-900 dark:text-purple-300 text-sm group-hover:text-white">Referral System</h4>
                                        <p className="text-[10px] text-purple-700 dark:text-purple-400 group-hover:text-purple-100 font-bold uppercase">{isStudent ? "Request Referrals" : "Manage Requests"}</p>
                                    </div>
                                </Link>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
}
