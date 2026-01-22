import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import {
    ArrowLeft, Save, Building2, User,
    CheckCircle, AlertCircle, Plus, FileText, Calendar
} from 'lucide-react';

const InputField = ({ label, name, icon: Icon, type = "text", placeholder, options, formData, setFormData, errors }) => (
    <div className="space-y-2">
        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
            {Icon && <Icon size={14} className="text-slate-400" />}
            {label}
        </label>
        {options ? (
            <div className="relative">
                <select
                    value={formData[name]}
                    onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                    className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all text-slate-900 font-bold appearance-none cursor-pointer hover:bg-slate-100"
                >
                    {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 font-black">↓</div>
            </div>
        ) : (
            <input
                type={type}
                value={formData[name]}
                onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                placeholder={placeholder}
                className={`w-full px-5 py-3.5 bg-slate-50 border ${errors[name] ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'} rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 transition-all text-slate-900 font-bold placeholder:text-slate-300`}
            />
        )}
        {errors[name] && (
            <p className="text-[10px] text-rose-600 font-black flex items-center gap-1 mt-1 italic uppercase tracking-tighter">
                <AlertCircle size={10} /> {errors[name]}
            </p>
        )}
    </div>
);

const DeptFormPage = () => {
    const { id } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        deptId: '',
        name: '',
        head: '',
        employees: 0,
        status: 'Active',
        created: new Date().toISOString().split('T')[0]
    });
    const [allEmployees, setAllEmployees] = useState([]);
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const dummyUsers = [
        { id: 1, firstName: "Alex", lastName: "Thompson", department: "Engineering" },
        { id: 2, firstName: "Sarah", lastName: "Chen", department: "People Operations" },
        { id: 3, firstName: "Michael", lastName: "Rodriguez", department: "Design" },
        { id: 4, firstName: "Emily", lastName: "Watson", department: "Marketing" },
        { id: 5, firstName: "David", lastName: "Kim", department: "Engineering" },
        { id: 6, firstName: "Jessica", lastName: "Miller", department: "Engineering" },
        { id: 7, firstName: "Robert", lastName: "Wilson", department: "Customer Success" },
        { id: 8, firstName: "Linda", lastName: "Garcia", department: "People Operations" },
        { id: 9, firstName: "James", lastName: "Taylor", department: "Sales" },
        { id: 10, firstName: "Sophia", lastName: "Lee", department: "Design" },
        { id: 11, firstName: "Daniel", lastName: "White", department: "Engineering" },
        { id: 12, firstName: "Emma", lastName: "Davis", department: "People Operations" },
        { id: 13, firstName: "Lucas", lastName: "Martinez", department: "Sales" },
        { id: 14, firstName: "Olivia", lastName: "Anderson", department: "Design" },
        { id: 15, firstName: "William", lastName: "Taylor", department: "Engineering" },
        { id: 18, firstName: "Isabella", lastName: "Jackson", department: "Engineering" },
    ];

    useEffect(() => {
        // Fetch employees to populate the Head dropdown
        window.api.getItems().then(items => {
            if (items && items.length > 0) {
                // Merge DB items with dummy data for UI completeness
                setAllEmployees([...items, ...dummyUsers.filter(d => !items.find(i => i.id === d.id))]);
            } else {
                setAllEmployees(dummyUsers);
            }
        });

        if (id && state && state.item) {
            setFormData(state.item);
        } else if (id) {
            window.api.getDepts().then(depts => {
                const dept = depts.find(d => d.id === parseInt(id));
                if (dept) setFormData(dept);
            });
        }
    }, [id, state]);

    // Show ALL employees in the head list, but prioritize those in the current department
    const filteredEmployeesList = React.useMemo(() => {
        const deptName = formData.name ? formData.name.trim().toLowerCase() : '';

        // Sort: Current Dept employees first, then others alphabetically
        const sorted = [...allEmployees].sort((a, b) => {
            const aInDept = a.department && a.department.trim().toLowerCase() === deptName;
            const bInDept = b.department && b.department.trim().toLowerCase() === deptName;

            if (aInDept && !bInDept) return -1;
            if (!aInDept && bInDept) return 1;

            return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
        });

        const names = sorted.map(i => `${i.firstName} ${i.lastName}`);
        return ['Select Head', ...names];
    }, [allEmployees, formData.name]);

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Department name required';
        if (!formData.head.trim() || formData.head === 'Select Head') newErrors.head = 'Select a department head';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setSubmitting(true);
        try {
            if (id) {
                await window.api.updateDept({
                    ...formData,
                    id: parseInt(id)
                });
            } else {
                const newPayload = {
                    ...formData,
                    deptId: `DEPT-${Math.floor(10 + Math.random() * 89)}`,
                    created: new Date().toISOString().split('T')[0]
                };
                await window.api.createDept(newPayload);
            }
            navigate('/departments');
        } catch (error) {
            console.error('Failed to save department:', error);
            alert('Error saving department record.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in p-8 max-w-4xl mx-auto min-h-screen">
            <div className="flex items-center gap-6 mb-12">
                <button
                    onClick={() => navigate('/departments')}
                    className="p-4 bg-white text-slate-400 hover:text-indigo-600 hover:border-indigo-600 rounded-3xl border border-slate-200 transition-all shadow-sm active:scale-90"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        {id ? <FileText className="text-amber-500" /> : <Building2 className="text-indigo-600" />}
                        {id ? 'Modify Department' : 'New Department'}
                    </h1>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1 italic">
                        Organizational Structure Management // {id ? `REF: ${formData.deptId}` : 'NEO_DEPT_INITIALIZATION'}
                    </p>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[3rem] shadow-xl overflow-hidden">
                <div className="p-12">
                    <form onSubmit={handleSubmit} className="space-y-12">
                        <section className="space-y-8">
                            <div className="flex items-center gap-4 text-indigo-600 mb-4">
                                <div className="h-[2px] w-8 bg-indigo-600 rounded-full"></div>
                                <h2 className="text-[11px] font-black uppercase tracking-[0.3em]">Core Information</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="Department Name" name="name" icon={Building2} placeholder="e.g. Engineering" formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Department Head" name="head" icon={User} options={filteredEmployeesList} formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                        </section>

                        <section className="space-y-8">
                            <div className="flex items-center gap-4 text-amber-600 mb-4">
                                <div className="h-[2px] w-8 bg-amber-600 rounded-full"></div>
                                <h2 className="text-[11px] font-black uppercase tracking-[0.3em]">Configuration</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="Current Status" name="status" icon={CheckCircle} options={['Active', 'Inactive']} formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Establishment Date" name="created" icon={Calendar} type="date" formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                        </section>

                        <div className="flex items-center gap-6 pt-12 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={() => navigate('/departments')}
                                className="flex-1 px-8 py-4 bg-slate-50 hover:bg-slate-100 text-slate-500 font-black text-xs uppercase tracking-[0.3em] rounded-2xl transition-all border border-slate-200"
                                disabled={submitting}
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-[2] flex items-center justify-center gap-3 bg-slate-900 hover:bg-indigo-600 text-white px-8 py-5 rounded-3xl font-black text-xs uppercase tracking-[0.3em] transition-all shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-indigo-500/30 active:scale-95 disabled:grayscale"
                                disabled={submitting}
                            >
                                {submitting ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        {id ? 'Save Changes' : 'Form Department'}
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default DeptFormPage;
