import React, { useState, useEffect } from 'react';
import { lawyerService } from '../../services/lawyerService';
import { toast } from 'react-toastify';
import DocumentUploader from '../common/DocumentUploader';
import { FiRefreshCw, FiSend, FiAlertCircle, FiClock } from 'react-icons/fi';

/**
 * LawyerResubmitForm
 * Shown to lawyers whose verification was REJECTED
 * Allows them to update info and reupload documents
 */
const LawyerResubmitForm = ({ verificationData, onSuccess, onCancel }) => {
    const { resubmission, rejectionReason, documents } = verificationData || {};

    const [form, setForm] = useState({
        licenseNumber: '',
        experience: '',
        bio: ''
    });
    const [files, setFiles] = useState({});
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1); // 1: Review reason | 2: Update info | 3: Upload docs | 4: Confirm

    const cooldownEnds = resubmission?.cooldownEnds ? new Date(resubmission.cooldownEnds) : null;
    const inCooldown = cooldownEnds && new Date() < cooldownEnds;
    const attemptsLeft = 3 - (resubmission?.attemptsUsed || 0);

    const handleFileChange = (file, fieldName) => {
        setFiles(prev => ({ ...prev, [fieldName]: file }));
    };

    const handleSubmit = async () => {
        // Validate required documents present (either newly uploaded or existing)
        const hasLicense = files.licenseDocument || documents?.some(d => d.documentType === 'LICENSE_DOCUMENT');
        const hasBarId = files.barAssociationId || documents?.some(d => d.documentType === 'BAR_ASSOCIATION_ID');

        if (!hasLicense || !hasBarId) {
            return toast.error('License document and Bar Association ID are required');
        }

        setLoading(true);
        try {
            // Step 1: Upload new documents if any
            const newFiles = Object.entries(files).filter(([, f]) => f !== null && f !== undefined);
            if (newFiles.length > 0) {
                const formData = new FormData();
                newFiles.forEach(([fieldName, file]) => formData.append(fieldName, file));
                await lawyerService.uploadVerificationDocuments(formData);
            }

            // Step 2: Resubmit with updated info  
            await lawyerService.resubmitVerification({
                licenseNumber: form.licenseNumber || undefined,
                experience: form.experience || undefined,
                bio: form.bio || undefined
            });

            toast.success('✅ Verification resubmitted! Admin will review within 48 hours.');
            onSuccess?.();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Resubmission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // ── Cooldown block ──────────────────────────────────────────────────────
    if (inCooldown) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                <FiClock size={48} color="#E65100" style={{ marginBottom: 16 }} />
                <h3 style={{ color: '#E65100', fontWeight: 800 }}>Resubmission Cooldown Active</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 8 }}>
                    You can resubmit again after:
                </p>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--primary-blue)', marginBottom: 20 }}>
                    {cooldownEnds.toLocaleDateString()} at {cooldownEnds.toLocaleTimeString()}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                    This 7-day cooldown ensures you have time to properly address the rejection reasons before resubmitting.
                </p>
                <button onClick={onCancel} style={{ marginTop: 16, padding: '10px 24px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                    Back to Dashboard
                </button>
            </div>
        );
    }

    // ── Max attempts block ──────────────────────────────────────────────────
    if (attemptsLeft <= 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: 40 }}>
                <FiAlertCircle size={48} color="#C62828" style={{ marginBottom: 16 }} />
                <h3 style={{ color: '#C62828', fontWeight: 800 }}>Maximum Attempts Reached</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>
                    You have used all 3 resubmission attempts. Please contact our support team for assistance.
                </p>
                <button
                    onClick={() => window.location.href = 'mailto:support@legalaid.et'}
                    style={{ padding: '10px 24px', background: '#C62828', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                    Contact Support
                </button>
            </div>
        );
    }

    const steps = ['Review Rejection', 'Update Info', 'Upload Documents', 'Submit'];

    return (
        <div className="card">
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                <div>
                    <h3 style={{ fontWeight: 800, fontSize: 20, color: 'var(--primary-blue)', margin: 0 }}>
                        📋 Resubmit Verification
                    </h3>
                    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>
                        Attempt {(resubmission?.attemptsUsed || 0) + 1} of 3
                        <span style={{ marginLeft: 12, color: attemptsLeft <= 1 ? '#C62828' : 'var(--text-muted)' }}>
                            ({attemptsLeft} attempt{attemptsLeft !== 1 ? 's' : ''} remaining)
                        </span>
                    </div>
                </div>
                <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 20 }}>✕</button>
            </div>

            {/* Step Indicator */}
            <div style={{ display: 'flex', gap: 0, marginBottom: 28, position: 'relative' }}>
                {steps.map((s, i) => (
                    <div key={i} style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
                        <div style={{
                            width: 28, height: 28, borderRadius: '50%', margin: '0 auto 6px',
                            background: i + 1 < step ? 'var(--success-green)' : i + 1 === step ? 'var(--primary-blue)' : 'rgba(255,255,255,0.1)',
                            color: i + 1 <= step ? '#fff' : 'var(--text-muted)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12,
                            position: 'relative', zIndex: 1
                        }}>{i + 1 < step ? '✓' : i + 1}</div>
                        <div style={{ fontSize: 11, color: i + 1 === step ? 'var(--primary-blue)' : 'var(--text-muted)', fontWeight: i + 1 === step ? 700 : 400 }}>
                            {s}
                        </div>
                        {i < steps.length - 1 && (
                            <div style={{ position: 'absolute', top: 14, left: '50%', right: '-50%', height: 2, background: i + 1 < step ? 'var(--success-green)' : 'rgba(255,255,255,0.1)', zIndex: 0 }} />
                        )}
                    </div>
                ))}
            </div>

            {/* Step 1: Review rejection reason */}
            {step === 1 && (
                <div>
                    <div style={{ background: 'rgba(198,40,40,0.08)', border: '1px solid rgba(198,40,40,0.3)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                        <div style={{ fontWeight: 700, color: '#C62828', marginBottom: 8, fontSize: 14 }}>❌ Rejection Reason from Admin:</div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>
                            {rejectionReason || 'No specific reason provided. Please review all submitted documents and ensure they are clear and valid.'}
                        </p>
                    </div>
                    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 10, padding: 16, marginBottom: 20 }}>
                        <div style={{ fontWeight: 700, marginBottom: 10, fontSize: 13 }}>Common rejection reasons to check:</div>
                        {['Documents are blurry or illegible', 'License number format incorrect (must be ET-12345)', 'Bar Association ID does not match license', 'Experience years not matching credentials', 'Documents appear expired'].map((r, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>
                                <span style={{ color: '#E65100' }}>•</span> {r}
                            </div>
                        ))}
                    </div>
                    <button onClick={() => setStep(2)} style={{ width: '100%', padding: '12px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 800, cursor: 'pointer', fontSize: 15 }}>
                        I Understand — Continue to Update →
                    </button>
                </div>
            )}

            {/* Step 2: Update info */}
            {step === 2 && (
                <div>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
                        Update any incorrect information. Leave fields blank to keep existing values.
                    </p>
                    <div className="form-group">
                        <label className="form-label">License Number (format: ET-12345)</label>
                        <input className="form-input" type="text" placeholder="e.g. ET-12345"
                            value={form.licenseNumber} onChange={e => setForm(p => ({ ...p, licenseNumber: e.target.value }))} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Years of Experience</label>
                        <input className="form-input" type="number" min="1" max="50" placeholder="Minimum 1 year required"
                            value={form.experience} onChange={e => setForm(p => ({ ...p, experience: e.target.value }))} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Professional Bio (optional update)</label>
                        <textarea className="form-input" rows={4} placeholder="Describe your legal expertise and experience..."
                            value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} style={{ resize: 'none' }} />
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={() => setStep(1)} style={{ flex: 1, padding: '12px', background: 'none', border: '1px solid var(--border-color)', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}>← Back</button>
                        <button onClick={() => setStep(3)} style={{ flex: 2, padding: '12px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>Upload Documents →</button>
                    </div>
                </div>
            )}

            {/* Step 3: Upload documents */}
            {step === 3 && (
                <div>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
                        Upload corrected/updated documents. Only replace documents that need to be changed.
                    </p>
                    <DocumentUploader
                        fieldName="licenseDocument"
                        label="Law License Document *"
                        required
                        onFile={handleFileChange}
                        existingUrl={documents?.find(d => d.documentType === 'LICENSE_DOCUMENT')?.documentUrl}
                    />
                    <DocumentUploader
                        fieldName="barAssociationId"
                        label="Bar Association ID / Certificate *"
                        required
                        onFile={handleFileChange}
                        existingUrl={documents?.find(d => d.documentType === 'BAR_ASSOCIATION_ID')?.documentUrl}
                    />
                    <DocumentUploader
                        fieldName="additionalCertificates"
                        label="Additional Certificates (optional)"
                        required={false}
                        onFile={handleFileChange}
                    />
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={() => setStep(2)} style={{ flex: 1, padding: '12px', background: 'none', border: '1px solid var(--border-color)', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}>← Back</button>
                        <button onClick={() => setStep(4)} style={{ flex: 2, padding: '12px', background: 'var(--primary-blue)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}>Review & Submit →</button>
                    </div>
                </div>
            )}

            {/* Step 4: Confirm */}
            {step === 4 && (
                <div>
                    <div style={{ background: 'rgba(26,35,126,0.06)', border: '1px solid rgba(26,35,126,0.2)', borderRadius: 12, padding: 20, marginBottom: 20 }}>
                        <div style={{ fontWeight: 700, marginBottom: 12, fontSize: 15 }}>📋 Submission Summary</div>
                        {form.licenseNumber && <div style={{ fontSize: 13, marginBottom: 6 }}>✓ Updated license number: <strong>{form.licenseNumber}</strong></div>}
                        {form.experience && <div style={{ fontSize: 13, marginBottom: 6 }}>✓ Updated experience: <strong>{form.experience} years</strong></div>}
                        {Object.entries(files).filter(([, f]) => f).map(([name, f]) => (
                            <div key={name} style={{ fontSize: 13, marginBottom: 6 }}>✓ New document: <strong>{f.name}</strong></div>
                        ))}
                        <div style={{ marginTop: 12, padding: 12, background: 'rgba(255,193,7,0.1)', borderRadius: 8, fontSize: 12, color: '#E65100' }}>
                            ⚠️ Once submitted, you will need to wait 7 days before resubmitting again. You have {attemptsLeft - 1} attempt{attemptsLeft - 1 !== 1 ? 's' : ''} remaining after this.
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        <button onClick={() => setStep(3)} style={{ flex: 1, padding: '12px', background: 'none', border: '1px solid var(--border-color)', borderRadius: 10, cursor: 'pointer', fontWeight: 700 }}>← Back</button>
                        <button onClick={handleSubmit} disabled={loading}
                            style={{ flex: 2, padding: '12px', background: 'var(--success-green)', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 800, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                            {loading ? <FiRefreshCw className="spin" /> : <FiSend />}
                            {loading ? 'Submitting...' : 'Submit for Review'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LawyerResubmitForm;
