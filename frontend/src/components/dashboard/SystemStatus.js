import React from 'react';
import { FiCheckCircle, FiAlertCircle, FiDatabase, FiCpu, FiGlobe } from 'react-icons/fi';

const StatusItem = ({ icon, label, status, subtext }) => (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ color: status === 'Online' ? 'var(--neon-cyan)' : 'var(--danger-red)', fontSize: 20, filter: status === 'Online' ? 'drop-shadow(0 0 5px var(--neon-cyan-glow))' : 'none' }}>
            {icon}
        </div>
        <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: 'white', letterSpacing: 0.5, textTransform: 'uppercase' }}>{label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2, letterSpacing: 0.5 }}>{subtext}</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ 
                width: 6, 
                height: 6, 
                borderRadius: '50%', 
                background: status === 'Online' ? 'var(--neon-cyan)' : 'var(--danger-red)',
                boxShadow: status === 'Online' ? '0 0 8px var(--neon-cyan-glow)' : 'none'
            }}></span>
            <span style={{ fontSize: 11, fontWeight: 900, color: status === 'Online' ? 'var(--neon-cyan)' : 'var(--danger-red)', textTransform: 'uppercase', letterSpacing: 1 }}>
                {status}
            </span>
        </div>
    </div>
);

const SystemStatus = ({ status = {} }) => {
    return (
        <div className="card" style={{ borderTop: '4px solid var(--electric-purple)', boxShadow: '0 0 20px rgba(138, 43, 226, 0.1)' }}>
            <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 20, color: 'white', letterSpacing: 1, textTransform: 'uppercase' }}>System <span>Diagnostic</span></h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
                <StatusItem 
                    icon={<FiCpu />} 
                    label="AI Legal Engine" 
                    status={status.aiEngine || 'Online'} 
                    subtext="Gemini 1.5 Pro operational"
                />
                <StatusItem 
                    icon={<FiDatabase />} 
                    label="Database Connection" 
                    status={status.database || 'Online'} 
                    subtext="MongoDB Cluster (East Africa)"
                />
                <StatusItem 
                    icon={<FiGlobe />} 
                    label="Public API" 
                    status={status.api || 'Online'} 
                    subtext="Current latency: 45ms"
                />
                <StatusItem 
                    icon={<FiCheckCircle />} 
                    label="Sms Gateway" 
                    status={status.sms || 'Online'} 
                    subtext="Africa's Talking operational"
                />
            </div>
            <div style={{ marginTop: 16, fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
                Last updated: {new Date().toLocaleTimeString()}
            </div>
        </div>
    );
};

export default SystemStatus;
