import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { toast } from 'react-toastify';
import {
    FiCheck, FiX, FiEye, FiChevronDown, FiChevronUp, FiRefreshCw,
    FiSearch, FiFilter, FiDownload, FiAlertTriangle, FiClock,
    FiCheckCircle, FiXCircle, FiPause, FiExternalLink
} from 'react-icons/fi';

// ─── Status Badge ─────────────────────────────────────────────────────────────
const StatusBadge = ({ status }) => {
    const map = {
        PENDING_VERIFICATION: { label: 'Pending', bg: '#FFF3E0', color: '#E65100', border: '#FFCC80' },
        UNDER_REVIEW:        { label: 'Under Review', bg: '#E3F2FD', color: '#1565C0', border: '#90CAF9' },
        VERIFIED:            { label: 'Verified ✓', bg: '#E8F5E9', color: '#2E7D32', border: '#A5D6A7' },
        REJECTED:            { label: 'Rejected', bg: '#FFEBEE', color: '#C62828', border: '#FFCDD2' },
        SUSPENDED:           { label: 'Suspended', bg: '#FCE4EC', color: '#880E4F', border: '#F48FB1' },
        EXPIRED:             { label: 'Expired', bg: '#F3E5F5', color: '#6A1B9A', border: '#CE93D8' },
    };
    const s = map[status] || { label: status, bg: '#F5F5F5', color: '#666', border: '#CCC' };
    return (
        <span style={{
            padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700,
            background: s.bg, color: s.color, border: `1px solid ${s.border}`,
            letterSpacing: '0.03em'
        }}>{s.label}</span>
    );
};

// ─── Stats Bar ────────────────────────────────────────────────────────────────
const VerificationStatsBar = ({ stats }) => {
    if (!stats) return null;
    const items = [
        { label: 'Pending', value: stats.pendingCount, icon: <FiClock />, color: '#E65100' },
        { label: 'Under Review', value: stats.underReviewCount, icon: <FiEye />, color: '#1565C0' },
        { label: 'Reviewed Today', value: stats.reviewedToday, icon: <FiCheckCircle />, color: '#2E7D32' },
        { label: 'Approval Rate', value: stats.approvalRate, icon: <FiFilter />, color: 'var(--neon-cyan)' },
    ];
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 20 }}>
            {items.map(item => (
                <div key={item.label} style={{
                    background: 'var(--card-bg)', border: '1px solid var(--border-color)',
                    borderRadius: 12, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12
                }}>
                    <div style={{
                        width: 38, height: 38, borderRadius: 10, display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        background: `${item.color}18`, color: item.color, fontSize: 16
                    }}>{item.icon}</div>
                    <div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: item.color }}>{item.value}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{item.label}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};

