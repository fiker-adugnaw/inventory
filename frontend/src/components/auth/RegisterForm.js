import React, { useState } from 'react';
import { FiEye, FiEyeOff, FiLoader, FiArrowRight } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';
import { toast } from 'react-toastify';

const USER_TYPES = [
    { value: 'CLIENT', label: 'Client / ደንበኛ' },
    { value: 'LAWYER', label: 'Lawyer / ጠበቃ' },
    { value: 'VOLUNTEER_ADVISOR', label: 'Volunteer Advisor / አማካሪ' },
    { value: 'VOLUNTEER_REPRESENTATIVE', label: 'Pro-Bono Representative / ወኪል' }
];

const RegisterForm = ({ onSubmit, loading, error }) => {
    const { language } = useLanguage();
    const [form, setForm] = useState({ 
        fullName: '', 
        email: '', 
        phone: '', 
        password: '', 
        confirmPassword: '', 
        userType: 'CLIENT' 
    });
    const [showPass, setShowPass] = useState(false);

    const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    
    const handleSubmit = (e) => { 
        e.preventDefault(); 
        if (form.password !== form.confirmPassword) {
            toast.error(language === 'Amharic' ? 'የይለፍ ቃሎች አይዛመዱም' : 'Passwords do not match');
            return;
        }
        onSubmit(form); 
    };

    const t = {
        English: { submit: 'Register & Continue', passPlaceholder: 'Min 8 chars, upper + lower + number' },
        Amharic: { submit: 'ይመዝገቡ እና ይቀጥሉ', passPlaceholder: 'ቢያንስ 8 ሆሄያት' }
    }[language] || { submit: 'Register & Continue', passPlaceholder: 'Min 8 chars' };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest mb-6 animate-shake">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Full Name / ሙሉ ስም</label>
                    <input 
                        name="fullName" 
                        type="text" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                        placeholder="Almaz Tadesse" 
                        value={form.fullName} 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Account Type / የመለያ ዓይነት</label>
                    <select 
                        name="userType" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all appearance-none" 
                        value={form.userType} 
                        onChange={handleChange} 
                        required
                    >
                        {USER_TYPES.map(ut => <option key={ut.value} value={ut.value} className="bg-[#111]">{ut.label}</option>)}
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Email / ኢሜይል</label>
                    <input 
                        name="email" 
                        type="email" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                        placeholder="you@example.com" 
                        value={form.email} 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Phone / ስልክ</label>
                    <input 
                        name="phone" 
                        type="tel" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                        placeholder="0911234567" 
                        value={form.phone} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Password / የይለፍ ቃል</label>
                    <div className="relative">
                        <input 
                            name="password" 
                            type={showPass ? 'text' : 'password'} 
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                            placeholder={t.passPlaceholder} 
                            value={form.password} 
                            onChange={handleChange} 
                            required 
                        />
                        <button 
                            type="button" 
                            onClick={() => setShowPass(p => !p)} 
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                        >
                            {showPass ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                        </button>
                    </div>
                </div>

                <div className="form-group">
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">Confirm / ድጋሚ የይለፍ ቃል</label>
                    <input 
                        name="confirmPassword" 
                        type="password" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                        placeholder="••••••••" 
                        value={form.confirmPassword} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
            </div>

            <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-ethiopia-gold text-black py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-ethiopia-gold/10 flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
            >
                {loading ? <FiLoader className="animate-spin text-xl" /> : (
                    <>
                        {t.submit}
                        <FiArrowRight className="text-lg" />
                    </>
                )}
            </button>
        </form>
    );
};

export default RegisterForm;
