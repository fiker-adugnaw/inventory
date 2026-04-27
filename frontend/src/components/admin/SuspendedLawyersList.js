import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';
import { FiRefreshCw, FiCheckCircle, FiPause } from 'react-icons/fi';

const StatusBadge = ({ status }) => {
    const map = {
        SUSPENDED: { label: 'Suspended', bg: '#FCE4EC', color: '#880E4F' },
        VERIFIED:  { label: 'Verified', bg: '#E8F5E9', color: '#2E7D32' },
    };
    const s = map[status] || { label: status, bg: '#F5F5F5', color: '#666' };
    return <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: s.bg, color: s.color }}>{s.label}</span>;
};

const SuspendedLawyersList = () => {
    const [lawyers, setLawyers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionId, setActionId] = useState(null);
    const [notes, setNotes] = useState('');
    const [expandedId, setExpandedId] = useState(null);

    const fetchSuspended = async () => {
        setLoading(true);
        try {
            const res = await adminService.getPendingLawyers({ status: 'SUSPENDED', limit: 50 });
            setLawyers(res.data?.lawyers || []);
        } catch { toast.error('Failed to load suspended lawyers'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchSuspended(); }, []);

    const handleReinstate = async (lawyerId) => {
        try {
            setActionId(lawyerId);
            await adminService.reinstateLawyer(lawyerId, notes);
            toast.success('Lawyer reinstated ✅');
            setExpandedId(null);
            setNotes('');
            await fetchSuspended();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to reinstate');
        } finally { setActionId(null); }
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>⛔ Suspended Lawyers</h3>
                <button onClick={fetchSuspended}
                    style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                    <FiRefreshCw size={13} className={loading ? 'spin' : ''} /> Refresh
                </button>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: 40 }}><FiRefreshCw className="spin" size={28} /></div>
            ) : lawyers.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                    <FiCheckCircle size={40} style={{ marginBottom: 10, opacity: 0.4 }} />
                    <div>No suspended lawyers</div>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {lawyers.map(lawyer => {
                        const u = lawyer.userId || {};
                        const isExpanded = expandedId === lawyer._id;
                        return (
                            <div key={lawyer._id} style={{ border: '1px solid var(--border-color)', borderRadius: 12, overflow: 'hidden' }}>
                                {/* Row */}
                                <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                                        <div style={{ width: 42, height: 42, borderRadius: '50%', background: '#880E4F', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, flexShrink: 0 }}>
                                            {u.fullName?.[0] || '?'}
                                        </div>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontWeight: 700, fontSize: 14 }}>{u.fullName}</div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{lawyer.licenseNumber} • {u.email}</div>
                                            {lawyer.suspensionReason && (
                                                <div style={{ fontSize: 12, color: '#880E4F', marginTop: 2, fontStyle: 'italic' }}>
                                                    Reason: {lawyer.suspensionReason}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                                        {lawyer.suspendedAt && (
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'right' }}>
                                                <div>Suspended</div>
                                                <div>{new Date(lawyer.suspendedAt).toLocaleDateString()}</div>
                                            </div>
                                        )}
                                        <StatusBadge status="SUSPENDED" />
                                        <button
                                            onClick={() => setExpandedId(isExpanded ? null : lawyer._id)}
                                            style={{ padding: '8px 16px', background: isExpanded ? '#37474F' : '#1565C0', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                                            {isExpanded ? 'Cancel' : 'Reinstate'}
                                        </button>
                                    </div>
                                </div>

                                {/* Reinstate form */}
                                {isExpanded && (
                                    <div style={{ padding: '0 18px 16px', borderTop: '1px solid var(--border-color)' }}>
                                        <div className="form-group" style={{ marginTop: 14, marginBottom: 12 }}>
                                            <label className="form-label" style={{ fontSize: 12 }}>Reinstatement Notes (optional)</label>
                                            <textarea className="form-input" rows={2} value={notes} onChange={e => setNotes(e.target.value)}
                                                placeholder="Reason for reinstatement..." style={{ resize: 'none', fontSize: 13 }} />
                                        </div>
                                        <button onClick={() => handleReinstate(lawyer._id)} disabled={actionId === lawyer._id}
                                            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 20px', background: '#2E7D32', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 800 }}>
                                            {actionId === lawyer._id ? <FiRefreshCw className="spin" /> : <FiCheckCircle />}
                                            Confirm Reinstatement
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

export default SuspendedLawyersList;
