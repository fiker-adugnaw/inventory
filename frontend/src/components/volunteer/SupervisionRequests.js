import React from 'react';
import { FiUserCheck, FiUserPlus, FiClock, FiXCircle } from 'react-icons/fi';

const SupervisionRequests = ({ requests = [], onApprove, onReject }) => {
    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Supervision Requests</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {requests.map((req, i) => (
                    <div key={`supervision-${req._id || i}`} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 16, 
                        padding: '14px', 
                        borderRadius: 12, 
                        border: '1px solid var(--border-color)',
                        background: '#fff' 
                    }}>
                        <div style={{ 
                            width: 36, 
                            height: 36, 
                            borderRadius: '50%', 
                            background: '#F0F4FF', 
                            color: 'var(--primary-blue)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            fontSize: 16,
                            fontWeight: 800
                        }}>
                            {req.representativeName?.[0] || 'R'}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 700 }}>{req.representativeName}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Requested: {req.requestDate}</div>
                        </div>
                        <div style={{ display: 'flex', gap: 6 }}>
                            <button 
                                className="btn btn-primary" 
                                style={{ fontSize: 11, padding: '4px 10px', background: 'var(--success-green)', gap: 4 }}
                                onClick={() => onApprove(req._id)}
                            >
                                <FiUserCheck size={12} /> Approve
                            </button>
                            <button 
                                className="btn" 
                                style={{ fontSize: 11, padding: '4px 10px', color: 'var(--danger-red)', border: '1px solid var(--danger-red)', background: '#fff', gap: 4 }}
                                onClick={() => onReject(req._id)}
                            >
                                <FiXCircle size={12} /> Ignore
                            </button>
                        </div>
                    </div>
                ))}
                {requests.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 13 }}>
                        No pending supervision requests.
                    </div>
                )}
            </div>
        </div>
    );
};

export default SupervisionRequests;
