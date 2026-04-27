import React from 'react';
import { FiAlertCircle, FiRefreshCw } from 'react-icons/fi';

const ErrorMessage = ({ message, onRetry, type = 'error' }) => {
    const styles = {
        error: { bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', color: 'var(--danger-red)', icon: '❌' },
        warning: { bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', color: 'var(--warning-yellow)', icon: '⚠️' },
        info: { bg: 'rgba(59,130,246,0.08)', border: 'rgba(59,130,246,0.2)', color: 'var(--info-blue)', icon: 'ℹ️' }
    };
    const s = styles[type] || styles.error;

    if (!message) return null;

    return (
        <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 18 }}>{s.icon}</span>
            <p style={{ fontSize: 14, color: s.color, margin: 0, flex: 1 }}>{message}</p>
            {onRetry && (
                <button onClick={onRetry} style={{ background: 'none', border: 'none', cursor: 'pointer', color: s.color, display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600 }}>
                    <FiRefreshCw size={13} /> Retry
                </button>
            )}
        </div>
    );
};

export default ErrorMessage;
