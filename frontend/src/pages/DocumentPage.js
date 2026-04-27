import React from 'react';
import MainLayout from '../components/layout/MainLayout';
import MyDocuments from '../components/client/MyDocuments';

const DocumentPage = () => {
    return (
        <MainLayout>
            <div className="page-header">
                <h2 className="page-title">Electronic <span>Evidence Repository</span></h2>
            </div>
            
            <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }}>
                <MyDocuments />
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="card" style={{ background: '#F0F9FF', border: '1px solid #BAE6FD', padding: 24 }}>
                        <h3 style={{ fontWeight: 800, fontSize: 18, color: '#0369A1', marginBottom: 12 }}>Secure Storage</h3>
                        <p style={{ fontSize: 13, color: '#075985', lineHeight: 1.6, marginBottom: 16 }}>
                            Your documents are stored with bank-level encryption. Only those with explicit permission can access your evidence files.
                        </p>
                        <ul style={{ fontSize: 12, color: '#0369A1', paddingLeft: 20, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                            <li>Encrypted at rest</li>
                            <li>Two-factor authentication</li>
                            <li>Audit logs for access</li>
                        </ul>
                    </div>

                    <div className="card">
                        <h4 style={{ fontWeight: 700, marginBottom: 12 }}>File Requirements</h4>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>
                            Accepted formats: PDF, PNG, JPG, DOCX.<br />
                            Max file size: 25MB per document.<br />
                            Avoid uploading password-protected files.
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default DocumentPage;
