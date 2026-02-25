import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import Loader from "../components/Loader";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "student",
        graduationYear: "",
        department: "",
        company: "",
        designation: ""
    });
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const res = await registerUser(form);
            if (res.status === 201) {
                const { user } = res.data;
                if (user.isApproved) {
                    toast.success("Registered successfully! Redirecting...");
                    setTimeout(() => navigate("/login"), 1500);
                } else {
                    toast.success("Registration received! Pending admin approval.");
                    setTimeout(() => navigate("/login"), 2500);
                }
            }
        } catch (err) {
            toast.error("Registration failed");
            console.log(err);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 py-20">
            <div className="w-full max-w-[450px] glass p-10 rounded-[2.5rem] border border-white/5 shadow-2xl animate-in zoom-in duration-500">
                <h2 className="text-3xl font-black mb-2 text-center">Join AlumniSphere</h2>
                <p className="text-slate-400 text-center mb-8 font-medium">Create your account to start networking</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Full Name</label>
                        <input
                            name="name"
                            placeholder="John Doe"
                            className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="john@example.com"
                                className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">I am a...</label>
                        <select
                            name="role"
                            className="w-full p-4 border border-white/5 rounded-xl bg-white/5 text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all font-bold cursor-pointer"
                            onChange={handleChange}
                            value={form.role}
                        >
                            <option value="student">Student</option>
                            <option value="alumni">Alumni</option>
                        </select>
                    </div>

                    {form.role === "alumni" && (
                        <div className="space-y-5 animate-in fade-in slide-in-from-top-2 duration-300">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Graduation Year</label>
                                    <input
                                        name="graduationYear"
                                        placeholder="2022"
                                        className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        onChange={handleChange}
                                        required={form.role === "alumni"}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Department</label>
                                    <input
                                        name="department"
                                        placeholder="Computer Science"
                                        className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        onChange={handleChange}
                                        required={form.role === "alumni"}
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Company</label>
                                    <input
                                        name="company"
                                        placeholder="Google"
                                        className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        onChange={handleChange}
                                        required={form.role === "alumni"}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Designation</label>
                                    <input
                                        name="designation"
                                        placeholder="Software Engineer"
                                        className="w-full p-4 border rounded-xl bg-gray-50 dark:bg-gray-800 text-black dark:text-white border-gray-200 dark:border-gray-700 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        onChange={handleChange}
                                        required={form.role === "alumni"}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    <button
                        disabled={submitting}
                        className={`w-full py-4 rounded-xl font-black text-lg shadow-xl transition-all mt-4 uppercase tracking-widest ${submitting ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700 shadow-blue-500/20"} text-white`}
                    >
                        {submitting ? "⏳ Setting things up..." : "Create Account"}
                    </button>
                </form>
                <p className="mt-8 text-center text-sm text-slate-500 font-medium">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 font-bold hover:underline ml-1">
                        Sign In
                    </a>
                </p>
            </div>
        </div>
    );
}
