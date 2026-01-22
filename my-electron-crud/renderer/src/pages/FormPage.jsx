import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import {
    ArrowLeft, Save, User, Mail, Shield,
    CheckCircle, Phone, Building2, Calendar,
    AlertCircle, UserPlus, FileText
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

const FormPage = () => {
    const { id } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId: '',
        firstName: '',
        lastName: '',
        email: '',
        mobile: '',
        role: 'Employee',
        department: '',
        status: 'Active',
        joined: new Date().toISOString().split('T')[0],
        createdAt: ''
    });
    const [errors, setErrors] = useState({});
    const [submitting, setSubmitting] = useState(false);


    useEffect(() => {
        if (id && state && state.item) {
            setFormData({
                ...state.item,
                firstName: state.item.firstName || state.item.name?.split(' ')[0] || '',
                lastName: state.item.lastName || state.item.name?.split(' ').slice(1).join(' ') || '',
            });
        } else if (id) {
            window.api.getItems().then(items => {
                const item = items.find(i => i.id === parseInt(id));
                if (item) setFormData({
                    ...item,
                    firstName: item.firstName || item.name?.split(' ')[0] || '',
                    lastName: item.lastName || item.name?.split(' ').slice(1).join(' ') || '',
                });
            });
        }
    }, [id, state]);

    const validate = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = 'Name required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Name required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        if (!formData.mobile.trim()) newErrors.mobile = 'Mobile required';
        if (!formData.department.trim()) newErrors.department = 'Dept required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setSubmitting(true);
        try {
            const payload = {
                ...formData,
                name: `${formData.firstName} ${formData.lastName}`,
                avatar: (formData.firstName ? formData.firstName[0] : '') + (formData.lastName ? formData.lastName[0] : '')
            };

            if (id) {
                // Ensure ID is passed as a number for backend consistency
                await window.api.updateItem({
                    ...payload,
                    id: parseInt(id)
                });
            } else {
                const newPayload = {
                    ...payload,
                    userId: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
                    createdAt: new Date().toLocaleString()
                };
                await window.api.createItem(newPayload);
            }
            navigate('/');
        } catch (error) {
            console.error('Failed to save record:', error);
            // Fallback for demo purposes if backend fails
            alert('Note: If this is a demo record not yet in the database, it cannot be updated. Use "Add Employee" to create persistent records.');
            navigate('/');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="animate-fade-in p-8 max-w-4xl mx-auto min-h-screen">
            <div className="flex items-center gap-6 mb-12">
                <button
                    onClick={() => navigate('/')}
                    className="p-4 bg-white text-slate-400 hover:text-indigo-600 hover:border-indigo-600 rounded-3xl border border-slate-200 transition-all shadow-sm active:scale-90"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        {id ? <FileText className="text-amber-500" /> : <UserPlus className="text-indigo-600" />}
                        {id ? 'Modify Employee' : 'Registration'}
                    </h1>
                    <p className="text-slate-500 font-bold text-xs uppercase tracking-widest mt-1 italic">
                        Secured Administrative Portal // {id ? `REF: ${formData.userId || id}` : 'NEW_SESSION_STARTED'}
                    </p>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-[3rem] shadow-xl overflow-hidden">
                <div className="p-12">
                    <form onSubmit={handleSubmit} className="space-y-12">
                        <section className="space-y-8">
                            <div className="flex items-center gap-4 text-indigo-600 mb-4">
                                <div className="h-[2px] w-8 bg-indigo-600 rounded-full"></div>
                                <h2 className="text-[11px] font-black uppercase tracking-[0.3em]">Personal Identity</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="First Name" name="firstName" icon={User} placeholder="e.g. Michael" formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Last Name" name="lastName" icon={User} placeholder="e.g. Scott" formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="Official Email" name="email" icon={Mail} type="email" placeholder="m.scott@company.com" formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Mobile Number" name="mobile" icon={Phone} placeholder="+1 (000) 000-0000" formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                        </section>

                        <section className="space-y-8">
                            <div className="flex items-center gap-4 text-amber-600 mb-4">
                                <div className="h-[2px] w-8 bg-amber-600 rounded-full"></div>
                                <h2 className="text-[11px] font-black uppercase tracking-[0.3em]">Job & Hierarchy</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="Assigned Role" name="role" icon={Shield} options={['Admin', 'HR', 'Manager', 'Employee']} formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Department" name="department" icon={Building2} placeholder="e.g. Management" formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                        </section>

                        <section className="space-y-8">
                            <div className="flex items-center gap-4 text-emerald-600 mb-4">
                                <div className="h-[2px] w-8 bg-emerald-600 rounded-full"></div>
                                <h2 className="text-[11px] font-black uppercase tracking-[0.3em]">Status & Timeline</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <InputField label="Current Status" name="status" icon={CheckCircle} options={['Active', 'Inactive']} formData={formData} setFormData={setFormData} errors={errors} />
                                <InputField label="Date of Joining" name="joined" icon={Calendar} type="date" formData={formData} setFormData={setFormData} errors={errors} />
                            </div>
                        </section>

                        <div className="flex items-center gap-6 pt-12 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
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
                                        {id ? 'Save Changes' : 'Complete Registration'}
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

export default FormPage;