// ─── Document Viewer Modal ────────────────────────────────────────────────────
const DocumentViewer = ({ docs, onClose }) => {
    const [current, setCurrent] = useState(0);
    if (!docs || docs.length === 0) return null;
    const doc = docs[current];
    const isPDF = doc.mimeType === 'application/pdf' || doc.documentUrl?.endsWith('.pdf');
    const baseUrl = process.env.REACT_APP_API_URL?.replace('/api/v1', '') || 'http://localhost:5000';
    const fullUrl = doc.documentUrl?.startsWith('http') ? doc.documentUrl : `${baseUrl}${doc.documentUrl}`;

    const typeLabels = {
        LICENSE_DOCUMENT: '📋 License Document',
        BAR_ASSOCIATION_ID: '🏛️ Bar Association ID',
        ADDITIONAL_CERTIFICATE: '📄 Certificate',
        PROFILE_PHOTO: '👤 Profile Photo',
        OTHER: '📁 Document'
    };

    return (
        <div style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 9999,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
        }}>
            {/* Header */}
            <div style={{
                width: '90%', maxWidth: 900, display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: 12
            }}>
                <div>
                    <span style={{ color: '#fff', fontWeight: 700, fontSize: 15 }}>
                        {typeLabels[doc.documentType] || doc.documentType}
                    </span>
                    {doc.originalName && <span style={{ color: '#aaa', fontSize: 12, marginLeft: 12 }}>{doc.originalName}</span>}
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    <a href={fullUrl} download target="_blank" rel="noopener noreferrer"
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: '#1A237E', color: '#fff', borderRadius: 8, fontSize: 12, textDecoration: 'none', fontWeight: 600 }}>
                        <FiDownload size={13} /> Download
                    </a>
                    <a href={fullUrl} target="_blank" rel="noopener noreferrer"
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: '#37474F', color: '#fff', borderRadius: 8, fontSize: 12, textDecoration: 'none', fontWeight: 600 }}>
                        <FiExternalLink size={13} /> Open
                    </a>
                    <button onClick={onClose}
                        style={{ padding: '6px 14px', background: '#C62828', color: '#fff', border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer' }}>
                        ✕ Close
                    </button>
                </div>
            </div>

            {/* Document viewer */}
            <div style={{ width: '90%', maxWidth: 900, height: '70vh', background: '#1a1a2e', borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
                {isPDF
                    ? <iframe src={fullUrl} title="document" style={{ width: '100%', height: '100%', border: 'none' }} />
                    : <img src={fullUrl} alt="document" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                }
            </div>

            {/* Document nav */}
            {docs.length > 1 && (
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    {docs.map((d, i) => (
                        <button key={i} onClick={() => setCurrent(i)}
                            style={{
                                padding: '6px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 600,
                                background: i === current ? '#1A237E' : '#37474F', color: '#fff'
                            }}>
                            {typeLabels[d.documentType]?.split(' ').slice(-1)[0] || `Doc ${i + 1}`}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Verification Detail Modal ─────────────────────────────────────────────────
const VerificationDetailModal = ({ lawyerId, onClose, onAction }) => {
    const [lawyer, setLawyer] = useState(null);
    const [referenceRecord, setReferenceRecord] = useState(null);
    const [matchStatus, setMatchStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [showDocs, setShowDocs] = useState(false);
    const [notes, setNotes] = useState('');
    const [rejectReason, setRejectReason] = useState('');
    const [suspendReason, setSuspendReason] = useState('');
    const [activeAction, setActiveAction] = useState(null); // 'approve'|'reject'|'suspend'|'review'

    useEffect(() => {
        (async () => {
            try {
                const res = await adminService.getLawyerDetail(lawyerId);
                setLawyer(res.data.lawyer);
                setReferenceRecord(res.data.referenceRecord);
                setMatchStatus(res.data.matchStatus);
            } catch { toast.error('Failed to load lawyer details'); onClose(); }
            finally { setLoading(false); }
        })();
    }, [lawyerId]);

    const handleAction = async () => {
        setActionLoading(true);
        try {
            if (activeAction === 'approve') {
                await adminService.verifyLawyer(lawyerId, { status: 'VERIFIED', notes });
                toast.success('Lawyer verified ✅');
            } else if (activeAction === 'review') {
                await adminService.verifyLawyer(lawyerId, { status: 'UNDER_REVIEW', notes });
                toast.success('Marked as Under Review');
            } else if (activeAction === 'reject') {
                if (!rejectReason) return toast.warning('Rejection reason is required');
                await adminService.verifyLawyer(lawyerId, { status: 'REJECTED', reason: rejectReason, notes });
                toast.success('Lawyer rejected');
            } else if (activeAction === 'suspend') {
                if (!suspendReason) return toast.warning('Suspension reason is required');
                await adminService.suspendLawyer(lawyerId, suspendReason);
                toast.success('Lawyer suspended');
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

    if (!lawyer) return null;
    const user = lawyer.userId || {};

    return (
        <>
            {showDocs && lawyer.verificationDocuments?.length > 0 &&
                <DocumentViewer docs={lawyer.verificationDocuments} onClose={() => setShowDocs(false)} />
            }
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
                            <h3 style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>⚖️ {user.fullName}</h3>
                            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                                License: <strong>{lawyer.licenseNumber || 'Not set'}</strong>
                                {' • '}<StatusBadge status={lawyer.verificationStatus} />
                            </div>
                        </div>
                        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 20, color: 'var(--text-muted)' }}>✕</button>
                    </div>

                    <div style={{ padding: 24 }}>
                        {/* Profile Grid */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
                            {[
                                ['Email', user.email],
                                ['Phone', user.phone],
                                ['Region', user.region],
                                ['City', user.city],
                                ['Experience', lawyer.experience ? `${lawyer.experience} years` : '—'],
                                ['Specialization', lawyer.specialization?.join(', ') || '—'],
                                ['License Expiry', lawyer.licenseExpiryDate ? new Date(lawyer.licenseExpiryDate).toLocaleDateString() : '—'],
                                ['Registered', new Date(user.createdAt).toLocaleDateString()],
                            ].map(([k, v]) => (
                                <div key={k} style={{ background: 'rgba(255,255,255,0.02)', borderRadius: 8, padding: '10px 14px' }}>
                                    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{k}</div>
                                    <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{v || '—'}</div>
                                </div>
                            ))}
                        </div>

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
                                        <div style={{ fontSize: 13 }}><strong>License:</strong> {lawyer.licenseNumber}</div>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Database Record</div>
                                        {referenceRecord ? (
                                            <>
                                                <div style={{ fontSize: 13, color: matchStatus.issues.some(i => i.includes('Name mismatch')) ? '#C62828' : 'inherit' }}>
                                                    <strong>Name:</strong> {referenceRecord.lawyerName || referenceRecord.fullName}
                                                </div>
                                                <div style={{ fontSize: 13 }}><strong>License:</strong> {referenceRecord.licenseNumber || referenceRecord.barLicenseNumber}</div>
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

                        {/* Documents section */}
                        <div style={{ marginBottom: 20 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                                    Verification Documents ({lawyer.verificationDocuments?.length || 0})
                                </div>
                                {lawyer.verificationDocuments?.length > 0 && (
                                    <button onClick={() => setShowDocs(true)}
                                        style={{ fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600 }}>
                                        <FiEye size={12} /> View All Documents
                                    </button>
                                )}
                            </div>
                            {lawyer.verificationDocuments?.length > 0 ? (
                                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                    {lawyer.verificationDocuments.map((doc, i) => {
                                        const typeIcons = { LICENSE_DOCUMENT: '📋', BAR_ASSOCIATION_ID: '🏛️', ADDITIONAL_CERTIFICATE: '📄', PROFILE_PHOTO: '👤', OTHER: '📁' };
                                        return (
                                            <span key={i} style={{ fontSize: 12, padding: '5px 12px', background: 'rgba(26,35,126,0.12)', border: '1px solid rgba(26,35,126,0.3)', borderRadius: 20, color: 'var(--primary-blue)', fontWeight: 600 }}>
                                                {typeIcons[doc.documentType]} {doc.documentType?.replace(/_/g, ' ')}
                                            </span>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div style={{ fontSize: 13, color: 'var(--danger-red)', fontStyle: 'italic' }}>⚠️ No documents uploaded yet</div>
                            )}
                        </div>

                        {/* Verification history */}
                        {lawyer.verificationHistory?.length > 0 && (
                            <div style={{ marginBottom: 20 }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 8 }}>Status History</div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                                    {[...lawyer.verificationHistory].reverse().slice(0, 5).map((h, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8 }}>
                                            <StatusBadge status={h.status} />
                                            <span style={{ color: 'var(--text-muted)' }}>by {h.changedBy?.fullName || 'System'}</span>
                                            {h.reason && <span style={{ color: 'var(--danger-red)' }}>— {h.reason}</span>}
                                            <span style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>{new Date(h.changedAt).toLocaleDateString()}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Action Panel */}
                        {!activeAction ? (
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', borderTop: '1px solid var(--border-color)', paddingTop: 18 }}>
                                <button onClick={() => setActiveAction('review')}
                                    style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#1565C0', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                    <FiEye size={14} /> Mark Under Review
                                </button>
                                <button onClick={() => setActiveAction('approve')}
                                    style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#2E7D32', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                    <FiCheck size={14} /> Approve
                                </button>
                                <button onClick={() => setActiveAction('reject')}
                                    style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#C62828', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                    <FiX size={14} /> Reject
                                </button>
                                {lawyer.verificationStatus === 'VERIFIED' && (
                                    <button onClick={() => setActiveAction('suspend')}
                                        style={{ flex: 1, minWidth: 120, padding: '10px 16px', background: '#880E4F', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                                        <FiPause size={14} /> Suspend
                                    </button>
                                )}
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
                                {activeAction === 'suspend' && (
                                    <div className="form-group" style={{ marginBottom: 12 }}>
                                        <label className="form-label" style={{ fontSize: 12 }}>Suspension Reason <span style={{ color: 'var(--danger-red)' }}>*</span></label>
                                        <textarea className="form-input" rows={3} value={suspendReason} onChange={e => setSuspendReason(e.target.value)}
                                            placeholder="Explain the grounds for suspension..." style={{ resize: 'none' }} />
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
                                            background: activeAction === 'approve' ? '#2E7D32' : activeAction === 'reject' ? '#C62828' : activeAction === 'suspend' ? '#880E4F' : '#1565C0'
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
        </>
    );
};

// ─── Main LawyerVerification Component ────────────────────────────────────────
const LawyerVerification = ({ onRefresh }) => {
    const [lawyers, setLawyers] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedLawyerId, setSelectedLawyerId] = useState(null);

    // Filters
    const [filterStatus, setFilterStatus] = useState('');
    const [filterSpec, setFilterSpec] = useState('All');
    const [filterSort, setFilterSort] = useState('oldest');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({});

    const fetchData = async () => {
        setLoading(true);
        try {
            const [lawyersRes, statsRes] = await Promise.all([
                adminService.getPendingLawyers({ status: filterStatus, specialization: filterSpec, sort: filterSort, search, page }),
                adminService.getVerificationStats()
            ]);
            setLawyers(lawyersRes.data?.lawyers || []);
            setPagination(lawyersRes.data?.pagination || {});
            setStats(statsRes.data);
        } catch (err) {
            toast.error('Failed to load verification data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, [filterStatus, filterSpec, filterSort, page]);

    const handleSearch = (e) => { if (e.key === 'Enter') { setPage(1); fetchData(); } };

    const specializations = ['All', 'FAMILY_LAW', 'CRIMINAL_LAW', 'CIVIL_LAW', 'COMMERCIAL_LAW', 'LABOR_LAW', 'PROPERTY_LAW', 'HUMAN_RIGHTS'];

    return (
        <div>
            {/* Stats Bar */}
            <VerificationStatsBar stats={stats} />

            <div className="card">
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <h3 style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>⚖️ Lawyer Verification Queue</h3>
                    <button onClick={() => { fetchData(); onRefresh?.(); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontWeight: 700, fontSize: 13 }}>
                        <FiRefreshCw size={14} className={loading ? 'spin' : ''} /> Refresh
                    </button>
                </div>

                {/* Filter Bar */}
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 18, padding: '14px 16px', background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: '1px solid var(--border-color)' }}>
                    {/* Search */}
                    <div style={{ flex: 2, minWidth: 200, position: 'relative' }}>
                        <FiSearch size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input
                            className="form-input"
                            placeholder="Search by name, email, license..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            onKeyDown={handleSearch}
                            style={{ paddingLeft: 32, height: 38, fontSize: 13 }}
                        />
                    </div>

                    {/* Status filter */}
                    <select className="form-input" value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}
                        style={{ flex: 1, minWidth: 140, height: 38, fontSize: 13 }}>
                        <option value="">Pending + Under Review</option>
                        <option value="PENDING_VERIFICATION">Pending Only</option>
                        <option value="UNDER_REVIEW">Under Review</option>
                        <option value="VERIFIED">Verified</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="SUSPENDED">Suspended</option>
                        <option value="ALL">All Statuses</option>
                    </select>

                    {/* Specialization filter */}
                    <select className="form-input" value={filterSpec} onChange={e => { setFilterSpec(e.target.value); setPage(1); }}
                        style={{ flex: 1, minWidth: 140, height: 38, fontSize: 13 }}>
                        {specializations.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                    </select>

                    {/* Sort */}
                    <select className="form-input" value={filterSort} onChange={e => setFilterSort(e.target.value)}
                        style={{ flex: 1, minWidth: 130, height: 38, fontSize: 13 }}>
                        <option value="oldest">Oldest First</option>
                        <option value="newest">Newest First</option>
                        <option value="license">By License</option>
                        <option value="name">By Name</option>
                    </select>
                </div>

                {/* Queue list */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                        <FiRefreshCw className="spin" size={28} style={{ marginBottom: 8 }} />
                        <div>Loading verification queue...</div>
                    </div>
                ) : lawyers.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)' }}>
                        <FiCheckCircle size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
                        <div style={{ fontWeight: 600 }}>No verification requests match your filters</div>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {lawyers.map(lawyer => {
                            const u = lawyer.userId || {};
                            return (
                                <div key={lawyer._id} style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                    padding: '14px 18px', border: '1px solid var(--border-color)',
                                    borderRadius: 12, background: 'rgba(255,255,255,0.01)',
                                    transition: 'border-color 0.2s',
                                    gap: 16
                                }}
                                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-blue)'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                                >
                                    {/* Avatar + info */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1, minWidth: 0 }}>
                                        <div style={{
                                            width: 44, height: 44, borderRadius: '50%',
                                            background: 'var(--primary-blue)', color: '#fff',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontWeight: 800, fontSize: 16, flexShrink: 0
                                        }}>
                                            {u.fullName?.[0] || '?'}
                                        </div>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontWeight: 700, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                                {u.fullName || 'Unknown'}
                                            </div>
                                            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                                                {lawyer.licenseNumber || 'No license'} • {lawyer.specialization?.[0]?.replace(/_/g, ' ') || 'No specialization'}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Metadata */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'right' }}>
                                            <div>{lawyer.verificationDocuments?.length || 0} docs</div>
                                            <div>{new Date(u.createdAt).toLocaleDateString()}</div>
                                        </div>
                                        <StatusBadge status={lawyer.verificationStatus} />
                                        <button
                                            onClick={() => setSelectedLawyerId(lawyer._id)}
                                            style={{
                                                display: 'flex', alignItems: 'center', gap: 6,
                                                padding: '8px 16px', background: 'var(--primary-blue)',
                                                color: '#fff', border: 'none', borderRadius: 10,
                                                cursor: 'pointer', fontWeight: 700, fontSize: 13
                                            }}>
                                            <FiEye size={13} /> Review
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Pagination */}
                {pagination.pages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 20 }}>
                        {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                style={{
                                    width: 36, height: 36, borderRadius: 8, border: 'none',
                                    background: p === page ? 'var(--primary-blue)' : 'rgba(255,255,255,0.05)',
                                    color: p === page ? '#fff' : 'var(--text-muted)',
                                    cursor: 'pointer', fontWeight: 700
                                }}>{p}</button>
                        ))}
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            {selectedLawyerId && (
                <VerificationDetailModal
                    lawyerId={selectedLawyerId}
                    onClose={() => setSelectedLawyerId(null)}
                    onAction={() => { setSelectedLawyerId(null); fetchData(); }}
                />
            )}
        </div>
    );
};

export default LawyerVerification;
