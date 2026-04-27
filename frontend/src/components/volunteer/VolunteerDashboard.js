import React from 'react';
import { FiUsers, FiCalendar, FiStar, FiMessageSquare, FiList, FiCheckCircle } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const VolunteerDashboard = ({ stats = {}, sessions = [], onViewSessions, onAcceptCase }) => {
    const { user } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const isAdvisor = user?.userType === 'VOLUNTEER_ADVISOR';

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">
                    {t('volunteer.dashboard_title', { role: isAdvisor ? t('volunteer.advisor') : t('volunteer.representative') })}
                </h2>
            </div>

            {/* Stats row */}
            <div className="grid-4" style={{ marginBottom: 24 }}>
                {[
                    { label: t('volunteer.sessions_conducted'), value: stats.totalSessions || 0, icon: <FiCalendar />, color: 'var(--primary-blue)' },
                    { label: t('volunteer.active_cases'), value: stats.activeCases || 0, icon: <FiUsers />, color: 'var(--success-green)' },
                    { label: t('volunteer.clients_helped'), value: stats.clientsHelped || 0, icon: <FiUsers />, color: '#8B5CF6' },
                    { label: t('volunteer.avg_rating'), value: stats.avgRating?.toFixed(1) || '—', icon: <FiStar />, color: '#FBBF24' }
                ].map((s, i) => (
                    <div key={`vd-stat-${i}`} className="card" style={{ textAlign: 'center' }}>
                        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}18`, color: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, margin: '0 auto 10px' }}>{s.icon}</div>
                        <div style={{ fontSize: 24, fontWeight: 800 }}>{s.value}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
                    </div>
                ))}
            </div>

            <div className="card" style={{ marginBottom: 24, padding: 24 }}>
                <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 16 }}>{t('common.actions')}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
                    <button type="button" className="btn btn-outline" onClick={() => toast.info('Advisory requests feature in development')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiList /> {t('volunteer.view_advisory_requests')}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => toast.info('Client messaging coming soon')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiMessageSquare /> {t('volunteer.respond_to_client')}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => navigate('/profile')} style={{ justifyContent: 'center', gap: 8 }}>
                        <FiCheckCircle /> {t('volunteer.update_status')}
                    </button>
                </div>
            </div>

            {/* Recent sessions */}
            <div className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h3 style={{ fontWeight: 700 }}>{t('volunteer.recent_sessions')}</h3>
                    <button className="btn btn-outline" onClick={onViewSessions} style={{ fontSize: 13, padding: '7px 14px' }}>{t('common.view_all')}</button>
                </div>
                {sessions.length === 0 && <div style={{ textAlign: 'center', padding: 24, color: 'var(--text-muted)', fontSize: 14 }}>{t('volunteer.no_sessions')}</div>}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {sessions.slice(0, 5).map((s, i) => (
                        <div key={`vd-session-${s._id || s.id || i}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--border-color)' }}>
                            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--primary-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{s.client?.fullName?.[0] || '?'}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600, fontSize: 14 }}>{s.client?.fullName}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.caseType} · {new Date(s.scheduledDate).toLocaleDateString()}</div>
                            </div>
                            <span className={`status-badge ${s.status === 'COMPLETED' ? 'status-active' : 'status-pending'}`}>{s.status}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default VolunteerDashboard;
