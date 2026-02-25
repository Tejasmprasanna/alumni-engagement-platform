import React from 'react';

const PlaceholderPage = ({ title }) => (
    <div className="animate-in fade-in duration-700">
        <h1 className="text-3xl font-black mb-6 tracking-tight">{title}</h1>
        <div className="glass p-12 rounded-3xl border border-white/5 text-center">
            <div className="w-16 h-16 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-500 mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /></svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Module Under Development</h3>
            <p className="text-slate-500 font-medium">The {title} module is currently being optimized for the new SaaS infrastructure.</p>
        </div>
    </div>
);

export const UsersList = () => <PlaceholderPage title="User Management" />;
export const Roles = () => <PlaceholderPage title="Role Configuration" />;
export const Reports = () => <PlaceholderPage title="System Reports" />;
export const Settings = () => <PlaceholderPage title="Platform Settings" />;
