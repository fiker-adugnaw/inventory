import React from 'react';
import { FiFolder, FiCheckCircle, FiClock, FiAlertCircle, FiChevronRight } from 'react-icons/fi';
import { useNavigate, useLocation } from 'react-router-dom';

const CaseHistory = ({ cases = [] }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const getStatusColor = (status) => {
        switch (status) {
            case 'RESOLVED': return 'var(--success-green)';
            case 'ACTIVE': return 'var(--neon-cyan)';
            case 'PENDING': return 'var(--warning-yellow)';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>Case History</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {cases.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
                        No case history found.
                    </div>
                ) : (
                    cases.map((c, i) => (
                        <div key={i} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 16, 
                            padding: '16px', 
                            borderRadius: 12, 
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid var(--border-color)',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            cursor: 'pointer',
                            marginBottom: 2
                        }}
                        onClick={() => {
                            if (location.pathname !== '/case-management') {
                                navigate('/case-management');
                            }
                        }}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = getStatusColor(c.status); e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.boxShadow = `0 0 15px ${getStatusColor(c.status)}20`; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            <div style={{ 
                                width: 44, 
                                height: 44, 
                                borderRadius: 10, 
                                background: 'linear-gradient(135deg, var(--space-black), #1a1a1a)', 
                                color: getStatusColor(c.status), 
                                border: `1px solid ${getStatusColor(c.status)}40`,
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                flexShrink: 0,
                                fontSize: 20,
                                boxShadow: `0 0 10px ${getStatusColor(c.status)}20`
                            }}>
                                <FiFolder />
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 15, fontWeight: 800, color: 'white', letterSpacing: 0.5 }}>{c.caseTitle}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, letterSpacing: 0.5 }}>
                                    ADVOCATE: <span style={{ color: 'var(--silver-gray)', fontWeight: 700 }}>{c.lawyerName}</span> · SYNC: {c.lastUpdate}
                                </div>
                            </div>
                            <div style={{ textAlign: 'right', display: 'flex', alignItems: 'center', gap: 12 }}>
                                <span style={{ 
                                    background: `${getStatusColor(c.status)}15`, 
                                    color: getStatusColor(c.status), 
                                    padding: '5px 12px', 
                                    borderRadius: 20, 
                                    fontSize: 10, 
                                    fontWeight: 900,
                                    whiteSpace: 'nowrap',
                                    border: `1px solid ${getStatusColor(c.status)}30`,
                                    textTransform: 'uppercase',
                                    letterSpacing: 1
                                }}>
                                    {c.status}
                                </span>
                                <FiChevronRight color="var(--text-muted)" />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CaseHistory;
