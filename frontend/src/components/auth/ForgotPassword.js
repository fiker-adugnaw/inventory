import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiLoader } from 'react-icons/fi';

const ForgotPassword = ({ onSubmit, loading, error, success }) => {
    const [email, setEmail] = useState('');

    if (success) return (
        <div style={{ textAlign: 'center', padding: 32 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>📧</div>
            <h2 style={{ fontWeight: 700, marginBottom: 8 }}>Check Your Email</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
                If an account exists for <strong>{email}</strong>, a reset link has been sent.
            </p>
            <Link to="/login" className="btn btn-primary">Back to Sign In</Link>
        </div>
    );

    return (
        <div style={{ maxWidth: 420. }}>
            <h1 style={{ fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Forgot Password?</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>Enter your registered email and we'll send you a reset link.</p>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={e => { e.preventDefault(); onSubmit(email); }}>
                <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <div style={{ position: 'relative' }}>
                        <FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input type="email" className="form-input" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required style={{ paddingLeft: 40 }} />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '12px', fontSize: 15 }}>
                    {loading ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : 'Send Reset Link'}
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14 }}>
                <Link to="/login" style={{ color: 'var(--primary-blue)', textDecoration: 'none' }}>← Back to Sign In</Link>
            </p>
        </div>
    );
};

export default ForgotPassword;
