import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import VerificationStatusBanner from '../components/lawyer/VerificationStatusBanner';
import LawyerResubmitForm from '../components/lawyer/LawyerResubmitForm';
import LawyerAppealForm from '../components/lawyer/LawyerAppealForm';
import LawyerDashboard from '../components/lawyer/LawyerDashboard';
import { lawyerService } from '../services/lawyerService';
import { useAuth } from '../context/AuthContext';
import { FiRefreshCw, FiLock } from 'react-icons/fi';

const LawyerDashboardPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [verificationData, setVerificationData] = useState(null);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeView, setActiveView] = useState('dashboard'); // 'dashboard' | 'resubmit' | 'appeal'

    const fetchVerificationStatus = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await lawyerService.getMyVerificationStatus();
            setVerificationData(res.data);

            // Only fetch stats if verified
            if (res.data?.verificationStatus === 'VERIFIED') {
                try {
                    const statsRes = await lawyerService.getStatistics();
                    setStats(statsRes.data);
                } catch {
                    // Non-critical — stats can fail silently
                }
            }
        } catch (err) {
            setError('Failed to load dashboard. Please refresh.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVerificationStatus();
    }, []);

    // ── Loading state ────────────────────────────────────────────────────────
    if (loading) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center h-[60vh] flex-col gap-6">
                    <FiRefreshCw className="animate-spin text-ethiopia-gold" size={40} />
                    <p className="text-gray-500 text-xs font-black uppercase tracking-widest">Syncing terminal...</p>
                </div>
            </MainLayout>
        );
    }

    // ── Error state ──────────────────────────────────────────────────────────
    if (error) {
        return (
            <MainLayout>
                <div className="bg-white/[0.02] border border-red-500/20 rounded-3xl p-16 text-center max-w-md mx-auto mt-20">
                    <p className="text-red-500 text-sm font-bold mb-8">{error}</p>
                    <button 
                        className="px-8 py-3 bg-ethiopia-gold text-black rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform"
                        onClick={fetchVerificationStatus}
                    >
                        Retry
                    </button>
                </div>
            </MainLayout>
        );
    }

    const status = verificationData?.verificationStatus;
    const isVerified = status === 'VERIFIED';
    const language = user?.languagePreference === 'Amharic' ? 'amharic' : 'english';

    // ── Resubmit view ────────────────────────────────────────────────────────
    if (activeView === 'resubmit') {
        return (
            <MainLayout>
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <LawyerResubmitForm
                        verificationData={verificationData}
                        onSuccess={() => {
                            setActiveView('dashboard');
                            fetchVerificationStatus();
                        }}
                        onCancel={() => setActiveView('dashboard')}
                    />
                </div>
            </MainLayout>
        );
    }

    // ── Appeal view ──────────────────────────────────────────────────────────
    if (activeView === 'appeal') {
        return (
            <MainLayout>
                <div style={{ maxWidth: 700, margin: '0 auto' }}>
                    <LawyerAppealForm
                        appealData={verificationData?.appeal}
                        onSuccess={() => {
                            setActiveView('dashboard');
                            fetchVerificationStatus();
                        }}
                        onCancel={() => setActiveView('dashboard')}
                    />
                </div>
            </MainLayout>
        );
    }

    // ── Main dashboard ────────────────────────────────────────────────────────
    return (
        <MainLayout>
            {/* Page header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10 mb-10">
                <div>
                    <div className="inline-block px-3 py-1 rounded-full bg-ethiopia-gold/10 border border-ethiopia-gold/20 text-[9px] font-black uppercase tracking-[0.2em] text-ethiopia-gold mb-4">
                        Legal Practitioner Console
                    </div>
                    <h1 className="text-5xl font-black text-white tracking-tighter">
                        Practice Overview<span className="text-ethiopia-gold ml-2">.</span>
                    </h1>
                    <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mt-2">
                        Active Node: {user?.fullName || 'Lawyer'}
                    </div>
                </div>
                <button
                    onClick={fetchVerificationStatus}
                    className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                    <FiRefreshCw className={loading ? 'animate-spin' : ''} /> Resync Terminal
                </button>
            </div>

            {/* ── Verification Status Banner ── */}
            {!isVerified && (
                <div className="mb-10">
                    <VerificationStatusBanner
                        status={status}
                        rejectionReason={verificationData?.rejectionReason}
                        suspensionReason={verificationData?.suspensionReason}
                        suspendedAt={verificationData?.suspendedAt}
                        onResubmit={() => setActiveView('resubmit')}
                        onAppeal={() => setActiveView('appeal')}
                        language={language}
                    />
                </div>
            )}

            {/* ── VERIFIED: Full dashboard ── */}
            {isVerified && (
                <LawyerDashboard
                    stats={stats}
                    verificationData={verificationData}
                />
            )}

            {/* ── NOT VERIFIED: Restricted content placeholder ── */}
            {!isVerified && (
                <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    {/* What's locked */}
                    <div className="bg-white/[0.02] p-10 border border-white/5 rounded-[40px] relative overflow-hidden group">
                        <div className="absolute left-0 top-0 w-1 h-full bg-ethiopia-gold"></div>
                        <h3 className="text-2xl font-black text-white tracking-tight mb-8 flex items-center gap-4">
                            <span className="text-ethiopia-gold"><FiLock /></span> Feature Lock Protocol
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { icon: '📋', label: 'Appointments', desc: 'Accept and manage appointment bookings' },
                                { icon: '💬', label: 'Secure Intel', desc: 'Direct encrypted communication with clients' },
                                { icon: '🔍', label: 'Directory Sync', desc: 'Appear in the public intelligence directory' },
                                { icon: '⭐', label: 'Trust Score', desc: 'Build your reputation and ratings' },
                                { icon: '📊', label: 'Analytics Hub', desc: 'View your practice performance metrics' },
                                { icon: '⚖️', label: 'Pro Bono Feed', desc: 'Access free legal aid cases' },
                            ].map(f => (
                                <div key={f.label} className="p-6 bg-white/[0.03] border border-white/5 rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity">
                                    <div className="text-3xl mb-4">{f.icon}</div>
                                    <div className="flex items-center gap-2 text-[11px] font-black text-white uppercase tracking-widest mb-2">
                                        <FiLock className="text-ethiopia-gold" /> {f.label}
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* What you CAN do while pending */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="bg-white/[0.02] p-10 border border-white/5 rounded-[40px]">
                            <h3 className="text-xl font-black text-white tracking-tight mb-8 flex items-center gap-4">
                                <span className="text-ethiopia-green">✓</span> Active Modules
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { icon: '👤', label: 'Profile Architecture', action: () => navigate('/profile'), cta: 'Configure' },
                                    { icon: '📄', label: 'Verification Data', action: () => setActiveView('resubmit'), cta: 'Manage', hide: status !== 'REJECTED' },
                                    { icon: '📖', label: 'Intel Forum', action: () => navigate('/forum'), cta: 'Browse' },
                                ].filter(i => !i.hide).map(item => (
                                    <div key={item.label} className="flex items-center justify-between p-5 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <span className="text-2xl">{item.icon}</span>
                                            <span className="text-xs font-black text-white uppercase tracking-widest">{item.label}</span>
                                        </div>
                                        <button 
                                            onClick={item.action}
                                            className="px-6 py-2.5 bg-ethiopia-gold text-black rounded-xl font-black text-[9px] uppercase tracking-widest hover:scale-105 transition-transform"
                                        >
                                            {item.cta}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Status Card */}
                        <div className="bg-white/[0.02] p-10 border border-white/5 rounded-[40px] flex flex-col justify-between">
                            <h3 className="text-xl font-black text-white tracking-tight mb-8">Node Registry</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {[
                                    { label: 'Documents Uploaded', value: verificationData?.documents?.length || 0 },
                                    { label: 'Sync Attempts', value: `${verificationData?.resubmission?.attemptsUsed || 0} / 3` },
                                    { label: 'Current Phase', value: status?.replace(/_/g, ' ') || 'Unknown' },
                                ].map(item => (
                                    <div key={item.label} className="flex justify-between items-center p-5 bg-white/[0.03] border border-white/5 rounded-2xl">
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{item.label}</div>
                                        <div className="text-sm font-black text-ethiopia-gold uppercase tracking-tighter">{item.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </MainLayout>
    );
};

export default LawyerDashboardPage;
