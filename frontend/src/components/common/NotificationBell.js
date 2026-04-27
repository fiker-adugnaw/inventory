import React, { useState } from 'react';
import { FiBell, FiCheck, FiInfo, FiAlertCircle } from 'react-icons/fi';

const NotificationBell = ({ notifications = [], onMarkRead }) => {
    const [isOpen, setIsOpen] = useState(false);
    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div style={{ position: 'relative' }}>
            <div 
                style={{ position: 'relative', cursor: 'pointer', color: 'var(--text-secondary)' }}
                onClick={() => setIsOpen(!isOpen)}
            >
                <FiBell size={20} />
                {unreadCount > 0 && (
                    <span style={{ 
                        position: 'absolute', 
                        top: -4, 
                        right: -4, 
                        width: 16, 
                        height: 16, 
                        background: 'var(--ethiopian-red)', 
                        color: '#fff', 
                        borderRadius: '50%', 
                        fontSize: 10, 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        fontWeight: 700,
                        border: '2px solid #fff'
                    }}>{unreadCount}</span>
                )}
            </div>

            {isOpen && (
                <div style={{ 
                    position: 'absolute', 
                    top: '100%', 
                    right: -10, 
                    marginTop: 12, 
                    width: 300, 
                    maxHeight: 400, 
                    overflowY: 'auto', 
                    background: '#fff', 
                    borderRadius: 12, 
                    boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
                    border: '1px solid var(--border-color)',
                    zIndex: 1000
                }}>
                    <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 800, fontSize: 14 }}>Notifications</span>
                        <span style={{ fontSize: 11, color: 'var(--primary-blue)', cursor: 'pointer' }}>Mark all as read</span>
                    </div>
                    <div>
                        {notifications.length === 0 ? (
                            <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13 }}>
                                No notifications.
                            </div>
                        ) : (
                            notifications.map((n, i) => (
                                <div key={i} style={{ 
                                    padding: '12px 16px', 
                                    borderBottom: '1px solid var(--border-color)', 
                                    background: n.read ? '#fff' : '#F8FAFF',
                                    display: 'flex',
                                    gap: 12,
                                    cursor: 'pointer'
                                }}>
                                    <div style={{ color: n.type === 'ALERT' ? 'var(--danger-red)' : 'var(--primary-blue)', marginTop: 2 }}>
                                        {n.type === 'ALERT' ? <FiAlertCircle /> : <FiInfo />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: 13, fontWeight: n.read ? 400 : 700 }}>{n.title}</div>
                                        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{n.time}</div>
                                    </div>
                                    {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary-blue)', marginTop: 6 }}></div>}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationBell;
