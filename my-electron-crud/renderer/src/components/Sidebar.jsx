import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, Building2, Settings, UserCircle } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Employees', path: '/', icon: Users },
        { name: 'Departments', path: '/departments', icon: Building2 },
    ];

    return (
        <div className="sidebar">
            <div className="flex items-center gap-3 px-4 mb-10">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                    <UserCircle size={24} />
                </div>
                <div>
                    <h2 className="text-lg font-black text-slate-900 leading-tight tracking-tight">HRMS Pro</h2>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Enterprise Edition</p>
                </div>
            </div>

            <nav className="flex-1">
                <p className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Main Menu</p>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        {item.name}
                    </NavLink>
                ))}
            </nav>

            <div className="pt-6 border-t border-slate-100">
                <div className="mt-6 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 border border-indigo-200 font-bold text-xs">
                            AG
                        </div>
                        <div>
                            <p className="text-xs font-black text-slate-900">Abhijeet G.</p>
                            <p className="text-[10px] font-bold text-slate-500 uppercase">Super Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
