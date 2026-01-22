import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Plus, Edit2, Trash2, Search, Building2,
    User, CheckCircle, XCircle, Calendar,
    ArrowRight, Users, Eye
} from 'lucide-react';

const StatusBadge = ({ status }) => {
    const styles = {
        Active: "bg-emerald-50 text-emerald-600 border-emerald-100",
        Inactive: "bg-rose-50 text-rose-600 border-rose-100"
    };
    return (
        <span className={`flex items-center w-fit px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status] || styles.Inactive}`}>
            {status || 'Unknown'}
        </span>
    );
};

const DepartmentPage = () => {
    const [departments, setDepartments] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const dummyDepartments = [
        { id: 1, deptId: "DEPT-01", name: "Engineering", head: "Alex Thompson", employees: 12, status: "Active", created: "2023-01-10" },
        { id: 2, deptId: "DEPT-02", name: "Marketing", head: "Emily Watson", employees: 8, status: "Active", created: "2023-02-15" },
        { id: 3, deptId: "DEPT-03", name: "Design", head: "Michael Rodriguez", employees: 5, status: "Active", created: "2023-03-01" },
        { id: 4, deptId: "DEPT-04", name: "People Operations", head: "Sarah Chen", employees: 4, status: "Active", created: "2023-01-20" },
        { id: 5, deptId: "DEPT-05", name: "Sales", head: "Lucas Martinez", employees: 15, status: "Active", created: "2023-04-12" },
        { id: 6, deptId: "DEPT-06", name: "Customer Success", head: "Robert Wilson", employees: 10, status: "Inactive", created: "2023-05-18" },
    ];

    useEffect(() => {
        loadDepts();
    }, []);

    const loadDepts = async () => {
        try {
            const data = await window.api.getDepts();
            if (data && data.length > 0) {
                setDepartments(data);
            } else {
                setDepartments(dummyDepartments);
            }
        } catch (error) {
            console.error('Failed to load departments:', error);
            setDepartments(dummyDepartments);
        } finally {
            setLoading(false);
        }
    };

    const filteredDepts = departments.filter(dept =>
        dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dept.head.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dept.deptId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to delete this department? This will NOT delete associated employees.')) {
            try {
                await window.api.deleteDept(id);
                setDepartments(prev => prev.filter(d => d.id !== id));
            } catch (error) {
                console.error('Failed to delete department:', error);
            }
        }
    };

    return (
        <div className="animate-fade-in p-8 space-y-8 min-h-screen">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        Department Directory
                    </h1>
                    <p className="text-slate-500 font-medium mt-1">Organize and manage organizational departments.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search departments..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 w-full md:w-72 transition-all shadow-sm"
                        />
                    </div>
                    <button
                        onClick={() => navigate('/departments/add')}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
                    >
                        <Plus size={18} />
                        Add Dept
                    </button>
                </div>
            </div>

            <div className="bg-white overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">Department Info</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">Dept Head</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">Employees</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">Status</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em]">Created</th>
                                <th className="px-6 py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.15em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-20 text-center">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <div className="w-10 h-10 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                                            <span className="text-slate-500 font-bold italic">Loading Departments...</span>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredDepts.map((dept) => (
                                    <tr key={dept.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                                                    <Building2 size={24} />
                                                </div>
                                                <div>
                                                    <div className="font-bold text-slate-900 group-hover:text-indigo-600">
                                                        {dept.name}
                                                    </div>
                                                    <div className="text-[10px] text-indigo-600 font-black font-mono mt-1">
                                                        {dept.deptId}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2 text-slate-700 font-bold text-xs uppercase italic">
                                                <User size={12} className="text-slate-400" />
                                                {dept.head}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-2">
                                                <div className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-black text-slate-600 flex items-center gap-2">
                                                    <Users size={12} />
                                                    {dept.employees}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <StatusBadge status={dept.status} />
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="text-xs text-slate-500 font-bold flex items-center gap-2">
                                                <Calendar size={12} className="text-slate-400" />
                                                {dept.created}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => navigate(`/?dept=${dept.name}`)}
                                                    className="px-4 py-2 bg-slate-900 hover:bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all shadow-md active:scale-95"
                                                    title="View Members"
                                                >
                                                    <ArrowRight size={14} />
                                                    View Members
                                                </button>
                                                <button
                                                    onClick={() => navigate(`/departments/edit/${dept.id}`, { state: { item: dept } })}
                                                    className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(dept.id)}
                                                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DepartmentPage;
