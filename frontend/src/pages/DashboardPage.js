import React from 'react';
import { useAuth } from '../hooks/useAuth';
import ClientDashboardPage from './ClientDashboardPage';
import LawyerDashboardPage from './LawyerDashboardPage';
import VolunteerDashboardPage from './VolunteerDashboardPage';
import AdminPage from './AdminPage';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage = () => {
    const { user, loading } = useAuth();

    if (loading) return <LoadingSpinner fullPage />;

    switch (user?.userType) {
        case 'CLIENT':
            return <ClientDashboardPage />;
        case 'LAWYER':
            return <LawyerDashboardPage />;
        case 'VOLUNTEER_ADVISOR':
        case 'VOLUNTEER_REPRESENTATIVE':
            return <VolunteerDashboardPage />;
        case 'ADMIN':
            return <AdminPage />;
        default:
            return <ClientDashboardPage />; // Default to client if unknown
    }
};

export default DashboardPage;
