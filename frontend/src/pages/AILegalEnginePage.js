import React, { useState } from 'react';
import MainLayout from '../components/layout/MainLayout';
import AIChatbot from '../components/ai/AIChatbot';
import LegalGuidance from '../components/ai/LegalGuidance';
import { aiService } from '../services/aiService';

const AILegalEnginePage = () => {
    const [lastGuidance, setLastGuidance] = useState(null);

    const handleQuery = async (query) => {
        try {
            const result = await aiService.getLegalGuidance(query);
            
            // Update last guidance for the sidebar
            setLastGuidance({
                confidence: result.confidence || 0.85,
                references: result.references || [
                    { title: 'Ethiopian Civil Code', description: 'General provisions applicable to your query.' }
                ]
            });
            
            return result;
        } catch (err) {
            console.error("AI Query Failed:", err);
            throw err;
        }
    };

    return (
        <MainLayout>
            <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: 24, height: 'calc(100vh - 120px)' }}>
                {/* Chat Area */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div className="page-header" style={{ marginBottom: 12 }}>
                        <h2 className="page-title">AI Legal <span>Engine</span></h2>
                    </div>
                    <div className="card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid var(--border-color)', boxShadow: '0 0 25px rgba(0,0,0,0.5)' }}>
                        <AIChatbot onQuery={handleQuery} />
                    </div>
                </div>

                {/* Sidebar Guidance Area */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <h3 style={{ fontWeight: 800, fontSize: 15, color: 'var(--silver-gray)', textTransform: 'uppercase', letterSpacing: 1 }}>Legal <span>References</span></h3>
                    <LegalGuidance 
                        references={lastGuidance?.references || []} 
                        confidence={lastGuidance?.confidence || 0}
                    />
                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--space-black), #1a1a1a)', borderLeft: '4px solid var(--electric-purple)', boxShadow: '0 0 20px rgba(138, 43, 226, 0.15)' }}>
                        <h4 style={{ fontSize: 14, fontWeight: 800, color: 'var(--neon-cyan)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>💡 Futurology Insight</h4>
                        <p style={{ fontSize: 13, color: 'var(--silver-gray)', lineHeight: 1.6, opacity: 0.8 }}>
                            You can upload a scan of your legal documents in the **Document Analyzer** for more precise analysis of specific clauses using advanced OCR.
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default AILegalEnginePage;
