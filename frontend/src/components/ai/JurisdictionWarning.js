import React from 'react';
import { FiAlertTriangle } from 'react-icons/fi';

const JurisdictionWarning = ({ jurisdiction, foreignJurisdictions = [], language = 'English' }) => {
    if (!jurisdiction || jurisdiction === 'ETHIOPIAN') return null;

    const msgs = {
        English: {
            FOREIGN: 'This query involves foreign law, which is outside the scope of Ethiopian legal assistance. This platform covers Ethiopian law only.',
            MIXED: 'This response primarily covers Ethiopian law. Some aspects may reference other jurisdictions.',
            title: jurisdiction === 'FOREIGN' ? '⚠️ Foreign Jurisdiction Detected' : '⚠️ Mixed Jurisdiction',
        },
        Amharic: {
            FOREIGN: 'ይህ ጥያቄ የባዕድ አገር ህግን ይመለከታል፤ ይህ ፕሌትፎርም የኢትዮጵያ ህግን ብቻ ይሸፍናል።',
            MIXED: 'ይህ ምላሽ በዋናነት የኢትዮጵያ ህግን ይሸፍናል። አንዳንድ ክፍሎች ሌሎች ሥርዓቶችን ሊጠቁሙ ይችላሉ።',
            title: jurisdiction === 'FOREIGN' ? '⚠️ የባዕድ አገር ሥርዓት ተገኝቷል' : '⚠️ ሁለት ሥርዓቶች',
        }
    };
    const lx = msgs[language] || msgs.English;
    const isForeign = jurisdiction === 'FOREIGN';
    const bg = isForeign ? 'rgba(239,68,68,0.08)' : 'rgba(245,158,11,0.08)';
    const borderColor = isForeign ? 'rgba(239,68,68,0.25)' : 'rgba(245,158,11,0.25)';
    const textColor = isForeign ? 'var(--danger-red)' : 'var(--warning-yellow)';

    return (
        <div style={{ background: bg, border: `1px solid ${borderColor}`, borderRadius: 10, padding: '14px 18px', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, color: textColor, fontWeight: 600, fontSize: 14 }}>
                <FiAlertTriangle />
                {lx.title}
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {lx[jurisdiction] || lx.MIXED}
            </p>
            {foreignJurisdictions.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {foreignJurisdictions.map(j => (
                        <span key={j.country} style={{ background: '#fff', border: '1px solid var(--border-color)', borderRadius: 20, padding: '2px 10px', fontSize: 12, color: 'var(--text-secondary)' }}>
                            {j.country}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

export default JurisdictionWarning;
