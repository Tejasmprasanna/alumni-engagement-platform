import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import {
    Users,
    MessageSquare,
    Clock,
    CheckCircle,
    XCircle,
    History,
    Zap,
    Briefcase,
    ChevronRight,
    Search
} from "lucide-react";

const alumniList = [
    { id: "alumni001", name: "Rahul Sharma", company: "Google", role: "Software Engineer", skills: ["React", "Go", "Cloud"] },
    { id: "alumni002", name: "Priya Mehta", company: "Microsoft", role: "Product Manager", skills: ["Agile", "Strategy", "UX"] },
    { id: "alumni003", name: "Ankit Verma", company: "Amazon", role: "Data Scientist", skills: ["Python", "ML", "AWS"] }
];

export default function Mentorship() {
    const { user } = useAuth();
    const currentUserId = user?._id || user?.id;
    const isStudent = user?.role === "student";
    const isAlumni = user?.role === "alumni";

    const [selectedAlumni, setSelectedAlumni] = useState(null);
    const [message, setMessage] = useState("");
    const [mentorshipRequests, setMentorshipRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (currentUserId) {
            fetchRequests();
        }
    }, [currentUserId]);

    const fetchRequests = async () => {
        try {
            const endpoint = isStudent
                ? `http://localhost:5000/api/mentorship/student/${currentUserId}`
                : `http://localhost:5000/api/mentorship/alumni/${currentUserId}`;

            const res = await fetch(endpoint);
            const result = await res.json();

            if (result.success) {
                setMentorshipRequests(result.data);
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to fetch mentorship data");
        } finally {
            setLoading(false);
        }
    };

    const handleRequestSubmit = async (e) => {
        e.preventDefault();
        if (!selectedAlumni) return;

        setSubmitting(true);
        try {
            const res = await fetch("http://localhost:5000/api/mentorship/request", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    studentId: currentUserId,
                    alumniId: selectedAlumni.id,
                    message
                })
            });

            const result = await res.json();

            if (result.success) {
                toast.success("Mentorship request sent! 🚀", {
                    style: { borderRadius: '15px', background: '#333', color: '#fff' }
                });
                setMessage("");
                setSelectedAlumni(null);
                fetchRequests();
            } else {
                toast.error(result.message || "Failed to send request.");
            }
        } catch (err) {
            console.error(err);
            toast.error("An error occurred while sending the request.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleUpdateStatus = async (id, status) => {
        try {
            const res = await fetch(`http://localhost:5000/api/mentorship/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            });

            const result = await res.json();

            if (result.success) {
                toast.success(`Request ${status} successfully! ✅`);
                fetchRequests();
            } else {
                toast.error(result.message || "Failed to update status");
            }
        } catch (err) {
            console.error(err);
            toast.error("Error updating mentorship request");
        }
    };

    const StatusBadge = ({ status }) => {
        const styles = {
            pending: "bg-yellow-100/50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-500",
            accepted: "bg-green-100/50 text-green-700 dark:bg-green-900/20 dark:text-green-500",
            rejected: "bg-red-100/50 text-red-700 dark:bg-red-900/20 dark:text-red-500"
        };
        const icons = {
            pending: <Clock size={12} />,
            accepted: <CheckCircle size={12} />,
            rejected: <XCircle size={12} />
        };
        return (
            <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase flex items-center gap-1.5 border border-transparent dark:border-current/10 ${styles[status]}`}>
                {icons[status]}
                {status}
            </span>
        );
    };

    if (loading) return <Loader />;

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#020617] p-6 md:p-10 transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                <header className="mb-16">
                    <div className="flex items-center gap-3 mb-4">
                        <Users className="text-blue-600" size={32} />
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Mentorship HUB</h1>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 font-bold max-w-2xl leading-relaxed">
                        {isStudent
                            ? "Accelerate your career by connecting with industry-leading alumni who have been in your shoes."
                            : "Guide the next generation of talent by managing your incoming mentorship queries."}
                    </p>
                </header>

                {isStudent && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                        {/* Main Interaction Area */}
                        <div className="lg:col-span-8 space-y-12">
                            <section>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                                        <Zap className="text-yellow-500" size={20} />
                                        SELECT A MENTOR
                                    </h2>
                                    <div className="hidden md:flex items-center gap-1 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                                        <Search size={14} />
                                        Search alumni database
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {alumniList.map((alumni) => (
                                        <div
                                            key={alumni.id}
                                            onClick={() => setSelectedAlumni(alumni)}
                                            className={`group cursor-pointer p-8 rounded-[2rem] border-2 transition-all duration-500 shadow-xl flex flex-col gap-6 relative overflow-hidden ${selectedAlumni?.id === alumni.id
                                                ? "border-blue-600 bg-blue-50/50 dark:bg-blue-900/20"
                                                : "border-transparent bg-white dark:bg-[#0f172a] hover:border-blue-300 dark:hover:border-blue-800 hover:-translate-y-2"
                                                }`}
                                        >
                                            <div className="flex items-center gap-5 relative z-10">
                                                <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-2xl font-black shadow-inner transition-transform group-hover:scale-110 duration-500 ${selectedAlumni?.id === alumni.id ? 'bg-blue-600 text-white' : 'bg-blue-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400'}`}>
                                                    {alumni.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight mb-1 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{alumni.name}</h3>
                                                    <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold uppercase tracking-[0.2em] flex items-center gap-1">
                                                        <Briefcase size={12} />
                                                        {alumni.role} @ {alumni.company}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2 relative z-10">
                                                {alumni.skills.map(skill => (
                                                    <span key={skill} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-[9px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest border border-gray-200 dark:border-gray-700">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>

                                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {selectedAlumni && (
                                <section className="bg-white dark:bg-[#0f172a] p-10 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-transparent dark:border-gray-800 animate-in fade-in slide-in-from-bottom-10 duration-700">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="p-3 bg-blue-100 dark:bg-blue-900/50 rounded-2xl text-blue-600">
                                            <MessageSquare size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">ENGAGE WITH {selectedAlumni.name}</h3>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Send a personalized request to start your journey</p>
                                        </div>
                                    </div>
                                    <form onSubmit={handleRequestSubmit} className="space-y-8">
                                        <div className="relative group">
                                            <textarea
                                                placeholder="Craft your request... What challenges are you facing? What specific areas do you want to grow in?"
                                                rows="6"
                                                className="w-full p-8 rounded-3xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/20 text-gray-900 dark:text-white transition-all font-medium leading-relaxed italic placeholder:text-gray-300 dark:placeholder:text-gray-600 shadow-inner"
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                required
                                            ></textarea>
                                            <div className="absolute right-6 bottom-6 flex items-center gap-2 text-[10px] font-black text-gray-300 uppercase tracking-widest">
                                                <Clock size={12} />
                                                Drafting
                                            </div>
                                        </div>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button
                                                type="submit"
                                                disabled={submitting}
                                                className={`flex-1 font-black py-5 rounded-2xl shadow-2xl transition-all active:scale-95 uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 ${submitting ? "bg-blue-400 cursor-not-allowed opacity-50" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30 hover:shadow-blue-600/50"}`}
                                            >
                                                {submitting ? "TRANSMITTING..." : (
                                                    <><Zap size={18} /> INITIALIZE CONNECTION</>
                                                )}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setSelectedAlumni(null)}
                                                className="px-10 py-5 font-black border-2 border-gray-100 dark:border-gray-800 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-400 uppercase tracking-widest text-xs"
                                            >
                                                DISCARD
                                            </button>
                                        </div>
                                    </form>
                                </section>
                            )}
                        </div>

                        {/* Right Column: Dynamic History */}
                        <div className="lg:col-span-4 space-y-12">
                            <section className="bg-white dark:bg-[#0f172a] p-8 rounded-[2.5rem] shadow-xl border border-transparent dark:border-gray-800 h-fit sticky top-10">
                                <h2 className="text-lg font-black mb-8 flex items-center text-gray-900 dark:text-white uppercase tracking-[0.2em] gap-3">
                                    <History className="text-blue-600" size={18} />
                                    HISTORY
                                </h2>
                                <div className="space-y-6">
                                    {mentorshipRequests.length > 0 ? (
                                        mentorshipRequests.map((req) => (
                                            <div key={req._id} className="group p-5 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900 transition-all duration-300">
                                                <div className="flex justify-between items-start mb-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-[10px] font-black text-blue-600">
                                                            {(alumniList.find(a => a.id === req.alumniId)?.name || "A").charAt(0)}
                                                        </div>
                                                        <h4 className="font-black text-xs text-gray-900 dark:text-white uppercase tracking-tight">{alumniList.find(a => a.id === req.alumniId)?.name || req.alumniId}</h4>
                                                    </div>
                                                    <StatusBadge status={req.status} />
                                                </div>
                                                <p className="text-[11px] text-gray-500 dark:text-gray-400 italic line-clamp-2 leading-relaxed">"{req.message}"</p>
                                                <div className="mt-4 flex justify-end">
                                                    <ChevronRight className="text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" size={16} />
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="py-10 text-center">
                                            <div className="w-12 h-12 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                                                <History className="text-gray-200 dark:text-gray-700" size={20} />
                                            </div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">No requests recorded</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>
                )}

                {isAlumni && (
                    <section>
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="text-2xl font-black flex items-center text-gray-900 dark:text-white uppercase tracking-tight gap-4">
                                <span className="w-1 h-10 bg-blue-600 rounded-full"></span>
                                INCOMING MENTORSHIP QUERIES
                            </h2>
                            <div className="text-[10px] font-black text-blue-600 uppercase bg-blue-50 dark:bg-blue-900/30 px-4 py-2 rounded-full tracking-widest">
                                {mentorshipRequests.filter(r => r.status === 'pending').length} ACTION REQUIRED
                            </div>
                        </div>
                        {mentorshipRequests.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                                {mentorshipRequests.map((req) => (
                                    <div key={req._id} className="bg-white dark:bg-[#0f172a] p-10 rounded-[3rem] shadow-2xl border border-transparent dark:border-gray-800 flex flex-col h-full hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-500 group relative overflow-hidden">
                                        <div className="flex justify-between items-start mb-8 relative z-10">
                                            <div className="flex items-center gap-5">
                                                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center rounded-2xl text-white font-black text-xl shadow-lg">
                                                    {req.studentId.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-[9px] text-gray-400 uppercase tracking-[0.3em] font-black mb-1">PROSPECTIVE MENTEE</p>
                                                    <h3 className="text-xl font-black text-gray-900 dark:text-white leading-tight uppercase tracking-tight">{req.studentId}</h3>
                                                </div>
                                            </div>
                                            <StatusBadge status={req.status} />
                                        </div>
                                        <div className="bg-gray-50/80 dark:bg-gray-800/50 p-8 rounded-3xl mb-10 flex-1 border border-gray-100 dark:border-gray-700 italic group-hover:bg-blue-50/50 dark:group-hover:bg-blue-900/10 transition-all duration-500 relative z-10 font-medium text-gray-700 dark:text-gray-300 leading-loose text-sm shadow-inner">
                                            "{req.message}"
                                        </div>
                                        {req.status === "pending" && (
                                            <div className="grid grid-cols-2 gap-5 relative z-10">
                                                <button
                                                    onClick={() => handleUpdateStatus(req._id, "accepted")}
                                                    className="bg-green-600 hover:bg-green-700 text-white py-5 rounded-2xl font-black tracking-[0.2em] text-[10px] transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-green-600/20 uppercase"
                                                >
                                                    ACCEPT REQUEST
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateStatus(req._id, "rejected")}
                                                    className="bg-red-500/10 hover:bg-red-500/20 text-red-500 py-5 rounded-2xl font-black tracking-[0.2em] text-[10px] transition-all hover:scale-[1.02] active:scale-95 border border-red-500/20 uppercase"
                                                >
                                                    DECLINE
                                                </button>
                                            </div>
                                        )}
                                        {req.status !== "pending" && (
                                            <div className="text-center font-black text-gray-300 dark:text-gray-600 uppercase tracking-[0.4em] text-[10px] py-5 bg-gray-50/50 dark:bg-gray-800/30 rounded-2xl border border-dashed border-gray-100 dark:border-gray-800 relative z-10 shadow-inner">
                                                TRANSACTION COMPLETED: {req.status}
                                            </div>
                                        )}
                                        <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-600/5 rounded-full translate-x-1/2 translate-y-1/2 dark:bg-blue-600/10 transition-transform group-hover:scale-150 duration-700"></div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-32 text-center bg-white dark:bg-[#0f172a] rounded-[4rem] shadow-xl border border-transparent dark:border-gray-800">
                                <div className="w-24 h-24 bg-gray-50 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <MessageSquare className="text-gray-200 dark:text-gray-700" size={40} />
                                </div>
                                <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-widest mb-2">SILENCE IS GOLDEN</h3>
                                <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.2em]">You have no active mentorship requests at the moment.</p>
                            </div>
                        )}
                    </section>
                )}
            </div>

            <footer className="mt-24 text-center pb-12">
                <p className="text-gray-300 dark:text-gray-700 text-[10px] font-black uppercase tracking-[0.5em]">AlumniSphere Mentorship Neural-Network &copy; 2026</p>
            </footer>
        </div>
    );
}
