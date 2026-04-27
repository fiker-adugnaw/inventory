import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import DocumentAnalyzer from '../components/ai/DocumentAnalyzer';
import { FiFileText, FiCheckCircle, FiInfo } from 'react-icons/fi';

const DocumentAnalyzerPage = () => {
    const [analysis, setAnalysis] = useState(null);

    const handleAnalyze = async (file) => {
        // Mocking analysis result
        setTimeout(() => {
            setAnalysis({
                summary: "This is a Residential Lease Agreement for a property in Addis Ababa. The term is 12 months with a monthly rent of 15,000 ETB.",
                clauses: [
                    { title: "Termination Clause", risk: "Low", desc: "Standard 30-day notice required by either party." },
                    { title: "Maintenance", risk: "Medium", desc: "The tenant is responsible for major structural repairs, which is unusual for standard leases." },
                    { title: "Security Deposit", risk: "High", desc: "No mention of refund conditions or interest accrual." }
                ]
            });
        }, 2000);
    };

    return (
        <MainLayout>
            <div className="page-header">
                <h2 className="page-title">Document <span>Analyzer</span></h2>
            </div>

            <div className="grid-2">
                <div>
                    <DocumentAnalyzer onAnalyze={handleAnalyze} />
                    
                    <div className="card" style={{ marginTop: 24, borderLeft: '4px solid var(--neon-cyan)', background: 'linear-gradient(135deg, var(--space-black), #151515)' }}>
                        <h3 style={{ fontWeight: 800, fontSize: 16, marginBottom: 20, color: 'white', letterSpacing: 1, textTransform: 'uppercase' }}>Protocol <span>Overview</span></h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                            <div style={{ display: 'flex', gap: 14 }}>
                                <div style={{ color: 'var(--neon-cyan)', fontSize: 20, filter: 'drop-shadow(0 0 5px var(--neon-cyan-glow))' }}><FiFileText /></div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--silver-gray)', letterSpacing: 0.5 }}>I. UPLOAD SOURCE</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Secure PDF, DOCX, or high-res document scans.</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 14 }}>
                                <div style={{ color: 'var(--electric-purple)', fontSize: 20, filter: 'drop-shadow(0 0 5px var(--electric-purple-glow))' }}><FiInfo /></div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--silver-gray)', letterSpacing: 0.5 }}>II. NEURAL ANALYSIS</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Quantum engine extracts clauses and identifies potential anomalies.</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: 14 }}>
                                <div style={{ color: 'var(--neon-cyan)', fontSize: 20, filter: 'drop-shadow(0 0 5px var(--neon-cyan-glow))' }}><FiCheckCircle /></div>
                                <div>
                                    <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--silver-gray)', letterSpacing: 0.5 }}>III. CORE INSIGHTS</div>
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Receive prioritized risk mitigation and strategic recommendations.</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card" style={{ borderTop: '4px solid var(--electric-purple)', boxShadow: '0 0 30px rgba(138, 43, 226, 0.1)' }}>
                    <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 24, color: 'white', letterSpacing: 1 }}>Analysis <span style={{ color: 'var(--neon-cyan)' }}>Sequence</span></h3>
                    {!analysis ? (
                        <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-muted)' }}>
                            <div style={{ fontSize: 56, marginBottom: 16, filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.1))' }}>📁</div>
                            <p style={{ fontSize: 14, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.6 }}>Initialize document upload for neural breakdown</p>
                        </div>
                    ) : (
                        <div>
                            <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', padding: 20, borderRadius: 10, marginBottom: 24, fontSize: 14, lineHeight: 1.7, color: 'var(--silver-gray)', borderLeft: '4px solid var(--neon-cyan)' }}>
                                <strong style={{ color: 'var(--neon-cyan)', textTransform: 'uppercase', fontSize: 12, letterSpacing: 1, display: 'block', marginBottom: 6 }}>Executive Summary</strong> 
                                {analysis.summary}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                                {analysis.clauses.map((c, i) => (
                                    <div key={i} style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: 16 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                                            <div style={{ fontWeight: 800, fontSize: 14, color: 'white', letterSpacing: 0.5 }}>{c.title}</div>
                                            <span style={{ 
                                                fontSize: 10, 
                                                fontWeight: 900, 
                                                padding: '3px 10px', 
                                                borderRadius: 20,
                                                background: c.risk === 'High' ? 'rgba(220, 38, 38, 0.15)' : c.risk === 'Medium' ? 'rgba(217, 119, 6, 0.15)' : 'rgba(0, 255, 255, 0.1)',
                                                color: c.risk === 'High' ? '#ef4444' : c.risk === 'Medium' ? '#f59e0b' : 'var(--neon-cyan)',
                                                border: `1px solid ${c.risk === 'High' ? 'rgba(220, 38, 38, 0.3)' : c.risk === 'Medium' ? 'rgba(217, 119, 6, 0.3)' : 'rgba(0, 255, 255, 0.3)'}`,
                                                textTransform: 'uppercase',
                                                letterSpacing: 1,
                                                boxShadow: c.risk === 'High' ? '0 0 10px rgba(220,38,38,0.2)' : 'none'
                                            }}>
                                                {c.risk} Risk
                                            </span>
                                        </div>
                                        <div style={{ fontSize: 13, color: 'var(--silver-gray)', lineHeight: 1.6, opacity: 0.8 }}>{c.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
};

export default DocumentAnalyzerPage;
