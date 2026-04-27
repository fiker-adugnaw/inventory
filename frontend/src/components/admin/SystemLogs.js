import React, { useState } from 'react';
import { FiSearch, FiAlertCircle, FiActivity, FiDownload } from 'react-icons/fi';

const SEVERITY_STYLES = {
    INFO: { bg: 'rgba(59,130,246,0.1)', color: 'var(--info-blue)' },
    WARNING: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning-yellow)' },
    ERROR: { bg: 'rgba(239,68,68,0.1)', color: 'var(--danger-red)' },
    CRITICAL: { bg: 'rgba(139,0,0,0.1)', color: '#8B0000' }
};

const SystemLogs = ({ logs = [], onExport }) => {
    const [search, setSearch] = useState('');
    const [severity, setSeverity] = useState('ALL');
    const [module, setModule] = useState('ALL');

    const filtered = logs.filter(l => {
        const matchSearch = l.action?.toLowerCase().includes(search.toLowerCase()) || l.description?.toLowerCase().includes(search.toLowerCase()) || l.userId?.email?.includes(search);
        const matchSeverity = severity === 'ALL' || l.severity === severity;
        const matchModule = module === 'ALL' || l.module === module;
        return matchSearch && matchSeverity && matchModule;
    });

    const modules = ['ALL', ...new Set(logs.map(l => l.module).filter(Boolean))];

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FiActivity />System Audit Logs</h3>
                {onExport && <button className="btn btn-outline" onClick={onExport} style={{ fontSize: 13, padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 6 }}><FiDownload size={14} />Export</button>}
            </div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: 180 }}>
                    <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className="form-input" placeholder="Search logs..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
                </div>
                <select className="form-input" value={severity} onChange={e => setSeverity(e.target.value)} style={{ width: 'auto' }}>
                    {['ALL', 'INFO', 'WARNING', 'ERROR', 'CRITICAL'].map(s => <option key={s}>{s}</option>)}
                </select>
                <select className="form-input" value={module} onChange={e => setModule(e.target.value)} style={{ width: 'auto' }}>
                    {modules.map(m => <option key={m}>{m}</option>)}
                </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 500, overflowY: 'auto' }}>
                {filtered.map((log, i) => {
                    const s = SEVERITY_STYLES[log.severity] || SEVERITY_STYLES.INFO;
                    return (
                        <div key={log._id || i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '10px 12px', borderRadius: 8, background: '#FAFBFC', fontSize: 13 }}>
                            <span style={{ ...s, padding: '2px 8px', borderRadius: 12, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}>{log.severity}</span>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', gap: 8, marginBottom: 2, flexWrap: 'wrap' }}>
                                    <span style={{ fontWeight: 600 }}>{log.action}</span>
                                    <span style={{ color: 'var(--text-muted)' }}>·</span>
                                    <span style={{ color: 'var(--primary-blue)', fontSize: 12 }}>{log.module}</span>
                                    {log.userId?.email && <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>by {log.userId.email}</span>}
                                </div>
                                {log.description && <div style={{ color: 'var(--text-secondary)' }}>{log.description}</div>}
                            </div>
                            <div style={{ color: 'var(--text-muted)', fontSize: 11, whiteSpace: 'nowrap', flexShrink: 0 }}>
                                {new Date(log.createdAt).toLocaleTimeString('en-ET', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                            </div>
                        </div>
                    );
                })}
                {filtered.length === 0 && <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)' }}>No logs found.</div>}
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', textAlign: 'right' }}>Showing {filtered.length} of {logs.length} log entries</div>
        </div>
    );
};

export default SystemLogs;
