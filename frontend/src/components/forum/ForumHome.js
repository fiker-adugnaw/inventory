import React, { useState } from 'react';
import { FiPlus, FiSearch, FiMessageSquare, FiThumbsUp, FiEye, FiTag } from 'react-icons/fi';

const CATEGORIES = ['All', 'FAMILY_LAW', 'CRIMINAL_LAW', 'CIVIL_LAW', 'EMPLOYMENT_LAW', 'PROPERTY_LAW', 'CONTRACT_LAW', 'HUMAN_RIGHTS', 'BUSINESS_LAW', 'GENERAL'];

const ForumHome = ({ posts = [], onCreatePost, onViewPost, onLike }) => {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const filtered = posts.filter(p => {
        const matchCat = category === 'All' || p.category === category;
        const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.content?.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    return (
        <div>
            <div className="page-header">
                <h2 className="page-title">Legal <span>Forum</span></h2>
                <button className="btn btn-primary" onClick={onCreatePost}><FiPlus /> New Post</button>
            </div>
            <div className="card" style={{ marginBottom: 20, background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                        <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input className="form-input" placeholder="Search forum..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38, background: 'rgba(255,255,255,0.03)', color: 'white' }} />
                    </div>
                    <select className="form-input" value={category} onChange={e => setCategory(e.target.value)} style={{ width: 'auto', background: 'rgba(255,255,255,0.03)', color: 'white' }}>
                        {CATEGORIES.map(c => <option key={c} value={c} style={{ background: 'var(--space-black)' }}>{c.replace(/_/g, ' ')}</option>)}
                    </select>
                </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {filtered.map(post => (
                    <div key={post._id} className="card" style={{ cursor: 'pointer', transition: '0.3s', borderLeft: '4px solid transparent' }} 
                        onClick={() => onViewPost?.(post._id)}
                        onMouseOver={e => { e.currentTarget.style.borderLeftColor = 'var(--neon-cyan)'; e.currentTarget.style.transform = 'translateX(5px)'; }}
                        onMouseOut={e => { e.currentTarget.style.borderLeftColor = 'transparent'; e.currentTarget.style.transform = 'translateX(0)'; }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                            <h3 style={{ fontWeight: 800, fontSize: 16, flex: 1, marginRight: 12, lineHeight: 1.4, color: 'white' }}>{post.title}</h3>
                            <span style={{ background: 'rgba(0, 255, 255, 0.1)', color: 'var(--neon-cyan)', padding: '3px 10px', borderRadius: 20, fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap', textTransform: 'uppercase', letterSpacing: 0.5 }}>{post.category?.replace(/_/g, ' ')}</span>
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--silver-gray)', lineHeight: 1.6, marginBottom: 12, opacity: 0.8 }}>
                            {post.content?.slice(0, 180)}{post.content?.length > 180 ? '…' : ''}
                        </p>
                        {post.tags?.length > 0 && (
                            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                                {post.tags.map(t => <span key={t} style={{ fontSize: 11, color: 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: 3, opacity: 0.7 }}><FiTag size={10} />{t}</span>)}
                            </div>
                        )}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
                            <div style={{ fontSize: 11, letterSpacing: 0.5 }}>by <span style={{ color: 'var(--electric-purple)', fontWeight: 600 }}>{post.author?.fullName || 'Anonymous'}</span> · {new Date(post.createdAt).toLocaleDateString()}</div>
                            <div style={{ display: 'flex', gap: 14 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiThumbsUp size={12} />{post.upvotes || 0}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiMessageSquare size={12} />{post.answers?.length || post.replyCount || 0}</span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiEye size={12} />{post.views || 0}</span>
                            </div>
                        </div>
                    </div>
                ))}
                {filtered.length === 0 && <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontSize: 14 }}>No posts found. Be the first to ask!</div>}
            </div>
        </div>
    );
};

export default ForumHome;
