import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import {
    User,
    Mail,
    Briefcase,
    BookOpen,
    Calendar,
    Edit3,
    Save,
    X,
    Cpu,
    ChevronLeft,
    GraduationCap,
    PenTool,
    Camera,
    Loader2
} from "lucide-react";

export default function Profile() {
    const { user, loading } = useAuth();

    if (loading) return <Loader />;
    if (!user) return null;

    const userId = user?._id || user?.id;

    const [profile, setProfile] = useState(null);
    const [profileLoading, setProfileLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        skills: "",
        company: "",
        department: "",
        graduationYear: "",
        avatar: ""
    });

    useEffect(() => {
        if (userId) {
            fetchProfile();
        }
    }, [userId]);

    const fetchProfile = async () => {
        try {
            const res = await axios.get(`http://localhost:5000/api/users/${userId}`);
            if (res.data.success) {
                const data = res.data.data;
                setProfile(data);
                setFormData({
                    name: data.name || "",
                    bio: data.bio || "",
                    skills: data.skills ? data.skills.join(", ") : "",
                    company: data.company || "",
                    department: data.department || "",
                    graduationYear: data.graduationYear || "",
                    avatar: data.avatar || ""
                });
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to load profile");
        } finally {
            setProfileLoading(false);
        }
    };

    const uploadAvatar = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setUploading(true);
        const uploadFormData = new FormData();
        uploadFormData.append("file", file);

        try {
            const res = await axios.post("http://localhost:5000/api/upload", uploadFormData);
            if (res.data.success) {
                setFormData(prev => ({ ...prev, avatar: res.data.url }));
                toast.success("Avatar uploaded! Remember to save profile.");
            }
        } catch (err) {
            toast.error("Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            const updatedData = {
                ...formData,
                skills: formData.skills.split(",").map(s => s.trim()).filter(s => s !== "")
            };
            const res = await axios.put(`http://localhost:5000/api/users/update-profile`, updatedData);
            if (res.data.success) {
                toast.success("Profile updated successfully! ✨");
                setProfile(res.data.data);
                // Also update user in sessionStorage to sync globally
                const currentInfo = JSON.parse(sessionStorage.getItem("userInfo") || "{}");
                sessionStorage.setItem("userInfo", JSON.stringify({ ...currentInfo, ...res.data.data }));
                setIsEditing(false);
            }
        } catch (err) {
            console.error(err);
            toast.error("Failed to update profile");
        }
    };

    if (profileLoading) return <Loader />;
    if (!profile) return <div className="text-center p-20 font-black text-slate-500 uppercase tracking-widest">User Neural-Link Not Found</div>;

    const initials = profile.name ? profile.name.charAt(0).toUpperCase() : "?";

    return (
        <div className="min-h-screen bg-[#020617] p-6 md:p-10 transition-colors duration-500">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 flex justify-between items-end">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <User className="text-blue-600" size={32} />
                            <h1 className="text-3xl font-black text-white uppercase tracking-tight">Personal Profile</h1>
                        </div>
                        <p className="text-slate-400 font-bold italic">Manage your digital identity and professional presence.</p>
                    </div>
                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="bg-white/5 text-white p-4 rounded-2xl border border-white/5 flex items-center gap-2 font-black uppercase tracking-widest text-[10px] hover:border-blue-600 transition-all active:scale-95 group"
                        >
                            <Edit3 size={16} className="text-blue-600" />
                            Edit Profile
                        </button>
                    )}
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Left Column: Avatar and Quick Stats */}
                    <div className="lg:col-span-4 space-y-8">
                        <div className="glass rounded-[2.5rem] p-10 border border-white/5 text-center relative overflow-hidden group">
                            <div className="bg-blue-600/10 absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                            <div className="relative z-10 mx-auto w-32 h-32 rounded-full border-8 border-[#020617] overflow-hidden bg-white/5 flex items-center justify-center text-4xl font-black text-blue-400 shadow-2xl transition-transform group-hover:scale-105 duration-500">
                                {profile.avatar ? (
                                    <img
                                        src={formData.avatar ? `http://localhost:5000${formData.avatar}` : `http://localhost:5000${profile.avatar}`}
                                        className="w-full h-full object-cover"
                                        alt="Avatar"
                                    />
                                ) : (
                                    <span>{initials}</span>
                                )}

                                {isEditing && (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                        <label htmlFor="avatar-upload" className="cursor-pointer p-4">
                                            {uploading ? <Loader2 className="animate-spin text-white" /> : <Camera className="text-white" />}
                                        </label>
                                        <input
                                            id="avatar-upload"
                                            type="file"
                                            hidden
                                            onChange={uploadAvatar}
                                            accept="image/*"
                                        />
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 relative z-10">
                                <h2 className="text-2xl font-black text-white uppercase tracking-tight">{profile.name}</h2>
                                <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mt-1 flex items-center justify-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${profile.role === 'alumni' ? 'bg-purple-500' : 'bg-green-500'}`}></span>
                                    {profile.role}
                                </p>
                            </div>

                            <div className="mt-10 space-y-4 text-left relative z-10 border-t dark:border-gray-800 pt-8">
                                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                    <Mail size={16} className="text-blue-600" />
                                    <span className="text-xs font-bold truncate">{profile.email}</span>
                                </div>
                                {profile.role === "alumni" && profile.company && (
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                        <Briefcase size={16} className="text-indigo-600" />
                                        <span className="text-xs font-bold">{profile.company}</span>
                                    </div>
                                )}
                                {profile.department && (
                                    <div className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                                        <BookOpen size={16} className="text-green-600" />
                                        <span className="text-xs font-bold">{profile.department}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Detailed Info / Edit Form */}
                    <div className="lg:col-span-8">
                        <div className="bg-white dark:bg-[#0f172a] rounded-[3rem] p-10 shadow-2xl border border-transparent dark:border-gray-800 h-full">
                            {!isEditing ? (
                                <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-700">
                                    <section>
                                        <h3 className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                                            <Edit3 size={14} />
                                            PROFESSIONAL BIO
                                        </h3>
                                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed font-medium italic text-lg">
                                            {profile.bio ? `"${profile.bio}"` : "No bio added yet. Share your story with the community!"}
                                        </p>
                                    </section>

                                    <section>
                                        <h3 className="text-sm font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                                            <Cpu size={14} />
                                            CORE COMPETENCIES
                                        </h3>
                                        <div className="flex flex-wrap gap-3">
                                            {profile.skills && profile.skills.length > 0 ? (
                                                profile.skills.map((skill, i) => (
                                                    <span key={i} className="px-5 py-2.5 bg-gray-50 dark:bg-gray-800/80 text-gray-700 dark:text-gray-200 text-[10px] font-black uppercase tracking-widest rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:border-blue-600 transition-colors">
                                                        {skill}
                                                    </span>
                                                ))
                                            ) : (
                                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest italic">Skills await discovery...</p>
                                            )}
                                        </div>
                                    </section>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t dark:border-gray-800">
                                        {profile.role === "alumni" && (
                                            <div className="space-y-2">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">CURRENT ORGANIZATION</p>
                                                <div className="p-5 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/20 flex items-center gap-3">
                                                    <Briefcase className="text-blue-600" size={20} />
                                                    <p className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{profile.company || "Stealth Mode"}</p>
                                                </div>
                                            </div>
                                        )}

                                        <div className="space-y-2">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">ACADEMIC DEPARTMENT</p>
                                            <div className="p-5 bg-green-50/50 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/20 flex items-center gap-3">
                                                <GraduationCap className="text-green-600" size={20} />
                                                <p className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{profile.department || "Core Division"}</p>
                                            </div>
                                        </div>

                                        {profile.graduationYear && (
                                            <div className="space-y-2">
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1">GRADUATION CLASS</p>
                                                <div className="p-5 bg-purple-50/50 dark:bg-purple-900/10 rounded-2xl border border-purple-100 dark:border-purple-900/20 flex items-center gap-3">
                                                    <Calendar className="text-purple-600" size={20} />
                                                    <p className="font-black text-gray-900 dark:text-white uppercase tracking-tight">{profile.graduationYear}</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSave} className="space-y-8 animate-in slide-in-from-bottom-10 duration-700">
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-2xl text-blue-600">
                                            <PenTool size={24} />
                                        </div>
                                        <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Modify Profile</h3>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="group">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">Professional Summary</label>
                                            <textarea
                                                className="w-full p-6 rounded-3xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all h-32 font-medium leading-relaxed shadow-inner"
                                                placeholder="Tell us about your journey, achievements, and aspirations..."
                                                value={formData.bio}
                                                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                            ></textarea>
                                        </div>

                                        <div className="group">
                                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">Skill Set (CSV)</label>
                                            <input
                                                type="text"
                                                className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner"
                                                placeholder="React, Node.js, Python, UI Design..."
                                                value={formData.skills}
                                                onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {profile.role === "alumni" && (
                                                <div className="group">
                                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">Organization</label>
                                                    <input
                                                        type="text"
                                                        className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner"
                                                        value={formData.company}
                                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                                    />
                                                </div>
                                            )}

                                            <div className="group">
                                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">Department</label>
                                                <input
                                                    type="text"
                                                    className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner"
                                                    value={formData.department}
                                                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                                                />
                                            </div>

                                            <div className="group">
                                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-2 group-focus-within:text-blue-600 transition-colors">Batch Year</label>
                                                <input
                                                    type="text"
                                                    className="w-full p-5 rounded-2xl bg-gray-50 dark:bg-gray-800 border-none outline-none focus:ring-4 focus:ring-blue-600/10 text-gray-900 dark:text-white transition-all font-bold shadow-inner"
                                                    value={formData.graduationYear}
                                                    onChange={(e) => setFormData({ ...formData, graduationYear: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4 pt-10">
                                        <button
                                            type="submit"
                                            className="flex-1 bg-blue-600 text-white font-black py-5 rounded-2xl shadow-2xl hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-[0.2em] text-[10px]"
                                        >
                                            COMMIT CHANGES <Save size={16} className="inline ml-2" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="px-10 bg-gray-100 dark:bg-gray-800 text-gray-400 font-bold rounded-2xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all uppercase tracking-widest text-[10px] flex items-center gap-2"
                                        >
                                            <X size={16} />
                                            CANCEL
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

                <footer className="mt-20 text-center pb-12">
                    <p className="text-gray-300 dark:text-gray-700 text-[10px] font-black uppercase tracking-[0.4em]">Integrated Bio-Metric Profile &copy; 2026</p>
                </footer>
            </div>
        </div>
    );
}