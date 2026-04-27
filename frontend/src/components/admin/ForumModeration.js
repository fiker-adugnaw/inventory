import React, { useState } from 'react';
import { FiFlag, FiCheck, FiTrash2, FiEye } from 'react-icons/fi';

const ForumModeration = ({ flaggedPosts = [], onApprove, onDelete, onView }) => {
    const [filter, setFilter] = useState('ALL');

    const filtered = flaggedPosts.filter(p => filter === 'ALL' || p.status === filter);

    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FiFlag style={{ color: 'var(--danger-red)' }} />Forum Moderation</h3>
                <select className="form-input" value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 'auto', fontSize: 13, padding: '7px 12px' }}>
                    <option value="ALL">All Flagged</option>
                    <option value="PENDING_REVIEW">Pending Review</option>
                    <option value="ACTIVE">Active</option>
                </select>
            </div>
            {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)' }}>No flagged posts to review 🎉</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {filtered.map(post => (
                    <div key={post._id} style={{ border: '1px solid var(--border-color)', borderRadius: 10, padding: '14px 16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{post.title}</div>
                                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>by {post.author?.fullName} · {post.flags?.length || 0} flag(s) · {post.category}</div>
                            </div>
                            <span style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--danger-red)', padding: '2px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Flagged</span>
                        </div>
                        <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 12 }}>
                            {post.content?.length > 200 ? post.content.slice(0, 200) + '…' : post.content}
                        </p>
                        {post.flags?.length > 0 && (
                            <div style={{ marginBottom: 12 }}>
                                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>REPORTED REASONS:</div>
                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                    {post.flags.map((f, i) => <span key={i} style={{ background: 'rgba(239,68,68,0.08)', color: 'var(--danger-red)', padding: '3px 10px', borderRadius: 20, fontSize: 12 }}>{f.reason}</span>)}
                                </div>
                            </div>
                        )}
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-outline" onClick={() => onView?.(post._id)} style={{ fontSize: 13, padding: '7px 12px', display: 'flex', alignItems: 'center', gap: 5 }}><FiEye size={13} />View</button>
                            <button className="btn" onClick={() => onApprove?.(post._id)} style={{ fontSize: 13, padding: '7px 12px', background: 'rgba(16,185,129,0.1)', color: 'var(--success-green)', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}><FiCheck size={13} />Keep</button>
                            <button className="btn" onClick={() => onDelete?.(post._id)} style={{ fontSize: 13, padding: '7px 12px', background: 'rgba(239,68,68,0.1)', color: 'var(--danger-red)', border: 'none', borderRadius: 8, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}><FiTrash2 size={13} />Remove</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ForumModeration;
