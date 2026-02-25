import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Shield,
    BarChart3,
    Settings,
    LogOut,
    ChevronRight,
    ShieldAlert
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LogoutModal from './LogoutModal';

const Sidebar = () => {
    const { logout, user } = useAuth();
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    const isAdmin = user?.role === "admin";
    const isAlumni = user?.role === "alumni";
    const isStudent = user?.role === "student";

    const menuItems = [
        // Common items
        ...(isStudent ? [{ icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' }] : []),
        ...(isAlumni ? [{ icon: <LayoutDashboard size={20} />, label: 'Alumni Dashboard', path: '/alumni' }] : []),

        { icon: <LayoutDashboard size={20} />, label: 'Profile', path: '/profile' },

        // Admin Specific
        ...(isAdmin ? [
            { icon: <ShieldAlert size={20} />, label: 'Approvals', path: '/admin/approvals' },
            { icon: <Users size={20} />, label: 'Users', path: '/admin/users' },
            { icon: <Shield size={20} />, label: 'Roles', path: '/admin/roles' },
            { icon: <BarChart3 size={20} />, label: 'Reports', path: '/admin/reports' },
            { icon: <Settings size={20} />, label: 'Settings', path: '/admin/settings' },
        ] : []),
    ];

    return (
        <>
            <aside className="w-64 glass border-r border-white/5 h-screen sticky top-0 z-40 hidden md:flex flex-col shrink-0">
                <div className="p-6">
                    <Link to="/" className="flex items-center gap-2.5 group mb-10">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black tracking-tighter text-sm">
                            AS
                        </div>
                        <span className="font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">AlumniSphere</span>
                    </Link>

                    <nav className="space-y-1">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/portal'}
                                className={({ isActive }) =>
                                    `flex items-center justify-between group px-4 py-3 rounded-xl transition-all ${isActive
                                        ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`
                                }
                            >
                                <div className="flex items-center gap-3">
                                    {item.icon}
                                    <span className="font-semibold text-sm">{item.label}</span>
                                </div>
                                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    <button
                        onClick={() => setIsLogoutModalOpen(true)}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all font-semibold text-sm"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                    <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                            {user?.name?.[0] || 'U'}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-xs font-bold truncate">{user?.name}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase truncate">{user?.role}</p>
                        </div>
                    </div>
                </div>
            </aside>

            <LogoutModal
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={logout}
            />
        </>
    );
};

export default Sidebar;
