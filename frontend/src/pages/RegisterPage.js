import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterForm from '../components/auth/RegisterForm';
import VerifyForm from '../components/auth/VerifyForm';
import ProfileCompletionForm from '../components/auth/ProfileCompletionForm';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import { useLanguage } from '../hooks/useLanguage';
import { authService } from '../services/authService';

const RegisterPage = () => {
    const { language } = useLanguage();
    const navigate = useNavigate();
    
    const [step, setStep] = useState('REGISTER');
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [userType, setUserType] = useState('CLIENT');

    const handleRegister = async (formData) => {
        setLoading(true);
        setError(null);
        setUserType(formData.userType);
        try {
            const result = await authService.register(formData);
            if (result.status === 'success') {
                setUserData(result.data.user);
                localStorage.setItem('token', result.data.token);
                setStep('VERIFY');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError(err.response?.data?.message || err.message || (language === 'Amharic' ? 'የምዝገባ ሙከራ አልተሳካም' : 'An error occurred during registration'));
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (otp) => {
        setLoading(true);
        setError(null);
        try {
            const result = await authService.verifyEmail(otp); 
            if (result.status === 'success') {
                setStep('COMPLETE');
            } else {
                setError(result.message);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    const handleCompleteProfile = async (profileData) => {
        setLoading(true);
        setError(null);
        try {
            const result = await authService.completeProfile(profileData);
            if (result.status === 'success') {
                const status = result.data.user.registrationStatus;
                if (status === 'ACTIVE') {
                    navigate('/dashboard');
                } else {
                    setStep('PENDING_APPROVAL');
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Profile completion failed');
        } finally {
            setLoading(false);
        }
    };

    const renderContent = () => {
        if (step === 'REGISTER') {
            return <RegisterForm onSubmit={handleRegister} loading={loading} error={error} />;
        }
        if (step === 'VERIFY') {
            return <VerifyForm onSubmit={handleVerify} loading={loading} error={error} email={userData?.email} />;
        }
        if (step === 'COMPLETE') {
            return <ProfileCompletionForm onSubmit={handleCompleteProfile} loading={loading} error={error} userType={userType} />;
        }
        if (step === 'PENDING_APPROVAL') {
            return (
                <div className="text-center py-8">
                    <div className="text-6xl mb-8 animate-bounce">⏳</div>
                    <h2 className="text-2xl font-black text-[var(--text-primary)] uppercase tracking-tight mb-4">Under Review</h2>
                    <p className="text-[var(--text-secondary)] text-sm font-medium leading-relaxed uppercase tracking-tighter opacity-80 mb-10">
                        Your application is being analyzed by the administrative core. <br />
                        You will be notified upon node activation.
                    </p>
                    <button 
                        className="w-full py-4 bg-ethiopia-green text-white font-black rounded-2xl text-xs uppercase tracking-[0.2em] shadow-lg shadow-ethiopia-green/20 hover:scale-[1.02] active:scale-95 transition-all" 
                        onClick={() => navigate('/login')}
                    >
                        Back to Terminal
                    </button>
                </div>
            );
        }
    };

    const getTitle = () => {
        if (step === 'REGISTER') return language === 'Amharic' ? 'አዲስ አካውንት ይፍጠሩ' : 'Initialize Node';
        if (step === 'VERIFY') return language === 'Amharic' ? 'ኢሜይልዎን ያረጋግጡ' : 'Verify Credentials';
        if (step === 'COMPLETE') return language === 'Amharic' ? 'መረጃዎን ያጠናቅቁ' : 'Profile Architecture';
        return '';
    };

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
            {/* Premium Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-ethiopia-gold/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-ethiopia-gold/5 rounded-full blur-[120px]"></div>
            
            <div className="absolute top-10 left-10">
                <Link to="/" className="flex items-center gap-2 group">
                    <span className="text-2xl font-black text-white tracking-tighter">LegalAid</span>
                </Link>
            </div>
            
            <div className="absolute top-10 right-10 flex items-center gap-6">
                <LanguageSwitcher compact />
            </div>

            <div className="w-full max-w-[640px] z-10 my-20">
                <div className="text-center mb-12">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-ethiopia-gold/10 border border-ethiopia-gold/20 text-[10px] font-black uppercase tracking-[0.2em] text-ethiopia-gold mb-6">
                        Node Initialization
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter mb-4">
                        {language === 'Amharic' ? 'አዲስ አካውንት ይፍጠሩ' : 'Join the Platform'}
                    </h1>
                    <p className="text-gray-500 text-sm font-medium tracking-wide max-w-md mx-auto">
                        {language === 'Amharic' ? 'የህግ አገልግሎቶችን ለማግኘት ይመዝገቡ' : 'Establish your professional presence in Ethiopia\'s digital legal ecosystem'}
                    </p>
                </div>

                <div className="bg-white/[0.02] backdrop-blur-xl p-10 border border-white/10 rounded-3xl shadow-2xl relative">
                    {/* Step Indicator */}
                    <div className="flex items-center justify-center gap-4 mb-12">
                        {['REGISTER', 'VERIFY', 'COMPLETE'].map((s, idx) => (
                            <React.Fragment key={s}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                                    step === s ? 'bg-ethiopia-gold text-black scale-110 shadow-lg shadow-ethiopia-gold/20' : 'bg-white/5 text-gray-500'
                                }`}>
                                    {idx + 1}
                                </div>
                                {idx < 2 && <div className="w-8 h-[1px] bg-white/10"></div>}
                            </React.Fragment>
                        ))}
                    </div>

                    {renderContent()}
                </div>
                
                <p className="text-center mt-10 text-sm text-gray-500">
                    {language === 'Amharic' ? 'ቀድሞውኑ አካውንት አለዎት?' : 'Already have an account?'} 
                    <button 
                        onClick={() => navigate('/login')} 
                        className="ml-3 text-ethiopia-gold font-black uppercase tracking-widest text-[11px] hover:text-white transition-colors"
                    >
                        {language === 'Amharic' ? 'ይግቡ' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;
