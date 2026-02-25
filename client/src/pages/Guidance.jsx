import { useState, useEffect } from "react";
import { getAllGuidance, createGuidance } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import { BookOpen, MapPin, Briefcase, GraduationCap, Rocket } from "lucide-react";

export default function Guidance() {
    const { user, token } = useAuth();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState("all");

    // Form state
    const [form, setForm] = useState({ title: "", category: "careers", content: "" });

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            const data = await getAllGuidance();
            setArticles(data);
        } catch (err) {
            toast.error("Failed to fetch articles");
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await createGuidance(form, token);
            toast.success("Article published!");
            setShowForm(false);
            setForm({ title: "", category: "careers", content: "" });
            fetchArticles();
        } catch (err) {
            toast.error("Failed to publish");
        }
    };

    const filtered = filter === "all" ? articles : articles.filter(a => a.category === filter);

    if (loading) return <Loader />;

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b pb-8 dark:border-gray-800">
                <div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">Guidance & Insights</h1>
                    <p className="text-gray-500 font-medium">Expert advice on careers, further studies, and startups.</p>
                </div>
                {user?.role === "alumni" && user?.isVerifiedAlumni && (
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-500/20"
                    >
                        {showForm ? "Cancel" : "Post an Article"}
                    </button>
                )}
            </div>

            {showForm && (
                <form onSubmit={handleCreate} className="bg-white dark:bg-gray-900 border dark:border-gray-800 p-8 rounded-3xl shadow-xl space-y-6">
                    <div>
                        <label className="block text-sm font-bold uppercase text-gray-400 mb-2">Article Title</label>
                        <input
                            required
                            className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                            placeholder="e.g. Navigating SDE Interviews"
                            value={form.title}
                            onChange={e => setForm({ ...form, title: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold uppercase text-gray-400 mb-2">Category</label>
                        <select
                            className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold"
                            value={form.category}
                            onChange={e => setForm({ ...form, category: e.target.value })}
                        >
                            <option value="careers">Careers</option>
                            <option value="higher-studies">Higher Studies</option>
                            <option value="startups">Startups</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-bold uppercase text-gray-400 mb-2">Content</label>
                        <textarea
                            required
                            rows="8"
                            className="w-full p-4 rounded-xl border dark:border-gray-800 bg-gray-50 dark:bg-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            placeholder="Share your detailed insights..."
                            value={form.content}
                            onChange={e => setForm({ ...form, content: e.target.value })}
                        ></textarea>
                    </div>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black uppercase tracking-widest transition-all">
                        Publish Article
                    </button>
                </form>
            )}

            {/* FILTERS */}
            <div className="flex flex-wrap gap-4">
                {["all", "careers", "higher-studies", "startups"].map((c) => (
                    <button
                        key={c}
                        onClick={() => setFilter(c)}
                        className={`px-6 py-2 rounded-full font-bold capitalize transition-all border ${filter === c ? "bg-blue-600 text-white border-blue-600" : "bg-white dark:bg-gray-900 dark:border-gray-800 dark:text-gray-400"
                            }`}
                    >
                        {c.replace("-", " ")}
                    </button>
                ))}
            </div>

            {/* ARTICLES GRID */}
            {filtered.length === 0 ? (
                <p className="text-center text-gray-500 py-20 font-medium">No articles found in this category.</p>
            ) : (
                <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                    {filtered.map((a) => (
                        <div key={a._id} className="break-inside-avoid bg-white dark:bg-gray-900 border dark:border-gray-800 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-500 mb-4">
                                {a.category === "careers" ? <Briefcase size={14} /> : a.category === "higher-studies" ? <GraduationCap size={14} /> : <Rocket size={14} />}
                                {a.category.replace("-", " ")}
                            </div>
                            <h3 className="text-2xl font-black mb-4 leading-tight">{a.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400 font-medium mb-6 whitespace-pre-wrap line-clamp-6">
                                {a.content}
                            </p>
                            <div className="pt-6 border-t dark:border-gray-800 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-black uppercase text-sm">
                                        {a.authorId.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm leading-none mb-1">{a.authorId.name}</p>
                                        <p className="text-xs text-gray-500 font-medium">{a.authorId.company}</p>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400 font-bold">{new Date(a.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
