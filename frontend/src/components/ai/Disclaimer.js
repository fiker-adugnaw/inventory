import React from 'react';
import { FiInfo } from 'react-icons/fi';

const Disclaimer = ({ language = 'English', style = {} }) => {
    const text = {
        English: 'This is general legal information only and does not constitute legal advice. For specific legal advice, please consult a verified lawyer on our platform.',
        Amharic: 'ይህ አጠቃላይ የህግ መረጃ ብቻ ነው እንጂ የህግ ምክር አይደለም። ለተወሰነ የህግ ምክር እባክዎን የተረጋገጠ ጠበቃ ያማክሩ።'
    };

    return (
        <div style={{
            background: 'rgba(59,130,246,0.07)',
            border: '1px solid rgba(59,130,246,0.2)',
            borderRadius: 10,
            padding: '12px 16px',
            display: 'flex',
            gap: 10,
            alignItems: 'flex-start',
            ...style
        }}>
            <FiInfo style={{ color: 'var(--info-blue)', flexShrink: 0, marginTop: 2 }} />
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {text[language] || text.English}
            </p>
        </div>
    );
};

export default Disclaimer;
