import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import { FiBriefcase, FiUsers, FiClock, FiCheckCircle } from 'react-icons/fi';

const ProBonoDashboardPage = () => {
    return (
        <MainLayout>
            <div className="p-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-black text-white uppercase tracking-tight">Pro Bono Dashboard</h1>
                    <p className="text-gray-500">Managing your social impact cases.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <FiBriefcase className="text-ethiopia-green mb-2" size={24} />
                        <div className="text-2xl font-black text-white">4</div>
                        <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Active Cases</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <FiUsers className="text-blue-400 mb-2" size={24} />
                        <div className="text-2xl font-black text-white">12</div>
                        <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Total Clients</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <FiClock className="text-ethiopia-yellow mb-2" size={24} />
                        <div className="text-2xl font-black text-white">45</div>
                        <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Hours Donated</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                        <FiCheckCircle className="text-purple-400 mb-2" size={24} />
                        <div className="text-2xl font-black text-white">8</div>
                        <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">Cases Closed</div>
                    </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-20 text-center">
                    <FiBriefcase size={48} className="text-gray-700 mx-auto mb-4" />
                    <p className="text-gray-500">No active cases to display.</p>
                    <button className="mt-4 text-xs font-bold text-ethiopia-green hover:underline uppercase tracking-widest">Browse Opportunities</button>
                </div>
            </div>
        </MainLayout>
    );
};

export default ProBonoDashboardPage;
