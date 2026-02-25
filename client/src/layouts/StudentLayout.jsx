import Navbar from "../components/Navbar";

export default function StudentLayout({ children }) {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-200">
            <Navbar />
            <div className="flex">
                <aside className="w-64 h-[calc(100vh-80px)] border-r border-white/5 p-6 space-y-2 sticky top-20">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 px-3">Student Hub</div>
                    <a href="/student/dashboard" className="block px-4 py-3 rounded-xl bg-white/5 border border-white/5 font-bold hover:bg-slate-500/20 transition-all">Dashboard</a>
                    <a href="/student/opportunities" className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-all">Browse Jobs</a>
                    <a href="/student/mentorship" className="block px-4 py-3 rounded-xl hover:bg-white/5 transition-all">Mentorship</a>
                </aside>
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
