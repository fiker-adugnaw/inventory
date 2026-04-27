import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import VolunteerDashboard from '../components/volunteer/VolunteerDashboard';
import AdvisorDashboard from '../components/volunteer/AdvisorDashboard';
import RepresentativeDashboard from '../components/volunteer/RepresentativeDashboard';
import { useAuth } from '../hooks/useAuth';

const MOCK_STATS = {
    totalSessions: 24,
    activeCases: 3,
    clientsHelped: 15,
    avgRating: 4.8
};

const MOCK_SESSIONS = [
    { id: 1, scheduledDate: '2026-03-23', client: { fullName: 'Dawit L.' }, caseType: 'Family Law', status: 'CONFIRMED' },
    { id: 2, scheduledDate: '2026-03-20', client: { fullName: 'Hanna M.' }, caseType: 'Employment', status: 'COMPLETED' }
];

const MOCK_ALERTS = [
    { id: 'al-1', title: 'New Advice Request', clientName: 'Biruk T.', time: '10 mins ago' },
    { id: 'al-2', title: 'Authorization Expiring', clientName: 'Admin', time: '2 days ago' }
];

const VolunteerDashboardPage = () => {
    const { user } = useAuth();
    const isAdvisor = user?.userType === 'VOLUNTEER_ADVISOR';

    const navigate = useNavigate();

    const handleAction = (action) => {
        if (action === 'Session View') navigate('/case-management');
        else if (action === 'Reply') navigate('/case-management');
        else console.log(`${action} sequence initiated...`);
    };

    return (
        <MainLayout>
            {isAdvisor ? (
                <AdvisorDashboard 
                    stats={MOCK_STATS} 
                    sessions={MOCK_SESSIONS} 
                    alerts={MOCK_ALERTS}
                    onViewSessions={() => handleAction('Session View')}
                    onReply={() => handleAction('Reply')}
                />
            ) : (
                <RepresentativeDashboard 
                    stats={MOCK_STATS}
                    sessions={MOCK_SESSIONS}
                    onViewSessions={() => handleAction('Session View')}
                    auth={{ status: 'AUTHORIZED', advisorName: 'Dr. Tadesse G.', validUntil: '2026-12-01' }}
                />
            )}
        </MainLayout>
    );
};

export default VolunteerDashboardPage;
