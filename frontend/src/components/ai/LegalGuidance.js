import React from 'react';
import { FiBook, FiExternalLink } from 'react-icons/fi';

const LegalGuidance = ({ response, language = 'English' }) => {
    if (!response) return null;

    const { ethiopianLegalReferences = [], confidence } = response;

    return (
        <div style={{ marginTop: 0 }}>
            {ethiopianLegalReferences.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
                    {ethiopianLegalReferences.map((ref, i) => (
                        <div key={i} className="card" style={{ padding: '14px', background: 'rgba(255,255,255,0.02)', borderLeft: '3px solid var(--neon-cyan)', transition: '0.3s' }}>
                            <div style={{ fontWeight: 800, color: 'var(--neon-cyan)', marginBottom: 6, fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                {ref.lawType?.replace(/_/g, ' ')} {ref.reference}
                            </div>
                            {ref.article && <div style={{ color: 'var(--silver-gray)', fontSize: 12, opacity: 0.9 }}>Article {ref.article}{ref.section ? ` § ${ref.section}` : ''}</div>}
                            {ref.relevance && <div style={{ color: 'var(--text-muted)', marginTop: 6, fontSize: 12, lineHeight: 1.5 }}>{ref.relevance}</div>}
                        </div>
                    ))}
                </div>
            )}
            {confidence != null && (
                <div className="card" style={{ padding: '12px 16px', background: 'rgba(138, 43, 226, 0.05)', border: '1px solid rgba(138, 43, 226, 0.2)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--silver-gray)' }}>
                        <span style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>AI Confidence</span>
                        <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 2, overflow: 'hidden' }}>
                            <div style={{ width: `${Math.round(confidence * 100)}%`, height: '100%', background: confidence > 0.7 ? 'var(--neon-cyan)' : 'var(--warning-yellow)', boxShadow: confidence > 0.7 ? '0 0 8px var(--neon-cyan-glow)' : 'none', borderRadius: 2 }} />
                        </div>
                        <span style={{ fontWeight: 800, color: confidence > 0.7 ? 'var(--neon-cyan)' : 'inherit' }}>{Math.round(confidence * 100)}%</span>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LegalGuidance;
