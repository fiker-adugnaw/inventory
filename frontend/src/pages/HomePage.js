import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const HomePage = () => {
    const navigate = useNavigate();
    const { language } = useLanguage();
    const { isAuthenticated } = useAuth();

    const t = {
        hero: {
            title: language === 'Amharic' ? 'የኢትዮጵያ ዲጂታል የህግ ረዳት' : 'Ethiopia\'s Digital Legal Gateway',
            subtitle: language === 'Amharic' ? 'በሀገርዎ በየትኛውም ቦታ ሆነው የተረጋገጡ የህግ ባለሙያዎችን እና የኤአይ ረዳቶችን ያግኙ::' : 'Access verified legal professionals and advanced AI legal assistants from anywhere in the country.',
            ctaPrimary: language === 'Amharic' ? 'ጀምር' : 'Get Started',
            ctaSecondary: language === 'Amharic' ? 'ተጨማሪ ይረዳ' : 'Learn More'
        },
        features: {
            title: language === 'Amharic' ? 'የአገልግሎታችን ጥቅሞች' : 'Professional Legal Solutions',
            ai: {
                title: language === 'Amharic' ? 'AI የህግ ረዳት' : 'AI Jurisprudence Engine',
                desc: language === 'Amharic' ? 'በኢትዮጵያ ህጎች ላይ የሰለጠነ ብልህ ረዳት።' : 'Instant guidance based on the FDRE Criminal, Civil, and Commercial codes.'
            },
            directory: {
                title: language === 'Amharic' ? 'የጠበቆች ማውጫ' : 'Verified Professionals',
                desc: language === 'Amharic' ? 'የተረጋገጡ እና ብቁ የሆኑ ጠበቆችን በቀላሉ ያግኙ።' : 'Direct access to Ethiopia\'s licensed legal practitioners and pro-bono volunteers.'
            },
            documents: {
                title: language === 'Amharic' ? 'የሰነዶች ትንተና' : 'Document Forensics',
                desc: language === 'Amharic' ? 'ውሎችን እና የህግ ሰነዶችን በAI ያስተንትኑ።' : 'Upload and analyze contracts or legal briefs for risks and compliance issues.'
            }
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-black selection:bg-ethiopia-gold selection:text-black">
            <Header />

            {/* Hero Section */}
            <main className="flex-grow bg-black">
                <section className="relative pt-40 pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
                    {/* Background Glows */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-ethiopia-gold/10 blur-[120px] rounded-full pointer-events-none"></div>
                    <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>
                    
                    <div className="container mx-auto px-6 relative z-10 text-center">
                        {/* Announcement Badge */}
                        <div className="inline-flex items-center gap-3 px-4 py-2 mb-12 border border-white/10 rounded-lg bg-[#150B25] backdrop-blur-sm shadow-xl animate-fade-in">
                            <span className="text-lg">🚀</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/90">
                                NEURAL UPDATE: GEMINI 1.5 PRO CORE INTEGRATED
                            </span>
                        </div>
                        
                        <h1 className="text-6xl md:text-8xl font-bold mb-8 max-w-5xl mx-auto leading-[1.1] tracking-tight">
                            {language === 'Amharic' ? (
                                <>
                                    በአርቲፊሻል ኢንተለጀንስ <span className="text-ethiopia-gold">የታገዘ የፍትህ</span> <br />
                                    <span className="text-ethiopia-gold">አገልግሎት</span> በኢትዮጵያ
                                </>
                            ) : (
                                <>
                                    AI-Powered <span className="text-ethiopia-gold">Legal Intelligence</span> <br />
                                    for <span className="text-ethiopia-gold">Ethiopia</span>
                                </>
                            )}
                        </h1>
                        
                        <p className="text-lg md:text-xl text-gray-400 mb-16 max-w-3xl mx-auto font-medium leading-relaxed">
                            {t.hero.subtitle}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <button 
                                onClick={() => navigate(isAuthenticated ? '/dashboard' : '/login')}
                                className="bg-ethiopia-gold text-black px-12 py-5 rounded-lg font-black text-xs uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-ethiopia-gold/20 flex items-center gap-3"
                            >
                                {isAuthenticated 
                                    ? (language === 'Amharic' ? 'ወደ ዳሽቦርድ ይሂዱ' : 'Go to Dashboard')
                                    : t.hero.ctaPrimary}
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                            {!isAuthenticated && (
                                <button 
                                    onClick={() => navigate('/about')}
                                    className="border border-ethiopia-gold/50 text-ethiopia-gold px-12 py-5 rounded-lg font-black text-xs uppercase tracking-widest hover:bg-ethiopia-gold/5 transition-all"
                                >
                                    {t.hero.ctaSecondary}
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {/* Features Grid */}
                <section className="py-32 bg-[#050505] border-y border-white/5">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-24">
                            <h2 className="text-4xl font-bold mb-6">{t.features.title}</h2>
                            <div className="w-24 h-1 bg-ethiopia-gold mx-auto rounded-full"></div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-16">
                            {/* AI Feature */}
                            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-ethiopia-gold/30 transition-all duration-500">
                                <div className="w-16 h-16 bg-ethiopia-gold/10 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8 text-ethiopia-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{t.features.ai.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    {t.features.ai.desc}
                                </p>
                            </div>

                            {/* Directory Feature */}
                            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-ethiopia-gold/30 transition-all duration-500">
                                <div className="w-16 h-16 bg-ethiopia-gold/10 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8 text-ethiopia-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{t.features.directory.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    {t.features.directory.desc}
                                </p>
                            </div>

                            {/* Document Feature */}
                            <div className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-ethiopia-gold/30 transition-all duration-500">
                                <div className="w-16 h-16 bg-ethiopia-gold/10 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                    <svg className="w-8 h-8 text-ethiopia-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{t.features.documents.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-lg">
                                    {t.features.documents.desc}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Section */}
                <section className="py-24 bg-black">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-xs font-black uppercase tracking-[0.5em] text-ethiopia-gold mb-12 opacity-80">Established Legal Standards</h2>
                        <div className="flex flex-wrap justify-center gap-16 opacity-30 hover:opacity-60 transition-opacity duration-700">
                            <div className="text-2xl font-bold tracking-tighter">FDRE JUSTICE</div>
                            <div className="text-2xl font-bold tracking-tighter">BAR ASSOCIATION</div>
                            <div className="text-2xl font-bold tracking-tighter">LEGAL RESEARCH</div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default HomePage;