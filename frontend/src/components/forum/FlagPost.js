import React, { useState } from 'react';
import { FiFlag, FiLoader } from 'react-icons/fi';

const FLAG_REASONS = ['Spam', 'Misinformation', 'Inappropriate content', 'Harassment', 'Foreign law advice', 'Other'];

const FlagPost = ({ postId, onSubmit, onClose }) => {
    const [reason, setReason] = useState('');
    const [details, setDetails] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);

    if (done) return (
        <div style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>✅</div>
            <h3 style={{ fontWeight: 700, marginBottom: 6 }}>Report Submitted</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 16 }}>Thank you. Our moderators will review this post.</p>
            <button className="btn btn-primary" onClick={onClose}>Close</button>
        </div>
    );

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try { await onSubmit?.({ postId, reason, details }); setDone(true); } finally { setSubmitting(false); }
    };

    return (
        <div style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}><FiFlag style={{ color: 'var(--danger-red)' }} />Report Post</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 20 }}>Please select a reason for reporting this post.</p>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Reason *</label>
                    {FLAG_REASONS.map(r => (
                        <label key={r} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, cursor: 'pointer', fontSize: 14 }}>
                            <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} />
                            {r}
                        </label>
                    ))}
                </div>
                <div className="form-group">
                    <label className="form-label">Additional Details (optional)</label>
                    <textarea className="form-input" rows={3} value={details} onChange={e => setDetails(e.target.value)} style={{ resize: 'none', fontSize: 13 }} />
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    <button type="button" className="btn btn-outline" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
                    <button type="submit" className="btn btn-primary" disabled={!reason || submitting} style={{ flex: 1, background: 'var(--danger-red)' }}>
                        {submitting ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : 'Submit Report'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FlagPost;
