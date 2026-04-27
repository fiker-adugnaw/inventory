import React from 'react';
import { FiHeart, FiUsers, FiClock, FiCheckCircle, FiInfo } from 'react-icons/fi';

const ProBonoCases = ({ cases = [] }) => {
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Pro-Bono <span>Cases</span></h2>
            </div>

            <div className="card" style={{ marginBottom: 24, background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <div style={{ 
                        width: 54, 
                        height: 54, 
                        borderRadius: '50%', 
                        background: 'var(--success-green)', 
                        color: '#fff', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        fontSize: 24,
                        flexShrink: 0
                    }}>
                        <FiHeart />
                    </div>
                    <div>
                        <h3 style={{ fontWeight: 800, fontSize: 18, color: 'var(--success-green)' }}>Making a Difference</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginTop: 4 }}>
                            You are currently managing <strong>{cases.length}</strong> pro-bono cases. Your contribution helps ensure access to justice for everyone in Ethiopia.
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cases.map((c, i) => (
                    <div key={i} className="card" style={{ borderLeft: '4px solid var(--success-green)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                            <div>
                                <h4 style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{c.clientName}</h4>
                                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.caseType} · Case ID: {c.caseNumber}</div>
                            </div>
                            <span className="status-badge status-active">Active Case</span>
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
                            {c.description || 'Legal assistance for family mediation and property rights dispute.'}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--border-color)' }}>
                            <div style={{ display: 'flex', gap: 16 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                                    <FiUsers size={14} /> Assigned: {c.assignedDate}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                                    <FiClock size={14} /> Est. {c.estimatedHours}h total
                                </div>
                            </div>
                            <button className="btn btn-outline" style={{ fontSize: 12, padding: '6px 12px' }}>View Case Details</button>
                        </div>
                    </div>
                ))}
                {cases.length === 0 && (
                    <div className="card" style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
                        <FiHeart size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
                        <p>No active pro-bono cases assigned to you.</p>
                        <button className="btn btn-primary" style={{ marginTop: 16 }}>Browse Requests</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProBonoCases;
