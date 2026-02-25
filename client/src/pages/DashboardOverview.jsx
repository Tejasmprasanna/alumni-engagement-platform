import API from '../services/api';

const OverviewCard = ({ icon: Icon, label, value, trend, color }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="glass p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group"
    >
        <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${color} bg-opacity-10 border border-blue-500/20`}>
                <Icon size={24} />
            </div>
            {trend && (
                <div className="text-[10px] font-black bg-green-500/10 text-green-500 px-2 py-1 rounded-full flex items-center gap-1">
                    <TrendingUp size={12} /> {trend}
                </div>
            )}
        </div>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
        <h3 className="text-3xl font-black">{value}</h3>
    </motion.div>
);

const DashboardOverview = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        students: 0,
        alumni: 0,
        admins: 0,
        approvedUsers: 0,
        totalJobs: 0,
        totalApplications: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await API.get("/admin/analytics");
                setStats(res.data);
            } catch (err) {
                console.error("Dashboard stats fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Synchronizing Dashboard Metrics...</p>
            </div>
        );
    }

    return (
        <div className="animate-in fade-in duration-700">
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl font-black mb-2 tracking-tight">System Overview</h1>
                <p className="text-slate-400 font-medium font-bold uppercase text-[10px] tracking-[0.2em]">Welcome back, Super Admin. Live data stream active.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <OverviewCard
                    icon={Users}
                    label="Platform Users"
                    value={stats.totalUsers.toLocaleString()}
                    trend="+12%"
                    color="text-blue-500"
                />
                <OverviewCard
                    icon={GraduationCap}
                    label="Active Students"
                    value={stats.students.toLocaleString()}
                    trend="+8%"
                    color="text-indigo-500"
                />
                <OverviewCard
                    icon={Briefcase}
                    label="Verified Alumni"
                    value={stats.alumni.toLocaleString()}
                    trend="+5%"
                    color="text-emerald-500"
                />
                <OverviewCard
                    icon={Activity}
                    label="Applications"
                    value={stats.totalApplications.toLocaleString()}
                    color="text-amber-500"
                />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass p-8 rounded-3xl border border-white/5">
                    <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
                        <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                        LIVE PLATFORM ACTIVITY
                    </h2>

                    <div className="space-y-6">
                        <MetricItem label="Open Opportunities" value={stats.totalJobs.toLocaleString()} progress={100} />
                        <MetricItem label="Verified Accounts" value={stats.approvedUsers.toLocaleString()} progress={(stats.approvedUsers / stats.totalUsers) * 100 || 0} />
                        <MetricItem label="Administrative Nodes" value={stats.admins.toLocaleString()} progress={100} />
                    </div>
                </div>

                <div className="glass p-8 rounded-3xl border border-white/5 flex flex-col items-center justify-center text-center">
                    <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500 mb-6 border border-blue-500/20">
                        <Database size={40} />
                    </div>
                    <h3 className="text-2xl font-black mb-2">System Health</h3>
                    <p className="text-slate-400 font-medium mb-10">All platform components are operating within normal parameters.</p>

                    <div className="w-full space-y-3">
                        <HealthBadge icon={Database} label="Main Database" status="Online" color="text-green-500" />
                        <HealthBadge icon={Lock} label="Auth System" status="Secure" color="text-green-500" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const MetricItem = ({ label, value, progress }) => (
    <div>
        <div className="flex justify-between items-center mb-2">
            <span className="font-bold text-sm text-slate-300">{label}</span>
            <span className="font-black text-blue-400">{value}</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-blue-600"
            />
        </div>
    </div>
);

const HealthBadge = ({ icon: Icon, label, status, color }) => (
    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
        <div className="flex items-center gap-3">
            <Icon size={18} className="text-slate-500" />
            <span className="font-bold text-xs text-slate-400 uppercase tracking-widest">{label}</span>
        </div>
        <span className={`font-black text-xs uppercase tracking-widest ${color}`}>{status}</span>
    </div>
);

export default DashboardOverview;
