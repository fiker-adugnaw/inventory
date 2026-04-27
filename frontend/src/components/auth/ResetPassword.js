import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiLoader } from 'react-icons/fi';

const ResetPassword = ({ onSubmit, loading, error, token }) => {
    const [form, setForm] = useState({ password: '', confirmPassword: '' });
    const [showPass, setShowPass] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) return;
        await onSubmit({ token, ...form });
        navigate('/login');
    };

    const match = form.confirmPassword === '' || form.password === form.confirmPassword;

    return (
        <div style={{ maxWidth: 440 }}>
            <h1 style={{ fontWeight: 800, fontSize: 24, marginBottom: 8 }}>Reset Password</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 28 }}>Choose a strong new password for your account.</p>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">New Password</label>
                    <div style={{ position: 'relative' }}>
                        <input type={showPass ? 'text' : 'password'} className="form-input" placeholder="Min 8 chars, upper + lower + number" value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required style={{ paddingRight: 44 }} />
                        <button type="button" onClick={() => setShowPass(p => !p)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                            {showPass ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input type="password" className="form-input" placeholder="••••••••" value={form.confirmPassword} onChange={e => setForm(p => ({ ...p, confirmPassword: e.target.value }))} required style={{ borderColor: !match ? 'var(--danger-red)' : undefined }} />
                    {!match && <p style={{ color: 'var(--danger-red)', fontSize: 12, marginTop: 4 }}>Passwords do not match</p>}
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading || !match} style={{ width: '100%', padding: '12px', fontSize: 15 }}>
                    {loading ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : 'Reset Password'}
                </button>
            </form>
        </div>
    );
};

export default ResetPassword;
