import React from 'react';
import VolunteerDashboard from './VolunteerDashboard';
import AuthorizationStatus from './AuthorizationStatus';
import { FiPlus, FiAlertCircle } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const RepresentativeDashboard = ({ stats = {}, auth = {}, sessions = [], onViewSessions }) => {
    const navigate = useNavigate();
    return (
        <div>
            <VolunteerDashboard 
                stats={stats} 
                sessions={sessions} 
                onViewSessions={onViewSessions}
            />

            <div className="grid-2" style={{ marginTop: 24 }}>
                {/* Auth Status Check */}
                <AuthorizationStatus 
                    status={auth.status} 
                    advisorName={auth.advisorName}
                    validUntil={auth.validUntil}
                />

                {/* Available Pro-Bono Tasks */}
                <div className="card" style={{ background: 'var(--primary-blue)', color: '#fff' }}>
                    <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 12 }}>Help Others</h3>
                    <p style={{ opacity: 0.9, fontSize: 14, marginBottom: 20, lineHeight: 1.6 }}>
                        There are currently <strong>5</strong> open requests for pro-bono legal assistance in your region.
                    </p>
                    <button 
                        className="btn" 
                        onClick={() => navigate('/case-management')}
                        style={{ background: '#fff', color: 'var(--primary-blue)', width: '100%', fontWeight: 700 }}
                    >
                        <FiPlus /> Browse Available Cases
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RepresentativeDashboard;
