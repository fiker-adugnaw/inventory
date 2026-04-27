import React from 'react';
import { FiAlertCircle, FiCheckCircle, FiClock, FiFileText } from 'react-icons/fi';

const AuthorizationStatus = ({ status = 'PENDING', advisorName, validUntil }) => {
    const getStatusInfo = () => {
        switch (status) {
            case 'AUTHORIZED': return { icon: <FiCheckCircle />, color: 'var(--success-green)', text: 'Active Authorization' };
            case 'PENDING': return { icon: <FiClock />, color: 'var(--warning-yellow)', text: 'Pending Supervision' };
            case 'EXPIRED': return { icon: <FiAlertCircle />, color: 'var(--danger-red)', text: 'Authorization Expired' };
            default: return { icon: <FiAlertCircle />, color: 'var(--text-muted)', text: 'No Authorization' };
        }
    };

    const info = getStatusInfo();

    return (
        <div className="card" style={{ borderLeft: `4px solid ${info.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ color: info.color, fontSize: 24 }}>{info.icon}</div>
                    <div>
                        <h4 style={{ fontWeight: 800, color: info.color }}>{info.text}</h4>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                            Status: {status}
                        </div>
                    </div>
                </div>
            </div>

            {status === 'AUTHORIZED' && (
                <div style={{ marginTop: 16, background: '#F8FAFF', padding: 12, borderRadius: 8, fontSize: 13 }}>
                    <p style={{ color: 'var(--text-primary)' }}><strong>Supervising Advisor:</strong> {advisorName || 'Senior Legal Advisor'}</p>
                    <p style={{ color: 'var(--text-muted)', marginTop: 4 }}>Valid Until: {validUntil || '2026-12-31'}</p>
                </div>
            )}

            {status === 'PENDING' && (
                <div style={{ marginTop: 16, fontSize: 13, background: 'rgba(245,158,11,0.05)', color: '#92400E', padding: 12, borderRadius: 8, display: 'flex', gap: 10 }}>
                    <FiInfo size={16} />
                    <p>Your request for supervision is awaiting advisor approval. You cannot accept cases until authorized.</p>
                </div>
            )}
        </div>
    );
};

const FiInfo = ({ size }) => <span style={{ fontSize: size }}>ℹ️</span>;

export default AuthorizationStatus;
