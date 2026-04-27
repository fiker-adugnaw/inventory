import React, { useState } from 'react';
import { FiUpload, FiFileText, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const DocumentAnalyzer = ({ onAnalyze }) => {
    const { language } = useLanguage();
    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    const lx = {
        English: { title: 'Document Analyzer', drop: 'Drop your legal document here, or click to browse', analyze: 'Analyze Document', remove: 'Remove', supported: 'Supported: PDF, DOCX, TXT (max 10MB)', analyzing: 'Analyzing...' },
        Amharic: { title: 'ሰነድ ተንታኝ', drop: 'ሰነዶን እዚህ ይጣሉ ወይም ለማሰሳ ጠቅ ያድርጉ', analyze: 'ሰነድ ይተንትኑ', remove: 'አስወግድ', supported: 'የሚደገፉ: PDF, DOCX, TXT (ከ10MB ያልበለጠ)', analyzing: 'እየተነተነ...' }
    };
    const t = lx[language] || lx.English;

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) validateAndSet(dropped);
    };

    const validateAndSet = (f) => {
        const allowed = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
        if (!allowed.includes(f.type)) { setError('Unsupported file type.'); return; }
        if (f.size > 10 * 1024 * 1024) { setError('File exceeds 10MB limit.'); return; }
        setFile(f);
        setError('');
        setResult(null);
    };

    const handleAnalyze = async () => {
        if (!file || analyzing) return;
        setAnalyzing(true);
        try {
            const res = await onAnalyze(file);
            setResult(res);
        } catch (err) {
            setError(err.message || 'Analysis failed.');
        } finally {
            setAnalyzing(false);
        }
    };

    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16, fontSize: 18 }}><FiFileText style={{ marginRight: 8 }} />{t.title}</h3>
            <div
                onDrop={handleDrop}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => !file && document.getElementById('doc-upload-input').click()}
                style={{
                    border: `2px dashed ${dragOver ? 'var(--neon-cyan)' : 'var(--border-color)'}`,
                    borderRadius: 12, padding: 48, textAlign: 'center', cursor: file ? 'default' : 'pointer',
                    background: dragOver ? 'rgba(0, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.02)', 
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', marginBottom: 20,
                    boxShadow: dragOver ? '0 0 20px var(--neon-cyan-glow)' : 'none'
                }}>
                <input id="doc-upload-input" type="file" accept=".pdf,.doc,.docx,.txt" hidden onChange={e => validateAndSet(e.target.files[0])} />
                {file ? (
                    <div>
                        <FiFileText size={42} style={{ color: 'var(--neon-cyan)', marginBottom: 12, filter: 'drop-shadow(0 0 5px var(--neon-cyan-glow))' }} />
                        <div style={{ fontWeight: 800, fontSize: 16, color: 'white' }}>{file.name}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 6, letterSpacing: 0.5 }}>{(file.size / 1024).toFixed(1)} KB</div>
                        <button className="btn btn-outline" onClick={(e) => { e.stopPropagation(); setFile(null); setResult(null); }} style={{ marginTop: 16, fontSize: 12, padding: '8px 16px', textTransform: 'uppercase', letterSpacing: 1 }}>{t.remove} SOURCE</button>
                    </div>
                ) : (
                    <div>
                        <FiUpload size={42} style={{ color: 'var(--text-muted)', marginBottom: 12, opacity: 0.5 }} />
                        <div style={{ color: 'var(--silver-gray)', fontSize: 15, fontWeight: 700 }}>{t.drop}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12, marginTop: 8, letterSpacing: 0.5 }}>{t.supported}</div>
                    </div>
                )}
            </div>
            {error && <div className="alert alert-error" style={{ fontSize: 13 }}><FiAlertCircle style={{ marginRight: 6 }} />{error}</div>}
            {file && (
                <button className="btn btn-primary" onClick={handleAnalyze} disabled={analyzing} style={{ width: '100%', padding: '14px', fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5, boxShadow: '0 0 20px var(--neon-cyan-glow)' }}>
                    {analyzing ? (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                            <div className="spin" style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }} />
                            {t.analyzing}
                        </div>
                    ) : t.analyze}
                </button>
            )}
            {result && (
                <div style={{ marginTop: 20, padding: 16, background: '#F0FDF4', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, color: 'var(--success-green)', marginBottom: 8 }}>
                        <FiCheckCircle /> Analysis Complete
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{result.summary || result.response || JSON.stringify(result, null, 2)}</p>
                </div>
            )}
        </div>
    );
};

export default DocumentAnalyzer;
