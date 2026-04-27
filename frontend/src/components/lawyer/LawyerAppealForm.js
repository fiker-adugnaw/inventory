import React, { useState } from 'react';
import { lawyerService } from '../../services/lawyerService';
import { toast } from 'react-toastify';
import DocumentUploader from '../common/DocumentUploader';
import { FiRefreshCw, FiSend, FiAlertCircle } from 'react-icons/fi';

/**
 * LawyerAppealForm
 * Shown to lawyers whose account is SUSPENDED
 * Allows them to submit an appeal within the 30-day window
 */
const LawyerAppealForm = ({ appealData, onSuccess, onCancel }) => {
    const { canAppeal, deadline, existingAppeal, suspendedAt } = appealData || {};

    const [appealReason, setAppealReason] = useState('');
    const [additionalNotes, setAdditionalNotes] = useState('');
    const [files, setFiles] = useState({});
    const [loading, setLoading] = useState(false);

    const deadlineDate = deadline ? new Date(deadline) : null;
    const daysLeft = deadlineDate ? Math.max(0, Math.floor((deadlineDate - Date.now()) / (1000 * 60 * 60 * 24))) : null;

    const handleFileChange = (file, fieldName) => {
        setFiles(prev => ({ ...prev, [fieldName]: file }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!appealReason.trim() || appealReason.trim().length < 20) {
            return toast.error('Appeal reason must be at least 20 characters');
        }

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('appealReason', appealReason.trim());
            if (additionalNotes.trim()) formData.append('additionalNotes', additionalNotes.trim());
            Object.entries(files).forEach(([name, file]) => {
                if (file) formData.append(name, file);
            });

            await lawyerService.submitAppeal(formData);
            toast.success('✅ Appeal submitted! Admin will review within 5 business days.');
            onSuccess?.();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to submit appeal. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Existing appeal in progress
    if (existingAppeal) {
        const statusColors = { PENDING: '#E65100', UNDER_REVIEW: '#1565C0', APPROVED: '#2E7D32', REJECTED: '#C62828' };
        return (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>⚖️</div>
                <h3 style={{ fontWeight: 800, marginBottom: 8 }}>Appeal Already Submitted</h3>
                <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
                    Your appeal is currently: {' '}
                    <strong style={{ color: statusColors[existingAppeal.status] }}>
                        {existingAppeal.status?.replace(/_/g, ' ')}
                    </strong>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 8 }}>
                    Submitted: {new Date(existingAppeal.submittedAt).toLocaleDateString()}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    You will be notified via email and in-app notification once a decision is made.
                    Expected response time: 5 business days.
                </p>
                <button onClick={onCancel} style={{ marginTop: 16, padding: '10px 24px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    // Appeal window expired
    if (!canAppeal && !existingAppeal) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                <FiAlertCircle size={48} color="#C62828" style={{ marginBottom: 16 }} />
                <h3 style={{ color: '#C62828', fontWeight: 800 }}>Appeal Window Expired</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
                    The 30-day appeal window has closed (suspension date: {suspendedAt ? new Date(suspendedAt).toLocaleDateString() : 'N/A'}).
                </p>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    If you believe this is an error, please contact our support team directly.
                </p>
                <button
                    onClick={() => window.location.href = 'mailto:support@legalaid.et'}
                    style={{ marginTop: 16, padding: '10px 24px', background: '#C62828', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                    Contact Support
                </button>
            </div>
        );
    }

    return (
        <div className="card">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div>
                    <h3 style={{ fontWeight: 800, fontSize: 20, color: 'var(--primary-blue)', margin: 0 }}>
                        ⚖️ Submit Suspension Appeal
                    </h3>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                        Admin will review within 5 business days
                    </div>
                </div>
                <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 20 }}>✕</button>
            </div>

            {/* Deadline warning */}
            {daysLeft !== null && (
                <div style={{
                    background: daysLeft <= 7 ? 'rgba(198,40,40,0.08)' : 'rgba(26,35,126,0.06)',
                    border: `1px solid ${daysLeft <= 7 ? 'rgba(198,40,40,0.3)' : 'rgba(26,35,126,0.2)'}`,
                    borderRadius: 10, padding: '12px 16px', marginBottom: 20,
                    display: 'flex', alignItems: 'center', gap: 10, fontSize: 13,
                    color: daysLeft <= 7 ? '#C62828' : 'var(--primary-blue)', fontWeight: 600
                }}>
                    <FiAlertCircle size={16} />
                    {daysLeft <= 0
                        ? 'Appeal deadline has passed!'
                        : `Appeal deadline: ${deadlineDate?.toLocaleDateString()} — ${daysLeft} day${daysLeft !== 1 ? 's' : ''} remaining`
                    }
                </div>
            )}

            {/* Appeal Guidelines */}
            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 10, padding: 16, marginBottom: 20 }}>
                <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 13 }}>📋 Appeal Guidelines:</div>
                {[
                    'Clearly explain why you believe the suspension was unjust',
                    'Provide specific evidence supporting your case',
                    'Upload supporting documents if available',
                    'Be professional and factual in your response',
                    'Appeals are reviewed by senior admin within 5 business days'
                ].map((g, i) => (
                    <div key={i} style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 5, display: 'flex', gap: 6 }}>
                        <span style={{ color: 'var(--primary-blue)' }}>•</span> {g}
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit}>
                {/* Appeal Reason */}
                <div className="form-group">
                    <label className="form-label">
                        Reason for Appeal <span style={{ color: 'var(--danger-red)' }}>*</span>
                        <span style={{ float: 'right', fontWeight: 400, color: 'var(--text-muted)', fontSize: 11 }}>
                            {appealReason.length}/1000 (min 20)
                        </span>
                    </label>
                    <textarea
                        className="form-input"
                        rows={6}
                        value={appealReason}
                        onChange={e => setAppealReason(e.target.value.slice(0, 1000))}
                        placeholder="Explain in detail why you are appealing this suspension. Include specific facts, circumstances, and any evidence that supports your case..."
                        style={{ resize: 'vertical', minHeight: 140 }}
                        required
                    />
                    {appealReason.length > 0 && appealReason.length < 20 && (
                        <div style={{ fontSize: 11, color: 'var(--danger-red)', marginTop: 4 }}>
                            At least 20 characters required ({20 - appealReason.length} more needed)
                        </div>
                    )}
                </div>

                {/* Additional Notes */}
                <div className="form-group">
                    <label className="form-label">Additional Notes (optional)</label>
                    <textarea
                        className="form-input"
                        rows={3}
                        value={additionalNotes}
                        onChange={e => setAdditionalNotes(e.target.value.slice(0, 500))}
                        placeholder="Any additional context or information..."
                        style={{ resize: 'none' }}
                    />
                </div>

                {/* Supporting Documents */}
                <div style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: 10 }}>
                        Supporting Documents (optional)
                    </div>
                    <DocumentUploader
                        fieldName="additionalCertificates"
                        label="Supporting Evidence / New Documents"
                        required={false}
                        onFile={handleFileChange}
                    />
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', gap: 10, borderTop: '1px solid var(--border-color)', paddingTop: 20 }}>
                    <button type="button" onClick={onCancel}
                        style={{ flex: 1, padding: '12px', background: 'none', border: '1px solid var(--border-color)', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}>
                        Cancel
                    </button>
                    <button type="submit" disabled={loading || appealReason.trim().length < 20}
                        style={{
                            flex: 2, padding: '12px', background: 'var(--primary-blue)', color: '#fff',
                            border: 'none', borderRadius: 10, fontWeight: 800, cursor: (loading || appealReason.trim().length < 20) ? 'not-allowed' : 'pointer',
                            opacity: (loading || appealReason.trim().length < 20) ? 0.65 : 1,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                        }}>
                        {loading ? <FiRefreshCw className="spin" /> : <FiSend />}
                        {loading ? 'Submitting Appeal...' : 'Submit Appeal'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LawyerAppealForm;
