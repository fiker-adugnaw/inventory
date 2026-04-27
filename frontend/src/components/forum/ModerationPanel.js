import React, { useState } from 'react';
import { FiFlag, FiTrash2, FiCheck, FiMoreVertical } from 'react-icons/fi';

const ModerationPanel = ({ flaggedPosts = [], onResolve }) => {
    return (
        <div className="card">
            <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Forum Moderation</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {flaggedPosts.map((post, i) => (
                    <div key={i} style={{ 
                        padding: '16px', 
                        borderRadius: 12, 
                        border: '1px solid var(--border-color)', 
                        background: '#FFF1F2' 
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--danger-red)', fontWeight: 700, fontSize: 12 }}>
                                <FiFlag size={14} /> FLAGGED: {post.reason || 'Potentially Inappropriate'}
                            </div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{post.flagCount || 1} reports</div>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{post.title}</div>
                        <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                            {post.content?.slice(0, 120)}...
                        </p>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-primary" style={{ flex: 1, background: 'var(--primary-blue)', fontSize: 11, padding: '6px 0' }} onClick={() => onResolve(post._id, 'KEEP')}>
                                <FiCheck size={12} /> Keep Post
                            </button>
                            <button className="btn" style={{ flex: 1, color: 'var(--danger-red)', border: '1px solid var(--danger-red)', background: '#fff', fontSize: 11, padding: '6px 0' }} onClick={() => onResolve(post._id, 'DELETE')}>
                                <FiTrash2 size={12} /> Remove
                            </button>
                        </div>
                    </div>
                ))}
                {flaggedPosts.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 13 }}>
                        No new items required moderation.
                    </div>
                )}
            </div>
        </div>
    );
};

export default ModerationPanel;
