import React from 'react';
import { FiCalendar, FiClock, FiUser, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const UpcomingAppointments = ({ appointments = [] }) => {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 800, fontSize: 18, color: 'white', letterSpacing: 1 }}>Upcoming <span>Appointments</span></h3>
                <Link to="/appointments" className="btn btn-outline" style={{ fontSize: 11, padding: '6px 12px', textDecoration: 'none' }}>
                    View All <FiArrowRight size={12} />
                </Link>
            </div>
            
            {appointments.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
                    No upcoming appointments.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {appointments.map((appt, i) => (
                        <div key={i} style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 12, 
                            padding: '12px', 
                            borderRadius: 10, 
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid var(--border-color)',
                            transition: '0.3s'
                        }}>
                            <div style={{ 
                                width: 40, 
                                height: 40, 
                                borderRadius: '50%', 
                                background: 'var(--electric-purple)', 
                                color: '#fff', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                flexShrink: 0,
                                fontWeight: 700,
                                fontSize: 16,
                                boxShadow: '0 0 10px var(--electric-purple-glow)'
                            }}>
                                {appt.lawyer?.fullName?.[0] || appt.client?.fullName?.[0] || 'A'}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>
                                    {appt.lawyer?.fullName || appt.client?.fullName || 'Anonymous'}
                                </div>
                                <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <FiCalendar size={11} color="var(--primary-blue)" /> {appt.date}
                                    </div>
                                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <FiClock size={11} color="var(--primary-blue)" /> {appt.time}
                                    </div>
                                </div>
                            </div>
                            <span style={{ 
                                background: 'rgba(16,185,129,0.1)', 
                                color: 'var(--success-green)', 
                                padding: '4px 10px', 
                                borderRadius: 12, 
                                fontSize: 11, 
                                fontWeight: 600,
                                whiteSpace: 'nowrap'
                            }}>
                                {appt.status}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UpcomingAppointments;
