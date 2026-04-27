import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSwitcher from '../common/LanguageSwitcher';

const Header = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const { language, setLanguage, t } = useLanguage();
    const navigate = useNavigate();
    const location = useLocation();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: language === 'Amharic' ? 'መነሻ' : 'Home', path: '/' },
        { name: language === 'Amharic' ? 'ስለ እኛ' : 'About', path: '/about' },
        { name: language === 'Amharic' ? 'ፎረም' : 'Forum', path: '/forum' }
    ];

    // Authenticated Dashboard Header — show on any protected route
    const protectedRoutes = ['/dashboard', '/ai-consultations', '/lawyer-dashboard', '/volunteer-dashboard', '/pro-bono-dashboard', '/admin', '/document-analyzer', '/case-management', '/smart-match', '/appointments', '/profile', '/forum'];
    const isProtectedRoute = protectedRoutes.some(r => location.pathname.startsWith(r));
    if (isAuthenticated && isProtectedRoute) {
        return (
            <header className="w-full py-4 px-8 flex items-center justify-between bg-black/50 backdrop-blur-md border-b border-white/5">
                {/* Search Bar */}
                <div className="relative w-96 group">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search for anything..." 
                        className="w-full bg-[#1A1A1A] border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-ethiopia-gold transition-all"
                    />
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1 bg-[#1A1A1A] p-1 rounded-full border border-white/5">
                        <button 
                            onClick={() => setLanguage('English')}
                            className={`px-4 py-1.5 text-[10px] font-black rounded-full transition-all ${
                                language === 'English' ? 'bg-ethiopia-gold text-black' : 'text-gray-500 hover:text-white'
                            }`}
                        >
                            EN
                        </button>
                        <button 
                            onClick={() => setLanguage('Amharic')}
                            className={`px-4 py-1.5 text-[10px] font-black rounded-full transition-all ${
                                language === 'Amharic' ? 'bg-ethiopia-gold text-black' : 'text-gray-500 hover:text-white'
                            }`}
                        >
                            አማ
                        </button>
                    </div>

                    <button className="relative text-gray-400 hover:text-white transition-colors">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span className="absolute top-0 right-0 w-2 h-2 bg-ethiopia-gold rounded-full border-2 border-black"></span>
                    </button>

                    <div className="w-10 h-10 bg-ethiopia-gold text-black font-bold rounded-full flex items-center justify-center text-lg cursor-pointer hover:scale-105 transition-transform">
                        {user?.fullName?.[0] || 'K'}
                    </div>
                </div>
            </header>
        );
    }

    // Public Header
    return (
        <header 
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                isScrolled 
                ? 'bg-black/90 backdrop-blur-md border-b border-white/5 py-3 shadow-2xl' 
                : 'bg-transparent py-8'
            }`}
        >
            <div className="container mx-auto px-10 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <span className="text-2xl font-bold tracking-tight text-white leading-none">LegalAid</span>
                </Link>

                {/* Right Actions */}
                <div className="flex items-center gap-8">
                    {/* Language Switcher */}
                    <div className="flex items-center gap-1 bg-[#1A1A1A] p-1 rounded-full border border-white/10">
                        <button 
                            onClick={() => setLanguage('English')}
                            className={`px-4 py-1.5 text-[10px] font-black rounded-full transition-all ${
                                language === 'English' ? 'bg-ethiopia-gold text-black' : 'text-gray-500 hover:text-white'
                            }`}
                        >
                            EN
                        </button>
                        <button 
                            onClick={() => setLanguage('Amharic')}
                            className={`px-4 py-1.5 text-[10px] font-black rounded-full transition-all ${
                                language === 'Amharic' ? 'bg-ethiopia-gold text-black' : 'text-gray-500 hover:text-white'
                            }`}
                        >
                            አማ
                        </button>
                    </div>

                    <div className="flex items-center gap-8">
                        {isAuthenticated ? (
                            <div className="flex items-center gap-6">
                                <Link to="/dashboard" className="text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-ethiopia-gold transition-colors">
                                    Dashboard
                                </Link>
                                <button 
                                    onClick={logout}
                                    className="px-6 py-2.5 bg-white/5 border border-white/10 text-white rounded font-bold text-[10px] hover:bg-white/10 transition-all"
                                >
                                    LOGOUT
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-8">
                                <Link 
                                    to="/login"
                                    className="text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-ethiopia-gold transition-colors"
                                >
                                    LOGIN
                                </Link>
                                <button 
                                    onClick={() => navigate('/register')}
                                    className="bg-ethiopia-gold text-black py-3 px-8 text-[11px] font-black rounded hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-ethiopia-gold/20"
                                >
                                    Sign Up
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
