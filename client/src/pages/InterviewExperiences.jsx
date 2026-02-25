import { useState, useEffect } from "react";
import { getAllInterviews } from "../services/api";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import { Search, MapPin, Building, Briefcase, Award } from "lucide-react";

export default function InterviewExperiences() {
    const [interviews, setInterviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("");

    useEffect(() => {
        fetchInterviews();
    }, []);

    const fetchInterviews = async () => {
        try {
            const data = await getAllInterviews();
            setInterviews(data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    const filtered = interviews.filter(i =>
        i.company.toLowerCase().includes(filter.toLowerCase()) ||
        i.role.toLowerCase().includes(filter.toLowerCase())
    );

    if (loading) return <Loader />;

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black tracking-tight mb-2">Interview Knowledge Base</h1>
                    <p className="text-gray-500 dark:text-gray-400 font-medium italic">Learn from the experiences of our verified alumni</p>
                </div>
                <Link to="/submit-interview" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all text-center">
                    + Share Your Experience
                </Link>
            </div>

            {/* SEARCH */}
            <div className="relative max-w-xl mx-auto">
                <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                <input
                    type="text"
                    placeholder="Search company or role..."
                    className="w-full p-4 pl-12 rounded-2xl border dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                />
            </div>

            {filtered.length === 0 ? (
                <div className="text-center py-20 bg-gray-50 dark:bg-gray-900/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                    <p className="text-gray-500 font-medium">No interview experiences found matching your search.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-8">
                    {filtered.map((item) => (
                        <div key={item._id} className="bg-white dark:bg-gray-900 p-8 rounded-3xl border dark:border-gray-800 shadow-sm hover:shadow-xl transition-all group">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl text-blue-600 dark:text-blue-300">
                                    <Building size={24} />
                                </div>
                                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase ${item.difficulty === "Easy" ? "bg-green-100 text-green-600" :
                                        item.difficulty === "Medium" ? "bg-orange-100 text-orange-600" :
                                            "bg-red-100 text-red-600"
                                    }`}>
                                    {item.difficulty}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-600 transition-colors uppercase">{item.company}</h3>
                            <p className="text-gray-600 dark:text-gray-300 font-semibold flex items-center gap-2 mb-6">
                                <Briefcase size={16} /> {item.role}
                            </p>

                            <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl mb-6 relative overflow-hidden">
                                <p className="text-gray-700 dark:text-gray-400 line-clamp-4 leading-relaxed font-medium">
                                    {item.content}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t dark:border-gray-800">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center font-bold text-xs uppercase">
                                        {item.authorId.name.charAt(0)}
                                    </div>
                                    <span className="text-sm font-bold opacity-70">{item.authorId.name}</span>
                                </div>
                                <span className="text-xs font-bold text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
