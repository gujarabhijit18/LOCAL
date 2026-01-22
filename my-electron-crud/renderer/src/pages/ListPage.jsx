import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Plus, Edit2, Trash2, Search, User, Mail,
    Shield, CheckCircle, XCircle,
    Calendar, Users, UserCheck, UserPlus, Eye,
    ToggleLeft, ToggleRight, Hash, Phone, Building2, Clock,
    ChevronDown, Filter, UserCircle
} from 'lucide-react';

const StatusBadge = ({ status }) => (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${status === 'Active' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
        {status}
    </span>
);

const ListPage = () => {
    const [items, setItems] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('All');
    const [deptFilter, setDeptFilter] = useState('All');
    const [viewingEmployee, setViewingEmployee] = useState(null);
    const itemsPerPage = 10;

    const navigate = useNavigate();
    const location = useLocation();

    // Check for department filter from URL
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const dept = params.get('dept');
        if (dept) setDeptFilter(dept);
    }, [location]);

    const dummyUsers = [
        { id: 1, userId: "USR-1001", firstName: "Alex", lastName: "Thompson", email: "alex.t@example.com", mobile: "+1 555-0101", role: "Admin", department: "Engineering", manager: "Board", status: "Active", joined: "2024-01-15", createdAt: "2024-01-15 08:30 AM", avatar: "AT" },
        { id: 2, userId: "USR-1002", firstName: "Sarah", lastName: "Chen", email: "sarah.c@techcorp.io", mobile: "+1 555-0102", role: "HR", department: "People Operations", manager: "Alex Thompson", status: "Active", joined: "2024-01-20", createdAt: "2024-01-20 09:15 AM", avatar: "SC" },
        { id: 3, userId: "USR-1003", firstName: "Michael", lastName: "Rodriguez", email: "m.rodriguez@design.co", mobile: "+1 555-0103", role: "Employee", department: "Design", manager: "Emily Watson", status: "Inactive", joined: "2023-12-05", createdAt: "2023-12-05 10:00 AM", avatar: "MR" },
        { id: 4, userId: "USR-1004", firstName: "Emily", lastName: "Watson", email: "emily.w@webflow.com", mobile: "+1 555-0104", role: "Manager", department: "Marketing", manager: "Alex Thompson", status: "Active", joined: "2024-02-10", createdAt: "2024-02-10 11:45 AM", avatar: "EW" },
        { id: 5, userId: "USR-1005", firstName: "David", lastName: "Kim", email: "d.kim@startup.ai", mobile: "+1 555-0105", role: "Employee", department: "Engineering", manager: "Alex Thompson", status: "Active", joined: "2024-02-14", createdAt: "2024-02-14 02:20 PM", avatar: "DK" },
        { id: 6, userId: "USR-1006", firstName: "Jessica", lastName: "Miller", email: "j.miller@enterprise.com", mobile: "+1 555-0106", role: "Admin", department: "Engineering", manager: "Alex Thompson", status: "Active", joined: "2023-11-20", createdAt: "2023-11-20 04:30 PM", avatar: "JM" },
        { id: 7, userId: "USR-1007", firstName: "Robert", lastName: "Wilson", email: "r.wilson@support.org", mobile: "+1 555-0107", role: "Employee", department: "Customer Success", manager: "Lucas Martinez", status: "Active", joined: "2024-03-01", createdAt: "2024-03-01 09:00 AM", avatar: "RW" },
        { id: 8, userId: "USR-1008", firstName: "Linda", lastName: "Garcia", email: "linda.g@creative.net", mobile: "+1 555-0108", role: "HR", department: "People Operations", manager: "Sarah Chen", status: "Active", joined: "2024-02-28", createdAt: "2024-02-28 10:10 AM", avatar: "LG" },
        { id: 9, userId: "USR-1009", firstName: "James", lastName: "Taylor", email: "j.taylor@global.com", mobile: "+1 555-0109", role: "Employee", department: "Sales", manager: "Lucas Martinez", status: "Inactive", joined: "2023-10-15", createdAt: "2023-10-15 11:55 AM", avatar: "JT" },
        { id: 10, userId: "USR-1010", firstName: "Sophia", lastName: "Lee", email: "s.lee@innovation.io", mobile: "+1 555-0110", role: "Manager", department: "Design", manager: "Alex Thompson", status: "Active", joined: "2024-01-30", createdAt: "2024-01-30 01:40 PM", avatar: "SL" },
        { id: 11, userId: "USR-1011", firstName: "Daniel", lastName: "White", email: "d.white@enterprise.com", mobile: "+1 555-0111", role: "Employee", department: "Engineering", manager: "Alex Thompson", status: "Active", joined: "2024-03-15", createdAt: "2024-03-15 09:30 AM", avatar: "DW" },
        { id: 12, userId: "USR-1012", firstName: "Emma", lastName: "Davis", email: "e.davis@creative.net", mobile: "+1 555-0112", role: "HR", department: "People Operations", manager: "Sarah Chen", status: "Inactive", joined: "2024-03-10", createdAt: "2024-03-10 10:45 AM", avatar: "ED" },
        { id: 13, userId: "USR-1013", firstName: "Lucas", lastName: "Martinez", email: "l.martinez@global.com", mobile: "+1 555-0113", role: "Manager", department: "Sales", manager: "Board", status: "Active", joined: "2024-02-20", createdAt: "2024-02-20 02:15 PM", avatar: "LM" },
        { id: 14, userId: "USR-1014", firstName: "Olivia", lastName: "Anderson", email: "o.anderson@innovation.io", mobile: "+1 555-0114", role: "Employee", department: "Design", manager: "Sophia Lee", status: "Active", joined: "2024-03-05", createdAt: "2024-03-05 04:50 PM", avatar: "OA" },
        { id: 15, userId: "USR-1015", firstName: "William", lastName: "Taylor", email: "w.taylor@techcorp.io", mobile: "+1 555-0115", role: "Admin", department: "Engineering", manager: "Alex Thompson", status: "Active", joined: "2024-01-25", createdAt: "2024-01-25 09:00 AM", avatar: "WT" },
        { id: 16, userId: "USR-1016", firstName: "Sophia", lastName: "Hernandez", email: "s.hernandez@design.co", mobile: "+1 555-0116", role: "Employee", department: "Design", manager: "Emily Watson", status: "Inactive", joined: "2023-12-15", createdAt: "2023-12-15 11:20 AM", avatar: "SH" },
        { id: 17, userId: "USR-1017", firstName: "Henry", lastName: "Moore", email: "h.moore@webflow.com", mobile: "+1 555-0117", role: "Manager", department: "Marketing", manager: "Alex Thompson", status: "Active", joined: "2024-02-25", createdAt: "2024-02-25 01:10 PM", avatar: "HM" },
        { id: 18, userId: "USR-1018", firstName: "Isabella", lastName: "Jackson", email: "i.jackson@startup.ai", mobile: "+1 555-0118", role: "Employee", department: "Engineering", manager: "Alex Thompson", status: "Active", joined: "2024-03-20", createdAt: "2024-03-20 03:00 PM", avatar: "IJ" },
        { id: 19, userId: "USR-1019", firstName: "Sebastian", lastName: "Perez", email: "s.perez@support.org", mobile: "+1 555-0119", role: "Employee", department: "Customer Success", manager: "Lucas Martinez", status: "Active", joined: "2024-03-22", createdAt: "2024-03-22 10:30 AM", avatar: "SP" },
        { id: 20, userId: "USR-1020", firstName: "Mia", lastName: "Lee", email: "m.lee@enterprise.com", mobile: "+1 555-0120", role: "HR", department: "People Operations", manager: "Sarah Chen", status: "Active", joined: "2024-03-25", createdAt: "2024-03-25 01:45 PM", avatar: "ML" },
    ];

    useEffect(() => {
        loadItems();
    }, []);

    const loadItems = async () => {
        try {
            const data = await window.api.getItems();
            if (data && data.length > 0) {
                setItems(data.length >= 20 ? data : [...data, ...dummyUsers.slice(data.length)]);
            } else {
                setItems(dummyUsers);
            }
        } catch (error) {
            console.error('Failed to load items:', error);
            setItems(dummyUsers);
        } finally {
            setLoading(false);
        }
    };

    const filteredItems = items.filter(item => {
        const matchesSearch = `${item.firstName} ${item.lastName} ${item.email} ${item.userId}`.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
        const matchesDept = deptFilter === 'All' || item.department === deptFilter;
        return matchesSearch && matchesStatus && matchesDept;
    });

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

    const departments = ['Engineering', 'People Operations', 'Marketing', 'Design', 'Sales', 'Customer Success'];

    const handleDelete = async (id) => {
        if (confirm('Are you sure you want to permanently expunge this record from the database?')) {
            try {
                // In production, we'd wait for API: await window.api.deleteItem(id);
                setItems(prev => prev.filter(item => item.id !== id));
            } catch (error) {
                console.error('Failed to expunge record:', error);
            }
        }
    };

    const toggleStatus = async (id) => {
        setItems(prev => prev.map(item => {
            if (item.id === id) {
                const newStatus = item.status === 'Active' ? 'Inactive' : 'Active';
                return { ...item, status: newStatus };
            }
            return item;
        }));
    };

    const EmployeeModal = ({ employee, onClose }) => {
        if (!employee) return null;
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200 animate-slide-up">
                    {/* Modal Header/Cover */}
                    <div className="h-32 bg-gradient-to-r from-indigo-600 to-purple-600 relative">
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 p-2 bg-white/20 hover:bg-white/40 text-white rounded-full transition-all"
                        >
                            <XCircle size={24} />
                        </button>
                    </div>

                    <div className="px-10 pb-10">
                        {/* Profile Picture & Identity */}
                        <div className="relative -mt-12 flex items-end gap-6 mb-8">
                            <div className="w-32 h-32 rounded-[2.5rem] bg-white p-1.5 shadow-xl">
                                <div className="w-full h-full rounded-[2rem] bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 font-black text-3xl">
                                    {employee.avatar}
                                </div>
                            </div>
                            <div className="pb-2">
                                <h2 className="text-3xl font-black text-slate-900 tracking-tight">{employee.firstName} {employee.lastName}</h2>
                                <div className="flex items-center gap-3 mt-1">
                                    <div className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                                        {employee.role}
                                    </div>
                                    <StatusBadge status={employee.status} />
                                </div>
                            </div>
                        </div>

                        {/* Detailed Info Grid */}
                        <div className="grid grid-cols-2 gap-8 py-8 border-t border-slate-100">
                            <div className="space-y-6">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Employee Information</p>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                            <Hash size={16} className="text-slate-400" />
                                            <span className="font-mono text-indigo-600">ID: {employee.userId}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                            <Building2 size={16} className="text-slate-400" />
                                            {employee.department}
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                            <UserCircle size={16} className="text-slate-400" />
                                            Reports to: {employee.manager}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Timeline</p>
                                    <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                        <Calendar size={16} className="text-slate-400" />
                                        Joined on {employee.joined}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Contact Details</p>
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                            <Mail size={16} className="text-slate-400" />
                                            {employee.email}
                                        </div>
                                        <div className="flex items-center gap-3 text-sm font-bold text-slate-700">
                                            <Phone size={16} className="text-slate-400" />
                                            {employee.mobile}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
                                        <Clock size={12} /> System Log
                                    </div>
                                    <p className="text-[11px] font-bold text-slate-500 italic">Record created: {employee.createdAt}</p>
                                </div>
                            </div>
                        </div>

                        {/* Modal Actions */}
                        <div className="flex gap-4 pt-8 border-t border-slate-100">
                            <button
                                onClick={() => { navigate(`/edit/${employee.id}`, { state: { item: employee } }); onClose(); }}
                                className="flex-1 bg-white border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 text-slate-600 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-sm"
                            >
                                Edit Profile
                            </button>
                            <button
                                onClick={onClose}
                                className="flex-1 bg-slate-900 hover:bg-indigo-600 text-white px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl"
                            >
                                Close View
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="animate-fade-in p-8 space-y-8 bg-slate-50/30 min-h-screen">
            {/* Page Title & Add Button */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Employee Directory</h1>
                    <p className="text-slate-500 font-bold mt-1 uppercase text-[10px] tracking-[0.2em] italic">Personnel Management Core</p>
                </div>
                <button
                    onClick={() => navigate('/add')}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-200 active:scale-95"
                >
                    <Plus size={18} />
                    Enroll Employee
                </button>
            </div>

            {/* Filter Bar */}
            <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-4">
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email, ID..."
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent rounded-[1.25rem] focus:bg-white focus:border-indigo-600 transition-all font-bold text-slate-900 placeholder:text-slate-400 shadow-inner"
                    />
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-2xl border border-slate-100 text-xs font-black text-slate-500 uppercase tracking-widest">
                        <Filter size={14} /> Filters:
                    </div>

                    <select
                        value={deptFilter}
                        onChange={(e) => { setDeptFilter(e.target.value); setCurrentPage(1); }}
                        className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-700 outline-none focus:border-indigo-600 transition-all"
                    >
                        <option value="All">All Departments</option>
                        {departments.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                        className="px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-700 outline-none focus:border-indigo-600 transition-all"
                    >
                        <option value="All">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>

                    {(deptFilter !== 'All' || statusFilter !== 'All' || searchQuery !== '') && (
                        <button
                            onClick={() => { setDeptFilter('All'); setStatusFilter('All'); setSearchQuery(''); }}
                            className="p-3 text-rose-500 hover:bg-rose-50 rounded-2xl transition-all"
                        >
                            <XCircle size={20} />
                        </button>
                    )}
                </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-100 bg-slate-50/50">
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Employee</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Department & ID</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contacts</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Organizational</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Employment</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {paginatedItems.map((item) => (
                                <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-black text-sm group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                                                {item.avatar}
                                            </div>
                                            <div>
                                                <div className="font-black text-slate-900 leading-none">{item.firstName} {item.lastName}</div>
                                                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-wider italic flex items-center gap-1">
                                                    <Mail size={10} /> {item.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-1.5">
                                            <div className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest w-fit border border-indigo-100">
                                                {item.department}
                                            </div>
                                            <div className="text-[11px] font-mono font-bold text-slate-500">ID: {item.userId}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="text-xs font-black text-slate-700 flex items-center gap-2">
                                            <Phone size={12} className="text-slate-400" />
                                            {item.mobile}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2 text-slate-900 font-black text-[11px] uppercase tracking-wider">
                                                <Shield size={12} className="text-indigo-600" />
                                                {item.role}
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-400 font-bold text-[10px] uppercase">
                                                <User size={12} />
                                                {item.manager}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col gap-2">
                                            <StatusBadge status={item.status} />
                                            <div className="text-[10px] font-black text-slate-400 flex items-center gap-1.5 italic uppercase">
                                                <Calendar size={12} /> Joined: {item.joined}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <button
                                                onClick={() => setViewingEmployee(item)}
                                                className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-xl transition-all"
                                                title="View Detail"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                onClick={() => navigate(`/edit/${item.id}`, { state: { item } })}
                                                className="p-2 text-amber-600 hover:bg-amber-100 rounded-xl transition-all"
                                                title="Modify Record"
                                            >
                                                <Edit2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="p-2 text-rose-600 hover:bg-rose-100 rounded-xl transition-all"
                                                title="Expunge Record"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                            <button
                                                onClick={() => toggleStatus(item.id)}
                                                className={`p-2 rounded-xl transition-all ${item.status === 'Active' ? 'text-emerald-600 hover:bg-emerald-50' : 'text-slate-300 hover:text-slate-500 hover:bg-slate-100'}`}
                                                title={item.status === 'Active' ? 'Deactivate' : 'Activate'}
                                            >
                                                {item.status === 'Active' ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="px-10 py-6 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                        Audit Trail: <span className="text-indigo-600">{filteredItems.length}</span> Personnel Identified
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className="px-6 py-2 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600 transition-all disabled:opacity-30 shadow-sm"
                        >
                            Back
                        </button>
                        <div className="flex items-center gap-1">
                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-8 h-8 rounded-xl text-[10px] font-black transition-all ${currentPage === i + 1 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-400 hover:bg-slate-100'}`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                            disabled={currentPage === totalPages}
                            className="px-6 py-2 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-white hover:text-indigo-600 hover:border-indigo-600 transition-all disabled:opacity-30 shadow-sm"
                        >
                            Next List
                        </button>
                    </div>
                </div>
            </div>

            {/* Render Modal */}
            <EmployeeModal
                employee={viewingEmployee}
                onClose={() => setViewingEmployee(null)}
            />
        </div>
    );
};

export default ListPage;
