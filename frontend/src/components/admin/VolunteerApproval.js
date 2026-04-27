import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';
import { FiCheck, FiX, FiEye, FiRefreshCw, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';

const VolunteerDetailModal = ({ volunteerId, onClose, onAction }) => {
    const [volunteer, setVolunteer] = useState(null);
    const [referenceRecord, setReferenceRecord] = useState(null);
    const [matchStatus, setMatchStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [notes, setNotes] = useState('');
    const [rejectReason, setRejectReason] = useState('');
    const [activeAction, setActiveAction] = useState(null); // 'approve'|'reject'

    useEffect(() => {
        (async () => {
            try {
                const res = await adminService.getVolunteerDetail(volunteerId);
                setVolunteer(res.data.volunteer);
                setReferenceRecord(res.data.referenceRecord);
                setMatchStatus(res.data.matchStatus);
            } catch { toast.error('Failed to load volunteer details'); onClose(); }
            finally { setLoading(false); }
        })();
    }, [volunteerId, onClose]);

    const handleAction = async () => {
        setActionLoading(true);
        try {
            if (activeAction === 'approve') {
                await adminService.approveVolunteer(volunteerId, { status: 'APPROVED', notes });
                toast.success('Volunteer approved ✅');
            } else if (activeAction === 'reject') {
                if (!rejectReason) return toast.warning('Rejection reason is required');
                await adminService.approveVolunteer(volunteerId, { status: 'REJECTED', reason: rejectReason, notes });
                toast.success('Volunteer rejected');
            }
            onAction();
            onClose();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Action failed');
        } finally { setActionLoading(false); }
    };

    if (loading) return (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 8888, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiRefreshCw className="spin" size={40} color="var(--neon-cyan)" />
        </div>
    );

    if (!volunteer) return null;
    const user = volunteer.userId || {};

    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 8000,
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
        }}>
            <div style={{
                background: 'var(--card-bg)', border: '1px solid var(--border-color)',
                borderRadius: 16, width: '100%', maxWidth: 720, maxHeight: '90vh',
                overflow: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
            }}>
                {/* Modal Header */}
                <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>🤝 {user.fullName}</h3>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                            {volunteer.volunteerType} • {volunteer.status}
                        </div>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: 'var(--text-muted)' }}>✕</button>
                </div>

                <div style={{ padding: 24 }}>
                    {/* Database Match Section */}
                    {matchStatus && (
                        <div style={{ marginBottom: 20, background: matchStatus.isMatch ? 'rgba(46, 125, 50, 0.1)' : 'rgba(198, 40, 40, 0.1)', padding: 16, borderRadius: 12, border: `1px solid ${matchStatus.isMatch ? '#2E7D32' : '#C62828'}` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                                {matchStatus.isMatch ? <FiCheckCircle size={18} color="#2E7D32" /> : <FiAlertTriangle size={18} color="#C62828" />}
                                <span style={{ fontWeight: 800, color: matchStatus.isMatch ? '#2E7D32' : '#C62828', fontSize: 15 }}>
                                    {matchStatus.isMatch ? 'Database Match Verified' : 'Database Mismatch / Unverified'}
                                </span>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Submitted Info</div>
                                    <div style={{ fontSize: 13 }}><strong>Name:</strong> {user.fullName}</div>
                                    <div style={{ fontSize: 13 }}><strong>Student ID / Org:</strong> {volunteer.qualifications?.otherQualifications || volunteer.qualifications?.institution || 'N/A'}</div>
                                    <div style={{ fontSize: 13 }}><strong>Graduation Year:</strong> {volunteer.qualifications?.graduationYear || 'N/A'}</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Database Record</div>
                                    {referenceRecord ? (
                                        <>
                                            <div style={{ fontSize: 13, color: matchStatus.issues.some(i => i.includes('Name mismatch')) ? '#C62828' : 'inherit' }}>
                                                <strong>Name:</strong> {referenceRecord.fullName}
                                            </div>
                                            <div style={{ fontSize: 13 }}><strong>Student ID:</strong> {referenceRecord.studentId || 'N/A'}</div>
                                            <div style={{ fontSize: 13, color: referenceRecord.status !== 'ACTIVE' ? '#C62828' : 'inherit' }}>
                                                <strong>Status:</strong> {referenceRecord.status}
                                            </div>
                                        </>
                                    ) : (
                                        <div style={{ fontSize: 13, color: 'var(--text-muted)', fontStyle: 'italic' }}>No matching record found</div>
                                    )}
                                </div>
                            </div>
                            {!matchStatus.isMatch && matchStatus.issues.length > 0 && (
                                <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(198, 40, 40, 0.2)' }}>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: '#C62828', textTransform: 'uppercase', marginBottom: 4 }}>Issues Found:</div>
                                    <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, color: '#C62828' }}>
                                        {matchStatus.issues.map((issue, i) => <li key={i}>{issue}</li>)}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Action Panel */}
                    {!activeAction ? (
                        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', borderTop: '1px solid var(--border-color)', paddingTop: 18 }}>
                            <button onClick={() => setActiveAction('approve')}
                                style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#2E7D32', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                <FiCheck size={14} /> Approve
                            </button>
                            <button onClick={() => setActiveAction('reject')}
                                style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#C62828', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                <FiX size={14} /> Reject
                            </button>
                        </div>
                    ) : (
                        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: 18 }}>
                            <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 14, textTransform: 'capitalize' }}>
                                Confirm: {activeAction.toUpperCase()}
                            </div>

                            {activeAction === 'reject' && (
                                <div className="form-group" style={{ marginBottom: 12 }}>
                                    <label className="form-label" style={{ fontSize: 12 }}>Rejection Reason <span style={{ color: 'var(--danger-red)' }}>*</span></label>
                                    <textarea className="form-input" rows={3} value={rejectReason} onChange={e => setRejectReason(e.target.value)}
                                        placeholder="Explain why the application is rejected..." style={{ resize: 'none' }} />
                                </div>
                            )}

                            <div className="form-group" style={{ marginBottom: 14 }}>
                                <label className="form-label" style={{ fontSize: 12 }}>Notes (optional)</label>
                                <textarea className="form-input" rows={2} value={notes} onChange={e => setNotes(e.target.value)}
                                    placeholder="Internal admin notes..." style={{ resize: 'none' }} />
                            </div>

                            <div style={{ display: 'flex', gap: 10 }}>
                                <button onClick={() => setActiveAction(null)}
                                    style={{ padding: '10px 20px', background: 'none', border: '1px solid var(--border-color)', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}>
                                    Cancel
                                </button>
                                <button onClick={handleAction} disabled={actionLoading}
                                    style={{
                                        flex: 1, padding: '10px 20px', borderRadius: 10, border: 'none', cursor: actionLoading ? 'not-allowed' : 'pointer',
                                        fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                                        background: activeAction === 'approve' ? '#2E7D32' : '#C62828'
                                    }}>
                                    {actionLoading ? <FiRefreshCw className="spin" /> : null}
                                    Confirm {activeAction}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const VolunteerApproval = ({ requests = [], onRefresh }) => {
    const [selectedVolunteerId, setSelectedVolunteerId] = useState(null);

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 20 }}>🤝 Volunteer Verification Requests</h3>
            {requests.length === 0 && <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No pending volunteer applications</div>}
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {requests.map(req => (
                    <div key={req._id} style={{ border: '1px solid var(--border-color)', borderRadius: 10, overflow: 'hidden' }}>
                        <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#F59E0B', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                                    {req.userId?.fullName?.[0] || req.fullName?.[0] || '?'}
                                </div>
                                <div>
                                    <div style={{ fontWeight: 700 }}>{req.userId?.fullName || req.fullName || 'Unknown'}</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{req.userId?.email || req.email || 'No email'}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <span className="status-badge status-pending">{req.status || 'PENDING'}</span>
                                <button
                                    onClick={() => setSelectedVolunteerId(req._id)}
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: 6,
                                        padding: '6px 14px', background: 'var(--primary-blue)',
                                        color: '#fff', border: 'none', borderRadius: 8,
                                        cursor: 'pointer', fontWeight: 600, fontSize: 13
                                    }}>
                                    <FiEye size={13} /> Review
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {selectedVolunteerId && (
                <VolunteerDetailModal
                    volunteerId={selectedVolunteerId}
                    onClose={() => setSelectedVolunteerId(null)}
                    onAction={() => { setSelectedVolunteerId(null); onRefresh?.(); }}
                />
            )}
        </div>
    );
};

export default VolunteerApproval;
