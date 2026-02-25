import { motion } from "framer-motion";

export default function Toggle({ label, value, onChange, icon }) {
    return (
        <div className="flex justify-between items-center py-4 px-4 hover:bg-white/5 rounded-2xl transition-all group">
            <div className="flex items-center gap-3">
                {icon && <div className="text-slate-500 group-hover:text-blue-400 transition-colors">{icon}</div>}
                <span className="font-bold text-sm uppercase tracking-tight text-white/80">{label}</span>
            </div>

            <button
                onClick={() => onChange(!value)}
                className={`relative w-12 h-6 rounded-full transition-all duration-300 ${value ? "bg-blue-600 shadow-lg shadow-blue-500/20" : "bg-white/10"
                    }`}
            >
                <motion.div
                    animate={{ x: value ? 24 : 4 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-md"
                />
            </button>
        </div>
    );
}
