import React, { useState } from 'react';
import { FiCheckCircle, FiLoader } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const VerifyForm = ({ onSubmit, loading, error, email }) => {
    const { language } = useLanguage();
    const [otp, setOtp] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(otp);
    };

    const t = {
        English: {
            info: `We've sent a verification code to ${email}. Please enter it below to continue.`,
            label: 'Verification Code',
            placeholder: 'Enter 6-digit code',
            submit: 'Verify & Continue',
            retry: "Didn't receive a code? Resend"
        },
        Amharic: {
            info: `የማረጋገጫ ኮድ ወደ ${email} ልከናል። እባክዎ ለመቀጠል ኮዱን ያስገቡ።`,
            label: 'የማረጋገጫ ኮድ',
            placeholder: 'ባ ባለ 6 አሃዝ ኮድ ያስገቡ',
            submit: 'አረጋግጥ እና ቀጥል',
            retry: 'ኮዱ አልደረሰዎትም? እንደገና ላክ'
        }
    }[language] || {
        info: `Verification code sent to ${email}`,
        label: 'Verification Code',
        placeholder: '6-digit code',
        submit: 'Verify & Continue',
        retry: "Resend code"
    };

    return (
        <form onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: 25 }}>
                <FiCheckCircle size={50} color="var(--neon-cyan)" style={{ marginBottom: 15, filter: 'drop-shadow(0 0 10px var(--neon-cyan-glow))' }} />
                <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.6 }}>{t.info}</p>
            </div>

            {error && <div className="alert alert-error" style={{ marginBottom: 20, padding: '12px', borderRadius: '8px', background: 'rgba(255, 0, 0, 0.1)', color: '#ff4444', border: '1px solid rgba(255, 0, 0, 0.2)' }}>{error}</div>}

            <div className="form-group" style={{ marginBottom: 25 }}>
                <label className="form-label">{t.label}</label>
                <input 
                    type="text" 
                    className="form-input" 
                    placeholder={t.placeholder} 
                    value={otp} 
                    onChange={(e) => setOtp(e.target.value)} 
                    required 
                    style={{ textAlign: 'center', fontSize: 24, letterSpacing: 8, height: 60 }}
                    maxLength={6}
                />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading || otp.length < 4} style={{ width: '100%', height: '50px', fontSize: '16px', fontWeight: '600', marginBottom: 15 }}>
                {loading ? <FiLoader className="spin" /> : t.submit}
            </button>

            <p style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
                {t.retry}
            </p>
        </form>
    );
};

export default VerifyForm;
