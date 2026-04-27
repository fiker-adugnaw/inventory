import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const LanguageSwitcher = ({ compact = false }) => {
    const { language, setLanguage } = useLanguage();

    const options = [
        { code: 'English', label: 'EN', fullLabel: 'English' },
        { code: 'Amharic', label: 'አማ', fullLabel: 'አማርኛ' }
    ];

    return (
        <div style={{ display: 'flex', gap: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: 20, padding: 3 }}>
            {options.map(opt => (
                <button key={opt.code} onClick={() => setLanguage(opt.code)}
                    style={{
                        padding: compact ? '4px 10px' : '5px 14px',
                        borderRadius: 16, border: 'none', cursor: 'pointer', fontSize: compact ? 11 : 12, fontWeight: 800, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        background: language === opt.code ? 'var(--neon-cyan)' : 'transparent',
                        color: language === opt.code ? 'var(--space-black)' : 'var(--silver-gray)',
                        boxShadow: language === opt.code ? '0 0 10px var(--neon-cyan-glow)' : 'none',
                        textTransform: 'uppercase',
                        letterSpacing: 0.5
                    }}>
                    {compact ? opt.label : opt.fullLabel}
                </button>
            ))}
        </div>
    );
};

export default LanguageSwitcher;
