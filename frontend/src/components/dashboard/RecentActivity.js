import { FiMessageSquare, FiCalendar, FiFileText, FiUserCheck, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const ACTIVITY_ICONS = {
    APPOINTMENT: <FiCalendar />,
    FORUM: <FiMessageSquare />,
    DOCUMENT: <FiFileText />,
    VERIFICATION: <FiUserCheck />
};

const RecentActivity = ({ activities = [] }) => {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700 }}>Recent Activity</h3>
                <Link to="/profile" style={{ textDecoration: 'none' }}>
                    <button className="btn btn-outline" style={{ fontSize: 12, padding: '4px 10px' }}>
                        View All <FiArrowRight size={12} />
                    </button>
                </Link>
            </div>
            
            {activities.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
                    No recent activities found.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {activities.map((activity, i) => (
                        <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                            <div style={{ 
                                width: 32, 
                                height: 32, 
                                borderRadius: 8, 
                                background: 'rgba(74,108,247,0.1)', 
                                color: 'var(--primary-blue)', 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center',
                                flexShrink: 0,
                                fontSize: 14
                            }}>
                                {ACTIVITY_ICONS[activity.type] || <FiActivity />}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)' }}>
                                    {activity.title}
                                </div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                                    {activity.description}
                                </div>
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                                {activity.time}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default RecentActivity;
