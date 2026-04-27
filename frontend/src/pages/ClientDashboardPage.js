import React, { useState, useEffect } from 'react';
import MainLayout from '../components/layout/MainLayout';
import ClientDashboard from '../components/client/ClientDashboard';
import clientService from '../services/clientService';
import LoadingSpinner from '../components/common/LoadingSpinner';

const ClientDashboardPage = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const res = await clientService.getDashboard();
                setData(res.data);
            } catch (err) {
                console.error(err);
                setError('Failed to load dashboard data. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return (
        <MainLayout>
            <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-primary)]">
                <LoadingSpinner size="lg" />
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[var(--text-secondary)]">Loading Dashboard...</p>
            </div>
        </MainLayout>
    );

    if (error) return (
        <MainLayout>
            <div className="min-h-screen flex items-center justify-center p-8 bg-[var(--bg-primary)]">
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-10 max-w-md text-center rounded-lg shadow-sm">
                    <div className="w-16 h-16 bg-ethiopia-red/10 rounded-full flex items-center justify-center text-ethiopia-red text-2xl mx-auto mb-6">!</div>
                    <p className="text-[var(--text-primary)] font-bold mb-6">{error}</p>
                    <button 
                        onClick={() => window.location.reload()}
                        className="btn-primary w-full"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        </MainLayout>
    );

    return (
        <MainLayout>
            <div className="bg-[var(--bg-primary)] min-h-screen">
                <ClientDashboard data={data} />
            </div>
        </MainLayout>
    );
};

export default ClientDashboardPage;