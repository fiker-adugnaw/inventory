import React, { useState } from 'react';
import { FiSearch, FiMail, FiPhone, FiChevronRight, FiUser } from 'react-icons/fi';

const ClientList = ({ clients = [] }) => {
    const [search, setSearch] = useState('');

    const filtered = clients.filter(c => 
        c.fullName?.toLowerCase().includes(search.toLowerCase()) || 
        c.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700 }}>My Clients</h3>
                <div style={{ position: 'relative', width: 240 }}>
                    <FiSearch style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input 
                        type="text" 
                        placeholder="Search clients..." 
                        className="form-input" 
                        style={{ paddingLeft: 34, fontSize: 13 }}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {filtered.map((client, i) => (
                    <div key={i} style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 16, 
                        padding: '14px', 
                        borderRadius: 12, 
                        background: '#fff',
                        border: '1px solid var(--border-color)',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-blue)'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-color)'}
                    >
                        <div style={{ 
                            width: 44, 
                            height: 44, 
                            borderRadius: '50%', 
                            background: 'var(--primary-blue)', 
                            color: '#fff', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: 18
                        }}>
                            {client.fullName?.[0] || 'C'}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{client.fullName}</div>
                            <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <FiMail size={12} /> {client.email}
                                </div>
                                {client.phone && (
                                    <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                        <FiPhone size={12} /> {client.phone}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div style={{ textAlign: 'right', paddingRight: 8 }}>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Active Cases</div>
                            <div style={{ fontWeight: 800, color: 'var(--primary-blue)' }}>{client.activeCases || 1}</div>
                        </div>
                        <FiChevronRight color="var(--text-muted)" />
                    </div>
                ))}
            </div>
            {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
                    No clients found.
                </div>
            )}
        </div>
    );
};

export default ClientList;
