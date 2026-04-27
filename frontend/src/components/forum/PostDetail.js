import React, { useState } from 'react';
import { FiThumbsUp, FiMessageSquare, FiFlag, FiSend } from 'react-icons/fi';

const PostDetail = ({ post, onAnswer, onLike, onFlag, currentUser }) => {
    const [answer, setAnswer] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (!post) return null;

    const handleAnswer = async (e) => {
        e.preventDefault();
        if (!answer.trim() || submitting) return;
        setSubmitting(true);
        try { await onAnswer?.({ postId: post._id, content: answer }); setAnswer(''); } finally { setSubmitting(false); }
    };

    return (
        <div>
            {/* Main Post */}
            <div className="card" style={{ marginBottom: 24, borderLeft: '4px solid var(--neon-cyan)', boxShadow: '0 0 20px rgba(0,255,255,0.1)' }}>
                <span style={{ background: 'rgba(0, 255, 255, 0.1)', color: 'var(--neon-cyan)', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{post.category?.replace(/_/g, ' ')}</span>
                <h2 style={{ fontWeight: 800, fontSize: 24, margin: '16px 0 8px', color: 'white', letterSpacing: 1 }}>{post.title}</h2>
                <div style={{ color: 'var(--text-muted)', fontSize: 12, marginBottom: 20 }}>
                    by <span style={{ color: 'var(--electric-purple)', fontWeight: 600 }}>{post.author?.fullName}</span> · {new Date(post.createdAt).toLocaleDateString()} · {post.views || 0} views
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--silver-gray)', marginBottom: 24, opacity: 0.9 }}>{post.content}</p>
                <div style={{ display: 'flex', gap: 16, paddingTop: 16, borderTop: '1px solid var(--border-color)' }}>
                    <button onClick={() => onLike?.(post._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--neon-cyan)', transition: '0.3s' }} onMouseOver={e => e.target.style.textShadow = '0 0 8px var(--neon-cyan-glow)'} onMouseOut={e => e.target.style.textShadow = 'none'}>
                        <FiThumbsUp size={16} />{post.upvotes || 0} Helpful
                    </button>
                    <button onClick={() => onFlag?.(post._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', transition: '0.3s' }} onMouseOver={e => e.target.style.color = 'var(--danger-red)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}>
                        <FiFlag size={16} />Report
                    </button>
                </div>
            </div>

            {/* Answers */}
            <h3 style={{ fontWeight: 800, fontSize: 18, marginBottom: 16, color: 'white', display: 'flex', alignItems: 'center', gap: 10 }}>
                <FiMessageSquare style={{ color: 'var(--neon-cyan)' }} />
                <span>{post.answers?.length || 0} </span>
                <span style={{ color: 'var(--neon-cyan)' }}>Answers</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
                {(post.answers || []).map((a, i) => (
                    <div key={a._id || i} className="card" style={{ 
                        borderLeft: a.isExpertAnswer ? '4px solid var(--success-green)' : '1px solid var(--border-color)',
                        background: a.isExpertAnswer ? 'rgba(16, 185, 129, 0.03)' : 'rgba(255, 255, 255, 0.02)',
                        boxShadow: a.isExpertAnswer ? '0 0 15px rgba(16, 185, 129, 0.1)' : 'none'
                    }}>
                        {a.isExpertAnswer && <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--success-green)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 1 }}>✓ Verified Legal Expert Answer</div>}
                        <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--silver-gray)', marginBottom: 14, opacity: 0.9 }}>{a.content}</p>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                            by <span style={{ color: 'var(--neon-cyan)', fontWeight: 600 }}>{a.author?.fullName}</span> <span style={{ opacity: 0.7 }}>({a.author?.userType})</span> · {new Date(a.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                ))}
            </div>

            {/* Answer Form */}
            <div className="card" style={{ borderTop: '4px solid var(--electric-purple)', boxShadow: '0 0 20px rgba(138, 43, 226, 0.1)' }}>
                <h4 style={{ fontWeight: 800, fontSize: 16, marginBottom: 16, color: 'white', letterSpacing: 0.5 }}>Contribute your <span style={{ color: 'var(--neon-cyan)' }}>Legal Insight</span></h4>
                <form onSubmit={handleAnswer}>
                    <textarea 
                        className="form-input" 
                        rows={4} 
                        value={answer} 
                        onChange={e => setAnswer(e.target.value)} 
                        placeholder="Share your legal knowledge or experience. Remember this is general information only..." 
                        required 
                        style={{ resize: 'vertical', marginBottom: 16, background: 'rgba(255,255,255,0.03)', color: 'white' }} 
                    />
                    <button type="submit" className="btn btn-primary" disabled={!answer.trim() || submitting} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', boxShadow: answer.trim() ? '0 0 15px var(--neon-cyan-glow)' : 'none' }}>
                        {submitting ? <FiLoader className="spin" /> : <FiSend />}
                        Submit Answer
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PostDetail;
