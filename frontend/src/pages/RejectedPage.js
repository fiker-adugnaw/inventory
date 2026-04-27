import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const RejectedPage = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <div style={{ textAlign: 'center', maxWidth: 500, padding: 40, background: 'rgba(30,30,45,0.7)', borderRadius: 20, border: '1px solid #DC143C' }}>
                <div style={{ fontSize: 60, marginBottom: 20 }}>❌</div>
                <h1 style={{ color: 'white', marginBottom: 15 }}>Application Rejected</h1>
                <p style={{ color: '#DC143C', fontWeight: 700, marginBottom: 10 }}>Reason: {user?.rejectionReason || 'Incomplete details'}</p>
                <p style={{ color: '#888', lineHeight: 1.6 }}>
                    You can contact support or appeal this decision.
                </p>
                <div style={{ marginTop: 30, display: 'flex', gap: 15, justifyContent: 'center' }}>
                    <button onClick={logout} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #333', background: 'none', color: '#888', cursor: 'pointer' }}>Logout</button>
                    <button onClick={() => navigate('/support')} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#DC143C', color: 'white', cursor: 'pointer' }}>Contact Support</button>
                </div>
            </div>
        </div>
    );
};

export default RejectedPage;
