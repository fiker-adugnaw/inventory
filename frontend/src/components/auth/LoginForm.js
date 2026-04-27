import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiEye, FiEyeOff, FiArrowRight, FiLoader } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const LoginForm = ({ onSubmit, loading, error }) => {
    const { language } = useLanguage();
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPass, setShowPass] = useState(false);

    const lx = {
        English: { title: 'Welcome Back', subtitle: 'Sign in to AI Legal Platform', email: 'Email Address', password: 'Password', forgot: 'Forgot Password?', submit: 'Sign In', noAccount: "Don't have an account?", register: 'Register' },
        Amharic: { title: 'እንኳን ደህና መጡ', subtitle: 'ወደ AI ህጋዊ ፕሌትፎርም ይግቡ', email: 'ኢሜይል', password: 'የይለፍ ቃል', forgot: 'የይለፍ ቃል ረሱ?', submit: 'ግባ', noAccount: 'መለያ የሌለዎ?', register: 'ይመዝገቡ' }
    };
    const t = lx[language] || lx.English;

    const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    const handleSubmit = (e) => { e.preventDefault(); onSubmit(form); };

    return (
        <div className="w-full">
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest mb-6 animate-shake">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 ml-1">
                        {t.email}
                    </label>
                    <input 
                        name="email" 
                        type="email" 
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                        placeholder="you@example.com" 
                        value={form.email} 
                        onChange={handleChange} 
                        required 
                        autoComplete="email" 
                    />
                </div>
                <div>
                    <div className="flex justify-between mb-2 ml-1">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">
                            {t.password}
                        </label>
                        <Link to="/forgot-password" size={12} className="text-[10px] font-black uppercase tracking-[0.2em] text-ethiopia-gold hover:text-white transition-colors">
                            {t.forgot}
                        </Link>
                    </div>
                    <div className="relative">
                        <input 
                            name="password" 
                            type={showPass ? 'text' : 'password'} 
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white text-sm focus:outline-none focus:border-ethiopia-gold/50 focus:bg-white/[0.05] transition-all" 
                            placeholder="••••••••" 
                            value={form.password} 
                            onChange={handleChange} 
                            required 
                            autoComplete="current-password" 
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
                <button 
                    type="submit" 
                    disabled={loading} 
                    className="w-full bg-ethiopia-gold text-black py-5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-ethiopia-gold/10 flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100"
                >
                    {loading ? (
                        <FiLoader className="animate-spin text-xl" />
                    ) : (
                        <>
                            {t.submit}
                            <FiArrowRight className="text-lg" />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default LoginForm;
