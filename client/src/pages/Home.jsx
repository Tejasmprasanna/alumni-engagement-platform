import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import CanvasParticles from "../components/CanvasParticles";

export default function Home() {
    return (
        <div className="relative min-h-screen flex flex-col pt-[72px]">
            <CanvasParticles />

            {/* HERO */}
            <section className="relative flex-1 flex flex-col justify-center py-20 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-white/5 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-10"
                    >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        Next-Gen Alumni Ecosystem
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight mb-8 leading-[0.9] text-white"
                    >
                        Connect. Mentor. <br />
                        <span className="text-blue-600">Succeed Together.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
                    >
                        The professional institutional platform for elite networking.
                        Bridge the gap between ambitious students and industry-leading alumni.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Link
                            to="/register"
                            className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center gap-2 transition-all shadow-xl shadow-blue-600/20 group"
                        >
                            Join the Network
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="bg-white/5 hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest border border-white/10 transition-all"
                        >
                            Sign In
                        </Link>
                    </motion.div>

                    {/* Features List Mini */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 text-left max-w-4xl mx-auto border-t border-white/5 pt-10"
                    >
                        <FeatureMini title="Verified Profiles" />
                        <FeatureMini title="Job Referrals" />
                        <FeatureMini title="Direct Mentorship" />
                        <FeatureMini title="Global Network" />
                    </motion.div>
                </div>

                {/* Subtle Radial Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-600/[0.03] blur-[140px] rounded-full pointer-events-none -z-10" />
            </section>

            {/* QUICK FEATURES GRID */}
            <section className="py-32 px-6 border-t border-white/5 bg-slate-900/10">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            title="Industry Mentors"
                            description="Direct access to alumni working at FAANG, Fortune 500, and top global startups."
                        />
                        <FeatureCard
                            title="Internal Referrals"
                            description="Skip the resume pile with verified internal referrals from trusted institutional members."
                        />
                        <FeatureCard
                            title="Resource Hub"
                            description="Exclusive access to guidance articles, interview experiences, and career roadmaps."
                        />
                    </div>
                </div>
            </section>

            <footer className="py-12 px-6 border-t border-white/5 text-center">
                <p className="text-slate-500 font-bold text-[10px] uppercase tracking-[0.3em]">
                    © 2026 ALUMNISPHERE — INSTITUTIONAL EXCELLENCE
                </p>
            </footer>
        </div>
    );
}

function FeatureMini({ title }) {
    return (
        <div className="flex items-center gap-2 text-slate-300 font-bold text-xs">
            <CheckCircle2 size={14} className="text-blue-500" />
            {title}
        </div>
    );
}

function FeatureCard({ title, description }) {
    return (
        <div className="p-10 rounded-3xl glass hover:border-blue-500/30 transition-all text-left group">
            <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 border border-blue-500/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <CheckCircle2 size={24} />
            </div>
            <h3 className="text-2xl font-black mb-4 tracking-tight">{title}</h3>
            <p className="text-slate-400 font-medium leading-relaxed">{description}</p>
        </div>
    );
}
