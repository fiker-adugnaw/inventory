import React, { useState } from 'react';
import { FiDownload, FiBarChart2, FiCalendar, FiLoader } from 'react-icons/fi';

const RANGES = [
    { label: 'Last 7 days', value: '7d' },
    { label: 'Last 30 days', value: '30d' },
    { label: 'Last 3 months', value: '90d' },
    { label: 'Last year', value: '365d' }
];

const AuditReports = ({ onExport, summary = {} }) => {
    const [range, setRange] = useState('30d');
    const [type, setType] = useState('ALL');
    const [exporting, setExporting] = useState(false);

    const handleExport = async () => {
        setExporting(true);
        try { await onExport?.({ range, type }); } finally { setExporting(false); }
    };

    const statItems = [
        { label: 'Total Events', value: summary.total || 0, color: 'var(--primary-blue)' },
        { label: 'Errors', value: summary.errors || 0, color: 'var(--danger-red)' },
        { label: 'Security Alerts', value: summary.securityAlerts || 0, color: '#8B5CF6' },
        { label: 'AI Queries', value: summary.aiQueries || 0, color: 'var(--success-green)' },
    ];

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FiBarChart2 />Audit Reports</h3>
                <div style={{ display: 'flex', gap: 10 }}>
                    <select className="form-input" value={range} onChange={e => setRange(e.target.value)} style={{ width: 'auto', fontSize: 13, padding: '7px 12px' }}>
                        {RANGES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                    <button className="btn btn-primary" onClick={handleExport} disabled={exporting} style={{ fontSize: 13, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                        {exporting ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : <FiDownload size={14} />}
                        Export CSV
                    </button>
                </div>
            </div>
            <div className="grid-4" style={{ marginBottom: 20 }}>
                {statItems.map(s => (
                    <div key={s.label} style={{ padding: 16, borderRadius: 10, border: '1px solid var(--border-color)', textAlign: 'center' }}>
                        <div style={{ fontSize: 26, fontWeight: 800, color: s.color }}>{s.value.toLocaleString()}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                    </div>
                ))}
            </div>
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)', border: '1px dashed var(--border-color)', borderRadius: 10, fontSize: 14 }}>
                <FiBarChart2 size={32} style={{ marginBottom: 8, opacity: 0.3 }} />
                <div>Chart visualization requires analytics integration (Chart.js / Recharts)</div>
            </div>
        </div>
    );
};

export default AuditReports;
