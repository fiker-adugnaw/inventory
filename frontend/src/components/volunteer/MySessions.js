import React from 'react';
import AppointmentCard from '../appointments/AppointmentCard';
import { FiCalendar, FiClock, FiCheckCircle } from 'react-icons/fi';

const MySessions = ({ sessions = [], onComplete }) => {
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">My <span>Volunteer Sessions</span></h2>
            </div>

            <div className="grid-2">
                {sessions.map((session, i) => (
                    <div key={i}>
                        <AppointmentCard 
                            appointment={session} 
                            currentUserType="LAWYER" // Volunteers use a similar view
                        />
                        {session.status === 'CONFIRMED' && (
                            <div style={{ padding: '0 20px 20px', marginTop: -12 }}>
                                <button className="btn btn-primary" style={{ width: '100%', gap: 6 }} onClick={() => onComplete(session._id)}>
                                    <FiCheckCircle /> Mark Session Completed
                                </button>
                            </div>
                        )}
                    </div>
                ))}
                {sessions.length === 0 && (
                    <div className="card" style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--text-muted)', gridColumn: 'span 2' }}>
                        <FiCalendar size={48} style={{ opacity: 0.1, marginBottom: 16 }} />
                        <p>No active or past sessions found. Once you accept a task, it will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MySessions;
