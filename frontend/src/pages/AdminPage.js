import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import PendingUsers from '../components/admin/PendingUsers';
import adminService from '../services/adminService';
import { FiUsers, FiClock, FiCheckCircle, FiShield, FiBarChart2 } from 'react-icons/fi';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        active: 0,
        rejected: 0
    });
    const [activeTab, setActiveTab] = useState('pending');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await adminService.getStatistics();
                setStats(res.data.stats);
            } catch (err) {
                console.error('Failed to fetch stats');
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Users', value: stats.total, icon: <FiUsers />, color: 'bg-blue-500/10 text-blue-400' },
        { label: 'Pending Approvals', value: stats.pending, icon: <FiClock />, color: 'bg-ethiopia-yellow/10 text-ethiopia-yellow' },
        { label: 'Active Professionals', value: stats.active, icon: <FiCheckCircle />, color: 'bg-ethiopia-green/10 text-ethiopia-green' },
        { label: 'Rejected', value: stats.rejected, icon: <FiShield />, color: 'bg-ethiopia-red/10 text-ethiopia-red' },
    ];

    return (
        <MainLayout>
            <div className="p-8 max-w-7xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-black text-white uppercase tracking-tighter flex items-center">
                        <FiBarChart2 className="mr-3 text-ethiopia-green" />
                        Admin Control Panel
                    </h1>
                    <p className="text-gray-500 mt-2 font-medium">Platform overview and user verification center.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                    {statCards.map((card) => (
                        <div key={card.label} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                            <div className={`w-12 h-12 ${card.color} rounded-2xl flex items-center justify-center mb-4 border border-white/5`}>
                                {card.icon}
                            </div>
                            <div className="text-3xl font-black text-white mb-1">{card.value}</div>
                            <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{card.label}</div>
                        </div>
                    ))}
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
                    <div className="flex border-b border-white/10 bg-black/20">
                        {['pending', 'active', 'settings'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-8 py-5 text-xs font-black uppercase tracking-widest transition-all ${
                                    activeTab === tab 
                                    ? 'text-ethiopia-green border-b-2 border-ethiopia-green bg-white/5' 
                                    : 'text-gray-500 hover:text-white hover:bg-white/5'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="p-8">
                        {activeTab === 'pending' && <PendingUsers />}
                        {activeTab === 'active' && (
                            <div className="text-center py-20">
                                <p className="text-gray-500">Active user management coming soon.</p>
                            </div>
                        )}
                        {activeTab === 'settings' && (
                            <div className="text-center py-20">
                                <p className="text-gray-500">System settings coming soon.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default AdminDashboard;
