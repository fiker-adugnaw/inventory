import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm';
import LanguageSwitcher from '../components/common/LanguageSwitcher';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';

const LoginPage = () => {
    const { language } = useLanguage();
    const { login } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleLogin = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const result = await login(formData.email, formData.password);
            if (result.success) {
                const { user } = result;
                console.log('Login success. User status:', { 
                    userType: user.userType, 
                    regStatus: user.registrationStatus, 
                    accStatus: user.accountStatus 
                });
                
                // Handle Registration Flow First
                if (user.registrationStatus === 'PENDING_PROFILE') {
                    navigate('/complete-profile');
                    return;
                } 
                
                if (user.registrationStatus === 'PENDING_VERIFICATION') {
                    navigate('/pending-approval');
                    return;
                }
                
                if (user.registrationStatus === 'REJECTED') {
                    navigate('/rejected');
                    return;
                }

                // If registration is COMPLETED, check account status
                if (user.accountStatus === 'ACTIVE' || user.registrationStatus === 'COMPLETED') {
                    // Navigate to role-specific dashboard
                    switch (user.userType) {
                        case 'CLIENT':
                            navigate('/dashboard');
                            break;
                        case 'LAWYER':
                            navigate('/lawyer-dashboard');
                            break;
                        case 'VOLUNTEER_ADVISOR':
                        case 'VOLUNTEER_REPRESENTATIVE':
                            navigate('/volunteer-dashboard');
                            break;
                        case 'PRO_BONO':
                            navigate('/pro-bono-dashboard');
                            break;
                        case 'ADMIN':
                            navigate('/admin');
                            break;
                        default:
                            navigate('/dashboard');
                    }
                } else {
                    console.warn('User account not active:', user.accountStatus);
                    navigate('/pending-approval');
                }
            } else {
                setError(result.error);
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(language === 'Amharic' ? 'የመግባት ሙከራ አልተሳካም' : 'An error occurred during login');
        } finally {
            setLoading(false);
        }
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

            <div className="w-full max-w-[460px] z-10">
                <div className="text-center mb-12">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-ethiopia-gold/10 border border-ethiopia-gold/20 text-[10px] font-black uppercase tracking-[0.2em] text-ethiopia-gold mb-6">
                        Secure Authentication
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter mb-4">
                        {language === 'Amharic' ? 'እንኳን ደህና መጡ' : 'Welcome Back'}
                    </h1>
                    <p className="text-gray-500 text-sm font-medium tracking-wide">
                        {language === 'Amharic' ? 'የህግ አገልግሎቶችን ለማግኘት ይግቡ' : 'Access your professional legal intelligence dashboard'}
                    </p>
                </div>

                <div className="bg-white/[0.02] backdrop-blur-xl p-10 border border-white/10 rounded-3xl shadow-2xl relative">
                    <LoginForm 
                        onSubmit={handleLogin} 
                        loading={loading} 
                        error={error} 
                    />
                </div>
                
                <p className="text-center mt-10 text-sm text-gray-500">
                    {language === 'Amharic' ? 'አካውንት የለዎትም?' : "Don't have an account?"} 
                    <button 
                        onClick={() => navigate('/register')} 
                        className="ml-3 text-ethiopia-gold font-black uppercase tracking-widest text-[11px] hover:text-white transition-colors"
                    >
                        {language === 'Amharic' ? 'አሁኑኑ ይመዝገቡ' : 'Create Account'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;
