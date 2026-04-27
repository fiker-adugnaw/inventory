import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import LegalGuidance from '../components/ai/LegalGuidance';
import { FiBook, FiInfo } from 'react-icons/fi';

const AILegalGuidancePage = () => {
    // Mock references for a general guidance view
    const mockReferences = [
        { title: 'Ethiopian Constitution Art. 37', description: 'Right to Access to Justice for all citizens.' },
        { title: 'Federal Courts Proclamation', description: 'Defining the hierarchy and jurisdiction of federal courts.' },
        { title: 'Civil Code Art. 1', description: 'Persons: General principles of legal personality.' }
    ];

    return (
        <MainLayout>
            <div className="page-header">
                <h2 className="page-title">Legal <span>Knowledge Base</span></h2>
            </div>

            <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 300px', gap: 32 }}>
                <div>
                    <div className="card" style={{ marginBottom: 24, borderLeft: '4px solid var(--primary-blue)' }}>
                        <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 12 }}>Guidance Overview</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                            This knowledge base contains curated references to the Ethiopian Legal Code. These references are used by our AI Legal Engine to provide accurate and contextually relevant assistance.
                        </p>
                    </div>

                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <FiBook color="var(--primary-blue)" /> Key Legal References
                    </h3>
                    <LegalGuidance references={mockReferences} confidence={1.0} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="card" style={{ background: 'var(--success-green)', color: '#fff' }}>
                        <div style={{ display: 'flex', gap: 12 }}>
                            <FiInfo size={24} />
                            <div>
                                <h4 style={{ fontWeight: 700, fontSize: 15 }}>Legal Disclaimer</h4>
                                <p style={{ fontSize: 11, marginTop: 6, opacity: 0.9 }}>
                                    The information provided here is for informational purposes only and does not constitute formal legal advice.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default AILegalGuidancePage;
