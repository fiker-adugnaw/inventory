import React, { useState } from 'react';
import { FiSend, FiThumbsUp } from 'react-icons/fi';

const CommentSection = ({ postId, comments = [], onComment, currentUser }) => {
    const [text, setText] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim() || submitting) return;
        setSubmitting(true);
        try { await onComment?.({ postId, content: text }); setText(''); } finally { setSubmitting(false); }
    };

    return (
        <div style={{ marginTop: 20 }}>
            <h4 style={{ fontWeight: 700, marginBottom: 14, fontSize: 15 }}>Comments ({comments.length})</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {comments.map((c, i) => (
                    <div key={c._id || i} style={{ display: 'flex', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--primary-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{c.author?.fullName?.[0] || '?'}</div>
                        <div style={{ flex: 1, background: '#F8FAFF', borderRadius: 10, padding: '10px 14px' }}>
                            <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{c.author?.fullName} <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>· {new Date(c.createdAt).toLocaleDateString()}</span></div>
                            <div style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-primary)' }}>{c.content}</div>
                        </div>
                    </div>
                ))}
                {comments.length === 0 && <div style={{ color: 'var(--text-muted)', fontSize: 13, padding: '8px 0' }}>No comments yet.</div>}
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10 }}>
                <input className="form-input" placeholder="Add a comment..." value={text} onChange={e => setText(e.target.value)} style={{ flex: 1 }} required />
                <button type="submit" className="btn btn-primary" disabled={!text.trim() || submitting} style={{ padding: '10px 14px' }}><FiSend size={14} /></button>
            </form>
        </div>
    );
};

export default CommentSection;
