import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createInterview } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

export default function SubmitExperience() {
    const { token } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        company: "",
        role: "",
        domain: "",
        difficulty: "Medium",
        content: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createInterview(form, token);
            toast.success("Interview experience submitted for moderation!");
            navigate("/interviews");
        } catch (err) {
            toast.error("Submission failed");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="min-h-screen flex items-center justify-center p-6 py-20 bg-[#020617]">
            <div className="w-full max-w-2xl glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl animate-in zoom-in duration-500">
                <h1 className="text-3xl font-black mb-2">Share Your Experience</h1>
                <p className="text-slate-400 mb-8 font-medium">Help students by sharing your interview journey.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Company Name</label>
                            <input
                                required
                                className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                placeholder="e.g. Google"
                                onChange={e => setForm({ ...form, company: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Role/Position</label>
                            <input
                                required
                                className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                placeholder="e.g. Software Engineer"
                                onChange={e => setForm({ ...form, role: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Domain</label>
                            <input
                                className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                placeholder="e.g. Frontend, Data Science"
                                onChange={e => setForm({ ...form, domain: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Difficulty</label>
                            <select
                                className="w-full p-4 rounded-xl border border-white/5 bg-white/5 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold text-white"
                                onChange={e => setForm({ ...form, difficulty: e.target.value })}
                                value={form.difficulty}
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Detailed Content</label>
                        <textarea
                            required
                            rows="6"
                            className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            placeholder="Share questions asked, rounds information, and tips..."
                            onChange={e => setForm({ ...form, content: e.target.value })}
                        ></textarea>
                    </div>

                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black text-lg transition-all shadow-xl shadow-blue-500/20 uppercase tracking-widest">
                        Submit for Review
                    </button>
                </form>
            </div>
        </div>
    );
}
