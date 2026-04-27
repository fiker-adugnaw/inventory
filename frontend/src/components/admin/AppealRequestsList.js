import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';
import { FiRefreshCw, FiCheckCircle, FiXCircle, FiFileText } from 'react-icons/fi';

const ApealStatusBadge = ({ status }) => {
    const map = {
        PENDING:      { label: 'Pending', color: '#E65100', bg: '#FFF3E0' },
        UNDER_REVIEW: { label: 'Under Review', color: '#1565C0', bg: '#E3F2FD' },
        APPROVED:     { label: 'Approved ✓', color: '#2E7D32', bg: '#E8F5E9' },
        REJECTED:     { label: 'Rejected', color: '#C62828', bg: '#FFEBEE' },
    };
    const s = map[status] || { label: status, color: '#666', bg: '#F5F5F5' };
    return <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: s.bg, color: s.color }}>{s.label}</span>;
};

const AppealRequestsList = () => {
    const [appeals, setAppeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('PENDING');
    const [expandedId, setExpandedId] = useState(null);
    const [decision, setDecision] = useState('');
    const [adminResponse, setAdminResponse] = useState('');
    const [actionId, setActionId] = useState(null);

    const fetchAppeals = async () => {
        setLoading(true);
        try {
            const res = await adminService.getAppeals({ status: filterStatus });
            setAppeals(res.data?.appeals || []);
        } catch { toast.error('Failed to load appeals'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchAppeals(); }, [filterStatus]);

    const handleResolve = async (appealId) => {
        if (!decision) return toast.warning('Please select a decision');
        if (!adminResponse.trim()) return toast.warning('Admin response is required');

        setActionId(appealId);
        try {
            await adminService.resolveAppeal(appealId, { decision, adminResponse: adminResponse.trim() });
            toast.success(`Appeal ${decision.toLowerCase()} successfully`);
            setExpandedId(null);
            setDecision('');
            setAdminResponse('');
            await fetchAppeals();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to resolve appeal');
        } finally { setActionId(null); }
    };

    const daysSince = (date) => {
        if (!date) return '—';
        const diff = Math.floor((Date.now() - new Date(date)) / (1000 * 60 * 60 * 24));
        return diff === 0 ? 'Today' : `${diff}d ago`;
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>⚖️ Lawyer Appeal Requests</h3>
                <div style={{ display: 'flex', gap: 10 }}>
                    <select className="form-input" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}
                        style={{ height: 36, fontSize: 13, width: 140 }}>
                        <option value="PENDING">Pending</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="APPROVED">Approved</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="ALL">All</option>
                    </select>
                    <button onClick={fetchAppeals}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                        <FiRefreshCw size={13} className={loading ? 'spin' : ''} /> Refresh
                    </button>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: 40 }}><FiRefreshCw className="spin" size={28} /></div>
            ) : appeals.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                    <FiCheckCircle size={40} style={{ marginBottom: 10, opacity: 0.4 }} />
                    <div>No {filterStatus.toLowerCase()} appeals</div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {appeals.map(appeal => {
                        const u = appeal.userId || {};
                        const isExpanded = expandedId === appeal._id;
                        return (
                            <div key={appeal._id} style={{ border: '1px solid var(--border-color)', borderRadius: 12, overflow: 'hidden' }}>
                                {/* Row */}
                                <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                                        <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#1565C0', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
                                            {u.fullName?.[0] || '?'}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 700, fontSize: 14 }}>{u.fullName}</div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                                                Appeal: "{appeal.appealReason?.substring(0, 80)}{appeal.appealReason?.length > 80 ? '...' : ''}"
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'right' }}>
                                            <div>{daysSince(appeal.submittedAt)}</div>
                                            {appeal.supportingDocuments?.length > 0 && (
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                                    <FiFileText size={10} />
                                                    {appeal.supportingDocuments.length} docs
                                                </div>
                                            )}
                                        </div>
                                        <ApealStatusBadge status={appeal.status} />
                                        {['PENDING', 'UNDER_REVIEW'].includes(appeal.status) && (
                                            <button
                                                onClick={() => { setExpandedId(isExpanded ? null : appeal._id); setDecision(''); setAdminResponse(''); }}
                                                style={{ padding: '8px 14px', background: isExpanded ? '#37474F' : '#1565C0', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                                                {isExpanded ? 'Cancel' : 'Review'}
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Expand: full appeal content + resolve form */}
                                {isExpanded && (
                                    <div style={{ padding: '0 18px 18px', borderTop: '1px solid var(--border-color)' }}>
                                        <div style={{ marginTop: 14, marginBottom: 12, padding: 14, background: 'rgba(255,255,255,0.02)', borderRadius: 10, fontSize: 13 }}>
                                            <div style={{ fontWeight: 700, marginBottom: 6, fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Appeal Reason</div>
                                            <p style={{ margin: 0, lineHeight: 1.6 }}>{appeal.appealReason}</p>
                                            {appeal.additionalNotes && (
                                                <>
                                                    <div style={{ fontWeight: 700, margin: '10px 0 4px', fontSize: 12, textTransform: 'uppercase', color: 'var(--text-muted)' }}>Additional Notes</div>
                                                    <p style={{ margin: 0, lineHeight: 1.6 }}>{appeal.additionalNotes}</p>
                                                </>
                                            )}
                                        </div>

                                        {/* Decision */}
                                        <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                                            {['APPROVED', 'REJECTED'].map(d => (
                                                <button key={d} onClick={() => setDecision(d)}
                                                    style={{
                                                        flex: 1, padding: '10px', border: `2px solid ${decision === d ? (d === 'APPROVED' ? '#2E7D32' : '#C62828') : 'var(--border-color)'}`,
                                                        borderRadius: 10, background: decision === d ? (d === 'APPROVED' ? 'rgba(46,125,50,0.15)' : 'rgba(198,40,40,0.15)') : 'transparent',
                                                        color: d === 'APPROVED' ? '#2E7D32' : '#C62828', cursor: 'pointer', fontWeight: 700, fontSize: 13,
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                                                    }}>
                                                    {d === 'APPROVED' ? <FiCheckCircle /> : <FiXCircle />} {d === 'APPROVED' ? 'Approve Appeal (Reinstate)' : 'Reject Appeal'}
                                                </button>
                                            ))}
                                        </div>

                                        <div className="form-group" style={{ marginBottom: 12 }}>
                                            <label className="form-label" style={{ fontSize: 12 }}>Admin Response <span style={{ color: 'var(--danger-red)' }}>*</span></label>
                                            <textarea className="form-input" rows={3} value={adminResponse} onChange={e => setAdminResponse(e.target.value)}
                                                placeholder="Explain the decision to the lawyer..." style={{ resize: 'none', fontSize: 13 }} />
                                        </div>

                                        <button onClick={() => handleResolve(appeal._id)} disabled={actionId === appeal._id || !decision}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 8, padding: '10px 24px',
                                                background: decision === 'APPROVED' ? '#2E7D32' : decision === 'REJECTED' ? '#C62828' : 'var(--primary-blue)',
                                                color: '#fff', border: 'none', borderRadius: 10, cursor: !decision ? 'not-allowed' : 'pointer', fontWeight: 800, opacity: !decision ? 0.6 : 1
                                            }}>
                                            {actionId === appeal._id ? <FiRefreshCw className="spin" /> : null}
                                            Submit Decision
                                        </button>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default AppealRequestsList;
