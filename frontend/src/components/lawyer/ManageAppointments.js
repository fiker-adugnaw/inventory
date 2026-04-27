import React, { useState } from 'react';
import AppointmentCard from '../appointments/AppointmentCard';
import { FiCalendar, FiFilter, FiCheckCircle, FiXCircle, FiClock } from 'react-icons/fi';

const ManageAppointments = ({ appointments = [], onUpdateStatus }) => {
    const [filter, setFilter] = useState('ALL');

    const filtered = appointments.filter(a => filter === 'ALL' || a.status === filter);

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Manage <span>Appointments</span></h2>
                <div style={{ display: 'flex', gap: 8 }}>
                    {['ALL', 'PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map(f => (
                        <button 
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`btn ${filter === f ? 'btn-primary' : 'btn-outline'}`}
                            style={{ fontSize: 12, padding: '6px 12px' }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid-2">
                {filtered.map((appt, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                        <AppointmentCard 
                            appointment={appt} 
                            currentUserType="LAWYER"
                        />
                        {appt.status === 'PENDING' && (
                            <div style={{ 
                                display: 'flex', 
                                gap: 8, 
                                marginTop: -12, 
                                padding: '0 20px 20px',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <button 
                                    className="btn btn-primary" 
                                    style={{ flex: 1, background: 'var(--success-green)', gap: 6 }}
                                    onClick={() => onUpdateStatus(appt._id, 'CONFIRMED')}
                                >
                                    <FiCheckCircle size={14} /> Accept
                                </button>
                                <button 
                                    className="btn" 
                                    style={{ flex: 1, color: 'var(--danger-red)', border: '1px solid var(--danger-red)', background: '#fff', gap: 6 }}
                                    onClick={() => onUpdateStatus(appt._id, 'CANCELLED')}
                                >
                                    <FiXCircle size={14} /> Decline
                                </button>
                            </div>
                        )}
                        {appt.status === 'CONFIRMED' && (
                            <div style={{ 
                                display: 'flex', 
                                gap: 8, 
                                marginTop: -12, 
                                padding: '0 20px 20px',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <button 
                                    className="btn btn-primary" 
                                    style={{ flex: 1, gap: 6 }}
                                    onClick={() => onUpdateStatus(appt._id, 'COMPLETED')}
                                >
                                    <FiCheckCircle size={14} /> Mark as Completed
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            
            {filtered.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: '48px 0', color: 'var(--text-muted)' }}>
                    No appointments found for this filter.
                </div>
            )}
        </div>
    );
};

export default ManageAppointments;
