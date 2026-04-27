import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import ThemeToggle from '../components/common/ThemeToggle';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import api from '../services/api';

const CompleteProfile = () => {
    const { user, refreshUser } = useAuth();
    const { language } = useLanguage();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        region: '',
        city: '',
        bio: '',
        specialization: '',
        experienceYears: '',
        licenseNumber: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            await api.post('/auth/complete-profile', formData);
            const latestUser = await refreshUser();
            
            if (latestUser.accountStatus === 'ACTIVE') {
                navigate('/dashboard');
            } else {
                navigate('/pending-approval');
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to complete profile');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[var(--bg-primary)] flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-ethiopia-green/5 blur-3xl rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-ethiopia-red/5 blur-3xl rounded-full -ml-48 -mb-48"></div>

            <div className="absolute top-8 left-8">
                <div className="text-2xl font-black text-[var(--text-primary)] tracking-tighter uppercase">
                    Legal<span className="text-ethiopia-green">AI</span>
                </div>
            </div>
            
            <div className="absolute top-8 right-8 flex items-center gap-4">
                <ThemeToggle />
                <LanguageSwitcher compact />
            </div>

            <div className="w-full max-w-[600px] relative z-10">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-3">
                        {language === 'Amharic' ? 'ፕሮፋይልዎን ያጠናቅቁ' : 'Finalize Credentials'}
                    </h1>
                    <p className="text-[var(--text-secondary)] text-xs font-black uppercase tracking-[0.2em] opacity-70">
                        {language === 'Amharic' ? 'ለመቀጠል እባክዎ ተጨማሪ መረጃዎችን ይሙሉ' : 'Establish your legal identity in the system'}
                    </p>
                </div>

                <div className="glass-card bg-[var(--bg-secondary)] p-10 border-[var(--border-color)] shadow-[var(--card-shadow)] relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-ethiopia-green via-ethiopia-yellow to-ethiopia-red"></div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="p-4 bg-ethiopia-red/10 border border-ethiopia-red/20 text-ethiopia-red text-xs font-bold uppercase tracking-wider rounded">
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                    {language === 'Amharic' ? 'ክልል' : 'Jurisdiction (Region)'}
                                </label>
                                <input
                                    type="text"
                                    name="region"
                                    value={formData.region}
                                    onChange={handleChange}
                                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                    {language === 'Amharic' ? 'ከተማ' : 'City / Locale'}
                                </label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded"
                                    required
                                />
                            </div>
                        </div>

                        {user.userType !== 'CLIENT' && (
                            <>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                        {language === 'Amharic' ? 'የፈቃድ ቁጥር' : 'Professional License Number'}
                                    </label>
                                    <input
                                        type="text"
                                        name="licenseNumber"
                                        value={formData.licenseNumber}
                                        onChange={handleChange}
                                        className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                            {language === 'Amharic' ? 'ልዩ ሙያ' : 'Specialization Area'}
                                        </label>
                                        <input
                                            type="text"
                                            name="specialization"
                                            value={formData.specialization}
                                            onChange={handleChange}
                                            className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                            {language === 'Amharic' ? 'የልምድ ዘመን' : 'Years of Practice'}
                                        </label>
                                        <input
                                            type="number"
                                            name="experienceYears"
                                            value={formData.experienceYears}
                                            onChange={handleChange}
                                            className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded"
                                            required
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-[var(--text-secondary)] ml-1">
                                {language === 'Amharic' ? 'ስለ እርስዎ' : 'Professional Biography / Summary'}
                            </label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                rows="4"
                                className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] p-4 text-[var(--text-primary)] text-sm focus:border-ethiopia-green outline-none transition-all rounded resize-none"
                                placeholder={language === 'Amharic' ? 'አጭር መግለጫ...' : 'Describe your expertise and mission...'}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-ethiopia-green hover:bg-ethiopia-yellow hover:text-black text-white font-black uppercase tracking-[0.2em] py-5 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    {language === 'Amharic' ? 'አጠናቅቅ' : 'Complete Registration'}
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CompleteProfile;
