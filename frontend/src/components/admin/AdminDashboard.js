import React from 'react';
import { FiUsers, FiUserCheck, FiCalendar, FiMessageSquare, FiTrendingUp, FiActivity, FiShield, FiFileText } from 'react-icons/fi';

const StatCard = ({ icon, label, value, change, color }) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, fontSize: 20 }}>{icon}</div>
            {change !== undefined && (
                <span style={{ fontSize: 12, fontWeight: 600, color: change >= 0 ? 'var(--success-green)' : 'var(--danger-red)', background: change >= 0 ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', padding: '2px 8px', borderRadius: 12 }}>
                    {change >= 0 ? '+' : ''}{change}%
                </span>
            )}
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)' }}>{value ?? 0}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</div>
    </div>
);

const AdminDashboard = ({ stats = {}, setActiveTab }) => {
    const { users = {}, content = {}, pending = {}, today = {} } = stats || {};

    const cards = [
        { icon: <FiUsers />, label: 'Total Users', value: users.total, color: 'var(--primary-blue)' },
        { icon: <FiUserCheck />, label: 'Verified Lawyers', value: users.lawyers, color: 'var(--success-green)' },
        { icon: <FiCalendar />, label: 'Appointments (Today)', value: today.appointments, color: 'var(--warning-yellow)' },
        { icon: <FiActivity />, label: 'Pending Approvals', value: pending.approvals, color: '#8B5CF6' },
        { icon: <FiMessageSquare />, label: 'Forum Posts', value: content.forumPosts, color: 'var(--info-blue)' },
        { icon: <FiTrendingUp />, label: 'Pending Moderation', value: pending.forumPosts, color: 'var(--danger-red)' },
    ];

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Admin <span>Overview</span></h2>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{new Date().toLocaleDateString('en-ET', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
            <div className="grid-3" style={{ marginBottom: 28 }}>
                {cards.map(c => <StatCard key={c.label} {...c} />)}
            </div>
            
            <div className="card" style={{ marginTop: 24, padding: 24 }}>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>Quick Actions</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveTab?.('LAWYERS')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiUserCheck /> Verify Lawyers
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveTab?.('VOLUNTEERS')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiActivity /> Pending Requests
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveTab?.('USERS')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiUsers /> Manage Users
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveTab?.('LOGS')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiFileText /> View Audit Logs
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveTab?.('FORUM')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiShield /> Moderate Forum
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
