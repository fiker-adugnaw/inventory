import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

/**
 * PrivateRoute - Protects routes requiring authentication.
 * Optionally accepts a `role` prop to additionally enforce role-based access.
 * Renders a LoadingSpinner while auth state is resolving.
 */
const PrivateRoute = ({ children, role }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column', gap: 12 }}>
                <div className="spinner" />
                <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>Verifying access…</span>
            </div>
        );
    }

    if (!user) return <Navigate to="/login" replace />;
    if (role && user.userType !== role) return <Navigate to="/dashboard" replace />;

    return children;
};

export default PrivateRoute;
