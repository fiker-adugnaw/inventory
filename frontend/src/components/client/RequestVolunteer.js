import React, { useState } from 'react';
import { FiUsers, FiInfo, FiSend, FiCheckCircle } from 'react-icons/fi';

const RequestVolunteer = ({ onSubmit }) => {
    const [form, setForm] = useState({ caseType: '', description: '', urgency: 'MEDIUM' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await onSubmit?.(form);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '48px 20px' }}>
                <div style={{ color: 'var(--success-green)', fontSize: 48, marginBottom: 16 }}>
                    <FiCheckCircle />
                </div>
                <h3 style={{ fontWeight: 800 }}>Request Received</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: 12, lineHeight: 1.6 }}>
                    Your request for pro-bono assistance has been submitted. Our volunteer team will review your case and get back to you within 2-3 business days.
                </p>
                <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={() => setSubmitted(false)}>
                    New Request
                </button>
            </div>
        );
    }

    return (
        <div className="card" style={{ maxWidth: 640 }}>
            <h3 style={{ fontWeight: 800, marginBottom: 12 }}>Request Pro-Bono Help</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, marginBottom: 24 }}>
                If you cannot afford legal fees, you can request assistance from our network of volunteer legal advisors and representatives.
            </p>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Case Type</label>
                    <select 
                        className="form-input" 
                        required
                        value={form.caseType}
                        onChange={e => setForm({...form, caseType: e.target.value})}
                    >
                        <option value="">Select case category...</option>
                        <option value="FAMILY">Family Law</option>
                        <option value="PROPERTY">Property Dispute</option>
                        <option value="EMPLOYMENT">Employment Rights</option>
                        <option value="CIVIL">General Civil Matter</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Tell us about your situation</label>
                    <textarea 
                        className="form-input" 
                        rows={5} 
                        required
                        placeholder="Please provide a brief summary of your legal issue..."
                        value={form.description}
                        onChange={e => setForm({...form, description: e.target.value})}
                    ></textarea>
                </div>

                <div className="form-group">
                    <label className="form-label">Urgency</label>
                    <div style={{ display: 'flex', gap: 12 }}>
                        {['LOW', 'MEDIUM', 'HIGH'].map(u => (
                            <label key={u} style={{ flex: 1, cursor: 'pointer' }}>
                                <input 
                                    type="radio" 
                                    name="urgency" 
                                    className="hidden-radio"
                                    checked={form.urgency === u}
                                    onChange={() => setForm({...form, urgency: u})}
                                />
                                <div style={{ 
                                    textAlign: 'center', 
                                    padding: '10px', 
                                    borderRadius: 8, 
                                    border: `1px solid ${form.urgency === u ? 'var(--primary-blue)' : 'var(--border-color)'}`,
                                    background: form.urgency === u ? 'rgba(74,108,247,0.05)' : 'transparent',
                                    color: form.urgency === u ? 'var(--primary-blue)' : 'var(--text-muted)',
                                    fontSize: 12,
                                    fontWeight: 600
                                }}>
                                    {u}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                <div style={{ background: '#F8FAFF', padding: 16, borderRadius: 10, display: 'flex', gap: 12, marginBottom: 24 }}>
                    <FiInfo style={{ color: 'var(--primary-blue)', flexShrink: 0, marginTop: 2 }} />
                    <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        Submitting this request does not establish an attorney-client relationship. All volunteers are reviewed but the platform is not liable for outcomes.
                    </p>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', gap: 8 }}>
                    <FiSend /> Submit Request
                </button>
            </form>
        </div>
    );
};

export default RequestVolunteer;
