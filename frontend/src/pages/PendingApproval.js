import React from 'react';
import { useAuth } from '../hooks/useAuth';

const PendingApproval = () => {
    const { user, logout } = useAuth();

    return (
        <div style={{ minHeight: '100vh', background: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <div style={{ textAlign: 'center', maxWidth: 500, padding: 40, background: 'rgba(30,30,45,0.7)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ fontSize: 60, marginBottom: 20 }}>⏳</div>
                <h1 style={{ color: 'white', marginBottom: 15 }}>Under Review</h1>
                <p style={{ color: '#888', lineHeight: 1.6 }}>
                    Hello {user?.fullName}, your professional profile as a <strong>{user?.userType}</strong> is currently being reviewed.
                </p>
                <div style={{ marginTop: 30, display: 'flex', gap: 15, justifyContent: 'center' }}>
                    <button onClick={logout} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid #333', background: 'none', color: '#888', cursor: 'pointer' }}>Logout</button>
                    <button onClick={() => window.location.reload()} style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', background: '#2E8B57', color: 'white', cursor: 'pointer' }}>Refresh Status</button>
                </div>
            </div>
        </div>
    );
};

export default PendingApproval;
