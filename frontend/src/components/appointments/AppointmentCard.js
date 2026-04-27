import React from 'react';
import { FiCalendar, FiClock, FiMapPin, FiVideo, FiPhone, FiMessageSquare, FiUser } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const STATUS_COLORS = {
    PENDING: { bg: 'rgba(245,158,11,0.1)', color: 'var(--warning-yellow)' },
    CONFIRMED: { bg: 'rgba(16,185,129,0.1)', color: 'var(--success-green)' },
    COMPLETED: { bg: 'rgba(74,108,247,0.1)', color: 'var(--primary-blue)' },
    CANCELLED: { bg: 'rgba(239,68,68,0.1)', color: 'var(--danger-red)' },
    IN_PROGRESS: { bg: 'rgba(16,185,129,0.1)', color: 'var(--success-green)' },
};

const TYPE_ICONS = {
    IN_PERSON: <FiMapPin />,
    VIDEO_CALL: <FiVideo />,
    PHONE_CALL: <FiPhone />,
    CHAT: <FiMessageSquare />
};

const AppointmentCard = ({ appointment, onCancel, onReschedule, currentUserType }) => {
    const { language } = useLanguage();
    const { scheduledDate, appointmentType, status, lawyer, client, caseType, description } = appointment;
    const statusStyle = STATUS_COLORS[status] || STATUS_COLORS.PENDING;
    const isProfessional = ['LAWYER', 'VOLUNTEER_ADVISOR', 'VOLUNTEER_REPRESENTATIVE'].includes(currentUserType);
    const counterpart = isProfessional ? client : lawyer;
    const date = new Date(scheduledDate);

    return (
        <div className="card" style={{ borderLeft: `4px solid ${statusStyle.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16 }}>
                        {counterpart?.fullName?.[0]?.toUpperCase() || <FiUser />}
                    </div>
                    <div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{counterpart?.fullName || '—'}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{isProfessional ? 'Client' : 'Lawyer'}</div>
                    </div>
                </div>
                <span style={{ ...statusStyle, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{status}</span>
            </div>

            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: caseType || description ? 12 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <FiCalendar style={{ color: 'var(--primary-blue)' }} />
                    {date.toLocaleDateString('en-ET', { weekday: 'short', month: 'short', day: 'numeric' })}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <FiClock style={{ color: 'var(--primary-blue)' }} />
                    {date.toLocaleTimeString('en-ET', { hour: '2-digit', minute: '2-digit' })}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
                    {TYPE_ICONS[appointmentType]}
                    {appointmentType?.replace(/_/g, ' ')}
                </div>
            </div>

            {caseType && <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}><strong>Case:</strong> {caseType}</div>}
            {description && <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.5 }}>{description}</div>}

            {status === 'PENDING' || status === 'CONFIRMED' ? (
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                    {onReschedule && <button className="btn btn-outline" onClick={() => onReschedule(appointment)} style={{ fontSize: 13, padding: '7px 14px' }}>Reschedule</button>}
                    {onCancel && <button className="btn" onClick={() => onCancel(appointment._id)} style={{ fontSize: 13, padding: '7px 14px', color: 'var(--danger-red)', border: '1px solid var(--danger-red)', background: 'transparent', borderRadius: 8 }}>Cancel</button>}
                </div>
            ) : null}
        </div>
    );
};

export default AppointmentCard;
