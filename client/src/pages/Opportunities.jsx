import { useEffect, useState } from "react";
import { getOpportunities, applyOpportunity } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { MapPin, Briefcase, Users, Search, X, CheckCircle } from "lucide-react";

export default function Opportunities() {
    const { user } = useAuth();
    const [opportunities, setOpportunities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [locationFilter, setLocationFilter] = useState("All Locations");
    const [typeFilter, setTypeFilter] = useState("All Types");

    const userId = user?._id || user?.id;

    const fetchOpportunities = async () => {
        try {
            const res = await getOpportunities();
            const data = res.data;
            setOpportunities(Array.isArray(data) ? data : []);
            setError(null);
        } catch (err) {
            console.error("Failed to fetch opportunities", err);
            setError(err.response?.data?.message || "Failed to load opportunities. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOpportunities();
    }, []);

    const handleApply = async (id) => {
        try {
            const res = await applyOpportunity(id);
            if (res.data.message) {
                toast.success(res.data.message);
                fetchOpportunities();
            }
        } catch (err) {
            console.error(err);
            if (err.response?.status === 403 && err.response?.data?.message?.includes("not approved")) {
                toast.error("Your account is under review. You can browse the platform meanwhile.", {
                    duration: 5000,
                    icon: "⏳"
                });
            } else {
                toast.error(err.response?.data?.message || "An error occurred");
            }
        }
    };

    const clearFilters = () => {
        setSearch("");
        setLocationFilter("All Locations");
        setTypeFilter("All Types");
    };

    const filteredOpportunities = opportunities.filter(opp => {
        if (!opp) return false;
        const matchesSearch =
            (opp.title?.toLowerCase().includes(search.toLowerCase()) ||
                opp.company?.toLowerCase().includes(search.toLowerCase()));

        const matchesLocation =
            locationFilter === "All Locations" || opp.location === locationFilter;

        const matchesType =
            typeFilter === "All Types" || opp.type === typeFilter;

        return matchesSearch && matchesLocation && matchesType;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center gap-4">
                <Loader />
                <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-xs animate-pulse">Synchronizing Opportunities...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center">
                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20">
                    <X className="text-red-500" size={40} />
                </div>
                <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">System Interrupted</h2>
                <p className="text-red-400 font-bold mb-8 max-w-md">{error}</p>
                <button
                    onClick={fetchOpportunities}
                    className="bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] border border-white/5 transition-all active:scale-95"
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020617] text-white p-6 md:p-10 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-3xl font-black text-white mb-2 underline decoration-blue-600 decoration-4 underline-offset-8 uppercase tracking-tight">Available Opportunities</h1>
                    <p className="text-slate-400 font-bold italic">Explore jobs and internships tailored for you</p>
                </header>

                {/* Filter Bar */}
                <div className="mb-10 glass p-4 md:p-6 rounded-2xl border border-white/5 flex flex-col lg:flex-row gap-4 items-center transition-all">
                    <div className="relative w-full lg:flex-1">
                        <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by title or company..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border-none outline-none focus:ring-2 focus:ring-blue-600 transition-all font-bold placeholder:text-slate-600"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full lg:w-auto">
                        <div className="relative">
                            <select
                                className="w-full p-4 rounded-2xl bg-white/5 border-none outline-none focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer font-black uppercase text-[10px] tracking-widest appearance-none text-slate-300"
                                value={locationFilter}
                                onChange={(e) => setLocationFilter(e.target.value)}
                            >
                                <option className="bg-[#0f172a]">All Locations</option>
                                <option className="bg-[#0f172a]">Remote</option>
                                <option className="bg-[#0f172a]">Bangalore</option>
                                <option className="bg-[#0f172a]">Chennai</option>
                                <option className="bg-[#0f172a]">Hyderabad</option>
                            </select>
                            <MapPin className="absolute right-4 top-4.5 w-4 h-4 text-gray-400 pointer-events-none" size={16} />
                        </div>

                        <div className="relative">
                            <select
                                className="w-full p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-2 focus:ring-blue-600 transition-all cursor-pointer font-black uppercase text-[10px] tracking-widest appearance-none text-gray-600 dark:text-gray-300"
                                value={typeFilter}
                                onChange={(e) => setTypeFilter(e.target.value)}
                            >
                                <option>All Types</option>
                                <option>Internship</option>
                                <option>Job</option>
                                <option>Mentorship</option>
                            </select>
                            <Briefcase className="absolute right-4 top-4.5 w-4 h-4 text-gray-400 pointer-events-none" size={16} />
                        </div>

                        <button
                            onClick={clearFilters}
                            className="col-span-2 md:col-span-1 p-4 rounded-2xl bg-white/5 hover:bg-white/10 font-black transition-all text-slate-300 flex items-center justify-center gap-2 uppercase text-[10px] tracking-widest"
                        >
                            <X size={16} />
                            RESET
                        </button>
                    </div>
                </div>

                {filteredOpportunities.length === 0 ? (
                    <div className="py-24 text-center glass rounded-[3rem] border border-white/5 animate-in fade-in duration-700">
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/5">
                            <Search className="text-slate-600" size={40} />
                        </div>
                        <EmptyState
                            title="NO POSITIONS MATCH YOUR SEARCH"
                            subtitle="Try broadening your filters or searching for different keywords to see more results."
                        />
                        <button
                            onClick={clearFilters}
                            className="mt-12 bg-blue-600 text-white px-12 py-5 rounded-[2rem] font-black shadow-xl shadow-blue-600/20 hover:bg-blue-500 transition-all active:scale-95 uppercase text-[10px] tracking-[0.2em]"
                        >
                            REFRESH ALL LISTINGS
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {filteredOpportunities.map((opp) => {
                            if (!opp) return null;
                            const hasApplied = opp.applicants?.includes(userId);

                            return (
                                <div
                                    key={opp._id}
                                    className="glass rounded-3xl p-8 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)] transition-all duration-500 border border-white/5 flex flex-col group h-full relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700"></div>

                                    <div className="mb-8 text-center border-b border-white/5 pb-8 relative z-10">
                                        <h2 className="text-2xl font-black text-white mb-2 leading-tight group-hover:text-blue-500 transition-colors uppercase tracking-tight">{opp.title}</h2>
                                        <p className="text-blue-500 font-black uppercase tracking-[0.3em] text-[10px]">{opp.company}</p>
                                    </div>

                                    <div className="flex flex-wrap justify-center items-center text-slate-500 mb-8 gap-3 text-[10px] mt-2 relative z-10">
                                        <span className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/5 font-black uppercase tracking-widest">
                                            <MapPin className="w-3 h-3 mr-1.5 text-red-500" />
                                            {opp.location}
                                        </span>
                                        <span className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/5 font-black uppercase tracking-widest">
                                            <Briefcase className="w-3 h-3 mr-1.5 text-blue-500" />
                                            {opp.type}
                                        </span>
                                        <span className="flex items-center px-4 py-2 bg-white/5 rounded-full border border-white/5 font-black uppercase tracking-widest">
                                            <Users className="w-3 h-3 mr-1.5 text-green-500" />
                                            {opp.applicants?.length || 0} APPLICANTS
                                        </span>
                                    </div>

                                    <div className="relative z-10 flex-1 flex flex-col justify-center mb-10">
                                        <p className="text-slate-400 text-sm italic leading-relaxed text-center font-medium line-clamp-4">
                                            "{opp.description}"
                                        </p>
                                    </div>

                                    {user?.role === "student" && (
                                        <button
                                            onClick={() => !hasApplied && handleApply(opp._id)}
                                            disabled={hasApplied}
                                            className={`relative z-10 mt-auto w-full font-black py-4 px-6 rounded-2xl transition-all duration-300 shadow-xl active:scale-95 flex items-center justify-center gap-3 uppercase tracking-[0.1em] text-xs ${hasApplied
                                                ? "bg-white/5 cursor-not-allowed text-slate-600 border border-white/5"
                                                : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30 hover:shadow-blue-600/50"
                                                }`}
                                        >
                                            {hasApplied ? (
                                                <><CheckCircle size={18} /> SUCCESS</>
                                            ) : (
                                                <>APPLY NOW <Briefcase size={16} /></>
                                            )}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

                <footer className="mt-20 text-center pb-10">
                    <p className="text-gray-400 dark:text-gray-600 text-xs font-black uppercase tracking-[0.3em]">AlumniSphere Opportunity Portal &copy; 2026</p>
                </footer>
            </div>
        </div>
    );
}
