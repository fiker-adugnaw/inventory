import React from 'react';
import AppointmentCard from '../appointments/AppointmentCard';
import { FiPlus, FiCalendar } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const MyAppointments = ({ appointments = [] }) => {
    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">My <span>Appointments</span></h2>
                <Link to="/smart-match" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                    <FiPlus /> New Appointment
                </Link>
            </div>

            <div className="grid-2">
                {appointments.map((appt, i) => (
                    <AppointmentCard 
                        key={i} 
                        appointment={appt} 
                        currentUserType="CLIENT" 
                    />
                ))}
            </div>

            {appointments.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: '64px 0' }}>
                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(74,108,247,0.1)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto 20px' }}>
                        <FiCalendar />
                    </div>
                    <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No Appointments Yet</h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: 24, padding: '0 20px' }}>
                        You haven't booked any legal consultations yet. Browse our directory to find a verified lawyer.
                    </p>
                    <Link to="/smart-match" className="btn btn-primary" style={{ textDecoration: 'none' }}>
                        Book Your First Session
                    </Link>
                </div>
            )}
        </div>
    );
};

export default MyAppointments;
