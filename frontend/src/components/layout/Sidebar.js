import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    FiHome,
    FiCpu,
    FiFileText,
    FiFolder,
    FiUsers,
    FiLogOut,
    FiChevronLeft,
    FiChevronRight,
    FiActivity
} from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import './Sidebar.css';

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();
    const { t } = useLanguage();

    const menuItems = [
        { path: '/dashboard', icon: <FiHome />, label: 'Dashboard' },
        { path: '/ai-consultations', icon: <FiCpu />, label: 'AI Legal Engine' },
        { path: '/document-analyzer', icon: <FiFileText />, label: 'Documents' },
        { path: '/case-management', icon: <FiFolder />, label: 'Case Management' },
        { path: '/smart-match', icon: <FiUsers />, label: 'Smart Match' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <div
            className="sidebar"
            style={{ width: collapsed ? '80px' : '220px', transition: 'width 0.3s ease' }}
        >
            {/* Logo Area */}
            <div className="sidebar-logo">
                <div className="logo">
                    <div className="logo-icon">⚖️</div>
                    {!collapsed && (
                        <div>
                            <div className="logo-text">LegalAI</div>
                            <div className="logo-text-small">Intelligence Platform</div>
                        </div>
                    )}
                </div>
            </div>

            {/* User Profile Section */}
            <div className="sidebar-user" style={{ margin: collapsed ? '16px 8px' : '16px', padding: collapsed ? '12px 8px' : '16px 20px' }}>
                <div className="user-avatar">
                    {user?.fullName?.[0] || 'K'}
                </div>
                {!collapsed && (
                    <div className="user-info">
                        <div className="user-name">{user?.fullName || 'User'}</div>
                        <div className="user-role">{user?.userType || 'CLIENT'}</div>
                    </div>
                )}
            </div>

            {/* Navigation Menu */}
            <nav className="sidebar-nav">
                <ul className="nav-menu">
                    {menuItems.map((item) => (
                        <li key={item.path} className="nav-item">
                            <Link
                                to={item.path}
                                className={`nav-link ${isActive(item.path) ? 'active' : ''}`}
                                style={collapsed ? { justifyContent: 'center', padding: '12px 0' } : {}}
                            >
                                <span className="nav-icon">{item.icon}</span>
                                {!collapsed && <span className="nav-text">{item.label}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* System Status */}
            <div className="system-status">
                {!collapsed && (
                    <div className="status-title">System Status</div>
                )}
                <div className="status-item" style={collapsed ? { justifyContent: 'center' } : {}}>
                    <span className="status-dot active"></span>
                    {!collapsed && (
                        <div>
                            <div className="status-text">AI Engine Active</div>
                            <div className="status-subtext">All systems operational</div>
                        </div>
                    )}
                </div>
            </div>

            {/* Sign Out Button */}
            <div
                className="signout-btn"
                style={collapsed ? { justifyContent: 'center', margin: '16px 8px' } : {}}
                onClick={logout}
            >
                <FiLogOut className="nav-icon" />
                {!collapsed && <span className="nav-text">Logout</span>}
            </div>

            {/* Collapse Toggle */}
            <div
                className="collapse-toggle"
                onClick={() => setCollapsed(!collapsed)}
            >
                {collapsed ? <FiChevronRight size={14} /> : <FiChevronLeft size={14} />}
            </div>
        </div>
    );
};

export default Sidebar;
