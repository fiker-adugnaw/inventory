import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { FiUser, FiMail, FiMapPin, FiShield, FiLock, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';

const ProfilePage = () => {
    const { user, logout } = useAuth();

    return (
        <MainLayout>
            <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-black text-[var(--text-primary)] uppercase tracking-tight">User <span className="text-ethiopia-green">Profile</span></h2>
                    <button 
                        className="flex items-center gap-2 px-6 py-3 border border-ethiopia-red/20 text-ethiopia-red font-black uppercase text-xs rounded-xl hover:bg-ethiopia-red hover:text-white transition-all shadow-lg shadow-ethiopia-red/10" 
                        onClick={logout}
                    >
                        <FiLogOut /> De-Authorize Session
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Profile Sidebar */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="glass-card bg-[var(--bg-secondary)] border-[var(--border-color)] p-10 text-center relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-ethiopia-yellow"></div>
                            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-ethiopia-green via-ethiopia-yellow to-ethiopia-red text-white flex items-center justify-center text-4xl font-black shadow-xl mx-auto mb-6 group-hover:scale-105 transition-transform duration-500">
                                {user?.fullName?.[0] || 'U'}
                            </div>
                            <h3 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tight">{user?.fullName}</h3>
                            <p className="text-ethiopia-green text-[10px] font-black uppercase tracking-[0.2em] mt-2">{user?.userType?.replace('_', ' ')}</p>
                            <div className="mt-6 inline-block px-4 py-1.5 bg-ethiopia-green/10 text-ethiopia-green border border-ethiopia-green/20 rounded-full text-[9px] font-black uppercase tracking-widest">Active Connection</div>
                        </div>

                        <div className="glass-card bg-[var(--bg-secondary)] border-[var(--border-color)] p-8">
                            <h4 className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-[0.3em] mb-6">Security Modules</h4>
                            <div className="space-y-3">
                                <button className="w-full flex items-center gap-3 px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl text-[10px] font-black text-[var(--text-primary)] uppercase tracking-widest hover:border-ethiopia-green transition-all shadow-sm">
                                    <FiLock size={14} className="text-ethiopia-green" /> Update Key
                                </button>
                                <button className="w-full flex items-center gap-3 px-5 py-4 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl text-[10px] font-black text-[var(--text-primary)] uppercase tracking-widest hover:border-ethiopia-green transition-all shadow-sm">
                                    <FiShield size={14} className="text-ethiopia-green" /> Privacy Protocol
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Profile Details */}
                    <div className="lg:col-span-8 space-y-6">
                        <div className="glass-card bg-[var(--bg-secondary)] border-[var(--border-color)] p-10 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-1 h-full bg-ethiopia-green"></div>
                            <h3 className="text-sm font-black text-[var(--text-secondary)] uppercase tracking-[0.3em] mb-10 flex items-center">
                                <FiUser className="mr-3 text-ethiopia-green" /> Personal Architecture
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-ethiopia-green uppercase tracking-[0.3em]">Full Authorized Name</label>
                                    <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 flex items-center gap-4 text-xs font-black text-[var(--text-primary)] shadow-inner">
                                        <FiUser className="text-ethiopia-green" size={16} /> {user?.fullName}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-ethiopia-green uppercase tracking-[0.3em]">Communication Node</label>
                                    <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 flex items-center gap-4 text-xs font-black text-[var(--text-primary)] shadow-inner">
                                        <FiMail className="text-ethiopia-green" size={16} /> {user?.email}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] font-black text-ethiopia-green uppercase tracking-[0.3em]">Geographic Sector</label>
                                    <div className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-5 flex items-center gap-4 text-xs font-black text-[var(--text-primary)] shadow-inner">
                                        <FiMapPin className="text-ethiopia-green" size={16} /> {user?.region || 'Addis Ababa'}
                                    </div>
                                </div>
                            </div>

                            <button className="mt-12 w-full md:w-auto px-10 py-5 bg-ethiopia-green text-white font-black uppercase text-[10px] tracking-[0.3em] rounded-2xl shadow-xl shadow-ethiopia-green/20 hover:scale-[1.02] active:scale-95 transition-all">
                                Synchronize Profile Data
                            </button>
                        </div>

                        {user?.userType === 'LAWYER' && (
                            <div className="glass-card bg-ethiopia-green/5 border-ethiopia-green/20 p-8 flex items-start gap-5">
                                <div className="w-12 h-12 bg-ethiopia-green/10 rounded-2xl flex items-center justify-center text-ethiopia-green shrink-0">
                                    <FiShield size={24} />
                                </div>
                                <div>
                                    <h3 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight mb-2">Professional Credentialing</h3>
                                    <p className="text-[11px] text-[var(--text-secondary)] font-medium leading-relaxed uppercase tracking-tighter">Your legal authorization has been validated by the Ethiopian Federal Bar Association Neural Hub.</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default ProfilePage;
