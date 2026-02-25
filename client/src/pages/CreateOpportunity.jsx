import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import {
    PlusCircle,
    Briefcase,
    MapPin,
    Type,
    AlignLeft,
    Send,
    AlertCircle,
    Building2,
    Sparkles
} from "lucide-react";

export default function CreateOpportunity() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const alumniId = user?._id || user?.id;

    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [form, setForm] = useState({
        title: "",
        company: "",
        description: "",
        location: "",
        type: "Job"
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await fetch("http://localhost:5000/api/opportunities", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, createdBy: alumniId }),
            });

            if (res.ok) {
                toast.success("Opportunity Manifested! ✨", {
                    style: { borderRadius: '15px', background: '#333', color: '#fff' }
                });
                navigate("/opportunities");
            } else if (res.status === 403) {
                toast.error("Your account is under review. You can browse the platform meanwhile.", {
                    duration: 5000,
                    icon: "⏳"
                });
            } else {
                toast.error("Failed to transmit opportunity data.");
            }
        } catch (err) {
            console.error(err);
            toast.error("A localized disruption occurred. Please retry.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <Loader />;

    if (user?.role !== "alumni") {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#020617] p-6 text-center animate-in fade-in duration-700">
                <div className="bg-white dark:bg-[#0f172a] p-12 rounded-[3rem] shadow-2xl max-w-lg border border-red-500/10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full -mr-16 -mt-16"></div>
                    <div className="w-20 h-20 bg-red-50 dark:bg-red-900/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-100 dark:border-red-900/20 shadow-inner">
                        <AlertCircle className="text-red-500" size={40} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-6 uppercase tracking-tight">Access Restricted</h2>
                    <p className="text-gray-500 dark:text-gray-400 font-bold leading-relaxed mb-8">
                        Your current authentication tier does not permit opportunity deployment. Only verified alumni can broadcast new positions.
                    </p>
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="w-full bg-gray-900 dark:bg-gray-800 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-black transition-all active:scale-95 uppercase tracking-widest text-xs"
                    >
                        Return to Console
                    </button>
                    <div className="mt-8 pt-8 border-t dark:border-gray-800">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">SECURE ACCESS PROTOCOL &copy; 2026</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#020617] p-6 transition-colors duration-500">
            <div className="w-full max-w-2xl bg-white dark:bg-[#0f172a] text-black dark:text-white p-12 rounded-[4rem] shadow-2xl border border-transparent dark:border-gray-800 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>

                <header className="mb-12 text-center">
                    <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-blue-100 dark:border-blue-900/30 shadow-inner group-hover:scale-110 transition-transform duration-500">
                        <PlusCircle className="text-blue-600" size={32} />
                    </div>
                    <h2 className="text-3xl font-black mb-3 uppercase tracking-tight">Deploy Opportunity</h2>
                    <p className="text-gray-400 font-bold uppercase tracking-[0.2em] text-[10px]">Alumni Broadcast Initiative</p>
                </header>

                <form onSubmit={handleSubmit} className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="group">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">
                                <Sparkles size={12} /> Position Title
                            </label>
                            <input
                                name="title"
                                placeholder="e.g. Senior Logic Architect"
                                className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="group">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">
                                <Building2 size={12} /> Company Hub
                            </label>
                            <input
                                name="company"
                                placeholder="e.g. Meta-Verse Inc."
                                className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="group">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">
                                <MapPin size={12} /> Deployment Zone
                            </label>
                            <input
                                name="location"
                                placeholder="e.g. Remote Core"
                                className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner placeholder:text-gray-300 dark:placeholder:text-gray-600"
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="group">
                            <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">
                                <Type size={12} /> Engagement Type
                            </label>
                            <select
                                name="type"
                                className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-black uppercase tracking-widest text-xs cursor-pointer shadow-inner appearance-none"
                                onChange={handleChange}
                                value={form.type}
                            >
                                <option value="Internship">Internship</option>
                                <option value="Job">Full-time Job</option>
                                <option value="Mentorship">Special Mentorship</option>
                            </select>
                        </div>
                    </div>

                    <div className="group">
                        <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">
                            <AlignLeft size={12} /> Technical Specifications
                        </label>
                        <textarea
                            name="description"
                            placeholder="Detail the mission objectives and required cognitive skillsets..."
                            rows="5"
                            className="w-full p-6 rounded-[2rem] bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-medium leading-relaxed italic shadow-inner placeholder:text-gray-300 dark:placeholder:text-gray-600"
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className={`w-full font-black py-6 rounded-[2rem] transition-all mt-4 relative overflow-hidden group/btn flex items-center justify-center gap-3 uppercase tracking-[0.3em] text-xs shadow-2xl active:scale-95 ${submitting ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30 hover:shadow-blue-600/50"}`}
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            {submitting ? "Transmitting..." : (
                                <><Send size={18} /> Initialize Broadcast</>
                            )}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000"></div>
                    </button>
                </form>

                <footer className="mt-12 text-center">
                    <p className="text-[9px] font-black text-gray-300 dark:text-gray-700 uppercase tracking-[0.5em]">AlumniSphere Opportunity Node &copy; 2026</p>
                </footer>
            </div>
        </div>
    );
}
