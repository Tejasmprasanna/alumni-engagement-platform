import React from 'react';

export default function StatCard({ title, value }) {
    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 -mr-12 -mt-12 rounded-full blur-3xl group-hover:bg-blue-600/10 transition-all duration-500" />

            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-2 group-hover:text-blue-400 transition-colors">{title}</p>
            <h1 className="text-4xl font-black text-white group-hover:scale-105 transition-transform origin-left">
                {value ?? <div className="w-12 h-10 bg-white/5 animate-pulse rounded-lg" />}
            </h1>

            <div className="mt-4 flex items-center gap-2">
                <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse" />
                <span className="text-[8px] text-slate-600 font-bold uppercase tracking-wider">Live Feed Active</span>
            </div>
        </div>
    );
}
