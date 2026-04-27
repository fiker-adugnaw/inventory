import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import StatusBanner from '../common/StatusBanner';
import { FiCalendar, FiCheckCircle, FiUsers, FiActivity, FiCpu } from 'react-icons/fi';

const ClientDashboard = ({ data }) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Status Notification */}
            <StatusBanner status={user?.accountStatus} reason={user?.rejectionReason} />

            {/* Header / Stats Row */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold tracking-tight">
                    <span className="text-white">CLIENT</span> <span className="text-ethiopia-gold uppercase">DASHBOARD</span>
                </h1>
                <button
                    onClick={() => navigate('/ai-consultations')}
                    className="flex items-center gap-3 px-6 py-3 bg-ethiopia-gold text-black rounded-lg font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-ethiopia-gold/20"
                >
                    <FiCpu className="text-xl" />
                    Ask AI Assistant
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-[#111111] p-8 border border-white/5 rounded-xl relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full bg-ethiopia-gold"></div>
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-ethiopia-gold/10 rounded-lg text-ethiopia-gold">
                            <FiCalendar size={24} />
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-white mb-1">0</div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Appointments</div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#111111] p-8 border border-white/5 rounded-xl relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full bg-ethiopia-green"></div>
                    <div className="flex items-center justify-between">
                        <div className="p-3 bg-ethiopia-green/10 rounded-lg text-ethiopia-green">
                            <FiCheckCircle size={24} />
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-white mb-1">0</div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Cases Resolved</div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#111111] p-8 border border-white/5 rounded-xl relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full" style={{ background: '#F97316' }}></div>
                    <div className="flex items-center justify-between">
                        <div className="p-3 rounded-lg" style={{ background: 'rgba(249,115,22,0.1)', color: '#F97316' }}>
                            <FiUsers size={24} />
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-white mb-1">0</div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Lawyers Contacted</div>
                        </div>
                    </div>
                </div>

                <div className="bg-[#111111] p-8 border border-white/5 rounded-xl relative overflow-hidden">
                    <div className="absolute left-0 top-0 w-1 h-full" style={{ background: '#8B5CF6' }}></div>
                    <div className="flex items-center justify-between">
                        <div className="p-3 rounded-lg" style={{ background: 'rgba(139,92,246,0.1)', color: '#8B5CF6' }}>
                            <FiActivity size={24} />
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-white mb-1">0</div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">AI Consultations</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-[#111111] p-8 border border-white/5 rounded-xl shadow-xl">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold text-white">Upcoming Appointments</h2>
                            <button className="text-[10px] font-bold text-ethiopia-gold uppercase tracking-widest border border-ethiopia-gold/30 px-4 py-2 rounded hover:bg-ethiopia-gold/10 transition-all flex items-center gap-2">
                                View All →
                            </button>
                        </div>
                        <div className="py-16 text-center">
                            <p className="text-gray-500 text-sm">No upcoming appointments.</p>
                        </div>
                    </div>

                    <div className="bg-[#111111] p-8 border border-white/5 rounded-xl border-t-2 border-t-ethiopia-gold">
                        <h2 className="text-xl font-bold text-ethiopia-gold mb-4">Get Expert Help</h2>
                        <p className="text-gray-400 text-sm mb-6">
                            Need more than AI? Connect with verified Ethiopian lawyers or legal advisors for professional representation.
                        </p>
                        <button
                            onClick={() => navigate('/smart-match')}
                            className="px-6 py-3 bg-ethiopia-gold text-black rounded-lg font-bold text-sm hover:scale-105 transition-all"
                        >
                            Find a Lawyer
                        </button>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-4">
                    <div className="bg-[#111111] p-8 border border-white/5 rounded-xl min-h-[400px]">
                        <h2 className="text-xl font-bold text-white mb-8">Case History</h2>
                        <div className="py-20 text-center">
                            <p className="text-gray-500 text-sm">No case history found.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClientDashboard;
