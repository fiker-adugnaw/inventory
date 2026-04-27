import React from 'react';
import { FiUsers, FiCalendar, FiCheckCircle, FiClock, FiActivity } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const StatCard = ({ icon, label, value, color, path }) => {
    const navigate = useNavigate();

    return (
        <div
            className="card"
            onClick={() => {
                if (path) {
                    navigate(path);
                }
            }}
            style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                borderLeft: `4px solid ${color}`,
                cursor: path ? 'pointer' : 'default'
            }}
        >
            <div
                style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 24,
                    boxShadow: `0 0 10px ${color}33`
                }}
            >
                {icon}
            </div>
            <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'white' }}>
                    {value}
                </div>
                <div
                    style={{
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px'
                    }}
                >
                    {label}
                </div>
            </div>
        </div>
    );
};

const DashboardStats = ({ stats = {} }) => {
    const { user } = useAuth();

    const getStats = () => {
        if (user?.userType === 'LAWYER') {
            return [
                { icon: <FiCalendar />, label: 'Total Consultations', value: stats.totalConsultations || 0, color: 'var(--primary-blue)', path: '/appointments' },
                { icon: <FiUsers />, label: 'Active Clients', value: stats.activeClients || 0, color: 'var(--success-green)', path: '/case-management' },
                { icon: <FiClock />, label: 'Upcoming Sessions', value: stats.upcomingSessions || 0, color: 'var(--warning-yellow)', path: '/appointments' },
                { icon: <FiActivity />, label: 'Profile Views', value: stats.profileViews || 0, color: '#8B5CF6', path: '/profile' }
            ];
        }

        return [
            { icon: <FiCalendar />, label: 'Appointments', value: stats.totalAppointments || 0, color: 'var(--primary-blue)', path: '/appointments' },
            { icon: <FiCheckCircle />, label: 'Cases Resolved', value: stats.casesResolved || 0, color: 'var(--success-green)', path: '/case-management?filter=resolved' },
            { icon: <FiUsers />, label: 'Lawyers Contacted', value: stats.lawyersContacted || 0, color: 'var(--warning-yellow)', path: '/appointments' },
            { icon: <FiActivity />, label: 'AI Consultations', value: stats.aiConsultations || 0, color: '#8B5CF6', path: '/ai-consultations?history=true' }
        ];
    };

    return (
        <div className="grid-4" style={{ marginBottom: 24 }}>
            {getStats().map((s, i) => (
                <StatCard key={i} {...s} />
            ))}
        </div>
    );
};

export default DashboardStats;