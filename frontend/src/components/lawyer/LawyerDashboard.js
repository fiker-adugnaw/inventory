import React from 'react';
import DashboardStats from '../dashboard/DashboardStats';
import RecentActivity from '../dashboard/RecentActivity';
import UpcomingAppointments from '../dashboard/UpcomingAppointments';
import { FiClock, FiCheckCircle, FiFileText, FiCalendar, FiMessageSquare, FiUpload } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const LawyerDashboard = ({ stats = {}, activities = [], appointments = [] }) => {
    const navigate = useNavigate();
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Lawyer <span>Dashboard</span></h2>
                <div style={{ display: 'flex', gap: 12 }}>
                    <div className="status-badge status-active">
                        <FiCheckCircle size={12} /> Verified Profile
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <DashboardStats stats={stats} />

            <div className="card" style={{ marginBottom: 24, padding: 24 }}>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Quick Actions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('/case-management')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiCalendar /> View Appointments
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('/profile')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiClock /> Update Availability
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => toast.info('Client messaging coming soon')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiMessageSquare /> Respond to Client
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('/document-analyzer')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiFileText /> View Documents
                    </button>
                </div>
            </div>

            <div className="grid-2">
                {/* Upcoming Schedule */}
                <UpcomingAppointments appointments={appointments} />

                {/* Recent Activity */}
                <RecentActivity activities={activities} />
            </div>

            {/* Pro Bono Summary - Specific to this app */}
            <div className="card" style={{ marginTop: 24, background: 'linear-gradient(135deg, var(--space-black), #121212)', borderLeft: '4px solid var(--success-green)', boxShadow: '0 0 15px rgba(0, 255, 159, 0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 4, color: 'var(--success-green)', textShadow: '0 0 5px rgba(0,255,159,0.3)' }}>Pro-Bono Impact</h3>
                        <p style={{ color: 'var(--silver-gray)', fontSize: 14, opacity: 0.8 }}>You have provided 12 hours of free legal aid this month!</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--success-green)' }}>12 / 20</div>
                        <div style={{ fontSize: 11, opacity: 0.6, textTransform: 'uppercase', letterSpacing: 1, color: 'var(--silver-gray)' }}>Monthly Goal (Hours)</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LawyerDashboard;
