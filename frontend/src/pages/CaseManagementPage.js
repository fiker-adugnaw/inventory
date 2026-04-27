import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import CaseHistory from '../components/client/CaseHistory';
import { FiPlus, FiFilter, FiSearch, FiFolder } from 'react-icons/fi';
import clientService from '../services/clientService';

const CaseManagementPage = () => {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const location = useLocation();
    
    const queryParams = new URLSearchParams(location.search);
    const filterParam = queryParams.get('filter');

    useEffect(() => {
        const fetchRecentCases = async () => {
            try {
                const data = await clientService.getCaseHistory();
                setCases(data?.data?.cases || []);
            } catch (err) {
                console.error("Failed to fetch cases", err);
                // Fallback mock data
                setCases([
                    { id: 1, caseTitle: 'Property Dispute - Bole', lawyerName: 'Abebe B.', lastUpdate: '2026-03-20', status: 'ACTIVE' },
                    { id: 2, caseTitle: 'Business Reg.', lawyerName: 'Sara Y.', lastUpdate: '2026-03-18', status: 'RESOLVED' }
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchRecentCases();
    }, []);

    return (
        <MainLayout>
            <div className="page-header">
                <h2 className="page-title">Case <span style={{ color: 'var(--neon-cyan)' }}>Management</span></h2>
                <button 
                    className="btn btn-primary" 
                    onClick={() => navigate('/document-analyzer')}
                    style={{ boxShadow: '0 0 15px var(--neon-cyan-glow)', gap: 10, padding: '10px 24px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}
                >
                    <FiPlus strokeWidth={3} /> Initialize Protocol
                </button>
            </div>

            <div className="grid-layout" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: 24 }}>
                {/* Main Content: Case List */}
                <div>
                    <div className="card" style={{ marginBottom: 24, display: 'flex', gap: 12, padding: '8px 12px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)' }}>
                        <div style={{ flex: 1, position: 'relative' }}>
                            <FiSearch style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--neon-cyan)', opacity: 0.7 }} />
                            <input 
                                type="text" 
                                placeholder="Scan for case title or neural ID..." 
                                className="form-input" 
                                style={{ paddingLeft: 42, marginBottom: 0, background: 'transparent', border: 'none', color: 'white', fontWeight: 600 }} 
                            />
                        </div>
                        <button className="btn btn-outline" style={{ gap: 8, padding: '8px 16px', fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}><FiFilter /> Layer</button>
                    </div>

                    <CaseHistory cases={filterParam === 'resolved' ? cases.filter(c => c.status === 'RESOLVED') : cases} />
                </div>

                {/* Sidebar: Stats & Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="card" style={{ background: 'linear-gradient(135deg, var(--electric-purple), #5e1cb3)', color: '#fff', border: 'none', boxShadow: '0 0 30px rgba(138, 43, 226, 0.2)' }}>
                        <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 14, letterSpacing: 1, textTransform: 'uppercase' }}>Case Oversight</h3>
                        <p style={{ opacity: 0.8, fontSize: 13, lineHeight: 1.7, marginBottom: 24, color: '#e0c7ff' }}>
                            Monitor the trajectory of active legal sequences and maintain direct synchronization with your assigned counsel.
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: 20 }}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 900, fontSize: 24, textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                                    {Array.isArray(cases) ? cases.filter(c => c.status === 'ACTIVE').length : 0}
                                </div>
                                <div style={{ fontSize: 10, textTransform: 'uppercase', fontWeight: 800, letterSpacing: 1, marginTop: 4 }}>Active</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 900, fontSize: 24, textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                                    {Array.isArray(cases) ? cases.filter(c => c.status === 'RESOLVED').length : 0}
                                </div>
                                <div style={{ fontSize: 10, textTransform: 'uppercase', fontWeight: 800, letterSpacing: 1, marginTop: 4 }}>Resolved</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontWeight: 900, fontSize: 24, textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                                    {Array.isArray(cases) ? cases.length : 0}
                                </div>
                                <div style={{ fontSize: 10, textTransform: 'uppercase', fontWeight: 800, letterSpacing: 1, marginTop: 4 }}>Total</div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h4 style={{ fontWeight: 700, marginBottom: 16 }}>Documentation Policy</h4>
                        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                            All uploaded documents are encrypted and stored according to Ethiopian data privacy standards. Share case folders only with verified lawyers.
                        </p>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

export default CaseManagementPage;
