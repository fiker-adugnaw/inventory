import React, { useState } from 'react';
import { FiSearch, FiFilter, FiMoreVertical, FiUser, FiUserX, FiEdit2 } from 'react-icons/fi';

const USER_TYPE_COLORS = { CLIENT: '#3B82F6', LAWYER: '#10B981', ADMIN: '#8B5CF6', VOLUNTEER_ADVISOR: '#F59E0B', VOLUNTEER_REPRESENTATIVE: '#EF4444' };

const UserManagement = ({ users = [], onDeactivate, onActivate, onEdit, loading }) => {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('ALL');

    const filtered = users.filter(u => {
        const matchSearch = u.fullName?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'ALL' || u.userType === filter;
        return matchSearch && matchFilter;
    });

    return (
        <div className="card">
            <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                    <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input className="form-input" placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
                </div>
                <select className="form-input" value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 'auto' }}>
                    <option value="ALL">All Types</option>
                    <option value="CLIENT">Clients</option>
                    <option value="LAWYER">Lawyers</option>
                    <option value="VOLUNTEER_ADVISOR">Volunteer Advisors</option>
                    <option value="VOLUNTEER_REPRESENTATIVE">Volunteer Representatives</option>
                    <option value="ADMIN">Admins</option>
                </select>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                            {['User', 'Email', 'Type', 'Status', 'Joined', 'Actions'].map(h => (
                                <th key={h} style={{ textAlign: 'left', padding: '10px 12px', fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(u => (
                            <tr key={u._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                                <td style={{ padding: '12px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: USER_TYPE_COLORS[u.userType] || '#ccc', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>{u.fullName?.[0] || '?'}</div>
                                        <span style={{ fontWeight: 600, fontSize: 14 }}>{u.fullName}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '12px', fontSize: 13, color: 'var(--text-secondary)' }}>{u.email}</td>
                                <td style={{ padding: '12px' }}><span style={{ fontSize: 12, fontWeight: 600, color: USER_TYPE_COLORS[u.userType] || '#555', background: `${USER_TYPE_COLORS[u.userType]}15`, padding: '3px 10px', borderRadius: 20 }}>{u.userType}</span></td>
                                <td style={{ padding: '12px' }}><span className={`status-badge ${u.isActive ? 'status-active' : 'status-inactive'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                                <td style={{ padding: '12px', fontSize: 13, color: 'var(--text-muted)' }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                                <td style={{ padding: '12px' }}>
                                    <div style={{ display: 'flex', gap: 6 }}>
                                        <button title="Edit" onClick={() => onEdit?.(u)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-blue)', padding: 6 }}><FiEdit2 size={15} /></button>
                                        {u.isActive
                                            ? <button title="Deactivate" onClick={() => onDeactivate?.(u._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-red)', padding: 6 }}><FiUserX size={15} /></button>
                                            : <button title="Activate" onClick={() => onActivate?.(u._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--success-green)', padding: 6 }}><FiUser size={15} /></button>
                                        }
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filtered.length === 0 && <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)', fontSize: 14 }}>No users found.</div>}
            </div>
        </div>
    );
};

export default UserManagement;
