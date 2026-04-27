import React from 'react';
import VolunteerDashboard from './VolunteerDashboard';
import { FiAlertCircle, FiMessageSquare, FiBookOpen } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const AdvisorDashboard = ({ stats = {}, alerts = [], sessions = [], onViewSessions, onReply }) => {
    const navigate = useNavigate();
    return (
        <div>
            <VolunteerDashboard 
                stats={stats} 
                sessions={sessions} 
                onViewSessions={onViewSessions}
            />

            <div className="grid-2" style={{ marginTop: 24 }}>
                {/* Pending Advice Requests */}
                <div className="card">
                    <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Pending Advice Requests</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {alerts.map((alert, i) => (
                            <div key={`alert-${alert.id || i}`} style={{ display: 'flex', gap: 12, paddingBottom: 12, borderBottom: '1px solid var(--border-color)' }}>
                                <div style={{ color: 'var(--warning-yellow)' }}><FiAlertCircle /></div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: 13, fontWeight: 700 }}>{alert.title}</div>
                                    <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{alert.time} · {alert.clientName}</div>
                                </div>
                                <button className="btn btn-outline" onClick={onReply} style={{ fontSize: 11, padding: '4px 8px' }}>Reply</button>
                            </div>
                        ))}
                        {alerts.length === 0 && (
                            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>No pending requests.</p>
                        )}
                    </div>
                </div>

                {/* Supervision & Knowledge Base */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="card" style={{ background: '#F0F9FF', border: '1px solid #BAE6FD' }}>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <FiBookOpen size={24} color="#0284C7" />
                            <div>
                                <h4 style={{ fontWeight: 700, fontSize: 15, color: '#0369A1' }}>Advisor Resource Hub</h4>
                                <p style={{ fontSize: 12, color: '#075985', marginTop: 4 }}>Access the latest Ethiopian legal codes and advisor guidelines.</p>
                                <button 
                                    className="btn" 
                                    onClick={() => navigate('/document-analyzer')}
                                    style={{ background: '#0284C7', color: '#fff', fontSize: 11, marginTop: 12, padding: '6px 12px' }}
                                >
                                    Open Hub
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdvisorDashboard;
