import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './common/LoadingSpinner';

/**
 * ProtectedRoute component - Enforces authentication, registration flow, and role-based access
 */
const ProtectedRoute = ({ children, requiredRoles = [] }) => {
    const { user, isAuthenticated, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
                <LoadingSpinner size="lg" />
            </div>
        );
    }

    if (!isAuthenticated || !user) {
        // Redirect to login but keep current location
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 1. Check Registration Flow Status
    switch (user.registrationStatus) {
        case 'PENDING_PROFILE':
            return <Navigate to="/complete-profile" replace />;
        case 'PENDING_VERIFICATION':
            return <Navigate to="/pending-approval" replace />;
        case 'REJECTED':
            return <Navigate to="/rejected" replace />;
        case 'COMPLETED':
            // Check account status for active users
            if (user.accountStatus !== 'ACTIVE') {
                if (user.accountStatus === 'SUSPENDED') {
                    return <Navigate to="/suspended" replace />;
                }
                // If accountStatus is PENDING but registration is COMPLETED (shouldn't happen with new sync, but safe fallback)
                return <Navigate to="/pending-approval" replace />;
            }
            break;
        default:
            return <Navigate to="/pending-approval" replace />;
    }

    // 2. Check Role-Based Access
    if (requiredRoles.length > 0) {
        if (!requiredRoles.includes(user.userType)) {
            return <Navigate to="/unauthorized" replace />;
        }
    }

    return children;
};

export default ProtectedRoute;
