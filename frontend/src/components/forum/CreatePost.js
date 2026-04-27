import React, { useState } from 'react';
import { FiLoader } from 'react-icons/fi';

const CATEGORIES = ['FAMILY_LAW', 'CRIMINAL_LAW', 'CIVIL_LAW', 'EMPLOYMENT_LAW', 'PROPERTY_LAW', 'CONTRACT_LAW', 'HUMAN_RIGHTS', 'IMMIGRATION', 'BUSINESS_LAW', 'GENERAL'];

const CreatePost = ({ onSubmit, loading, onCancel }) => {
    const [form, setForm] = useState({ title: '', content: '', category: 'GENERAL', language: 'English', tags: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const tags = form.tags.split(',').map(t => t.trim()).filter(Boolean);
        onSubmit({ ...form, tags });
    };

    return (
        <div className="card" style={{ maxWidth: 700, borderTop: '4px solid var(--electric-purple)', boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}>
            <h3 style={{ fontWeight: 800, fontSize: 20, marginBottom: 24, color: 'white', letterSpacing: 1 }}>📝 Create New <span style={{ color: 'var(--neon-cyan)' }}>Forum Post</span></h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Title *</label>
                    <input className="form-input" placeholder="State your legal question clearly..." value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} required minLength={5} maxLength={150} />
                </div>
                <div className="grid-2" style={{ gap: 16 }}>
                    <div className="form-group">
                        <label className="form-label">Category *</label>
                        <select className="form-input" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                            {CATEGORIES.map(c => <option key={c} value={c}>{c.replace(/_/g, ' ')}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Language</label>
                        <select className="form-input" value={form.language} onChange={e => setForm(p => ({ ...p, language: e.target.value }))}>
                            <option>English</option>
                            <option>Amharic</option>
                        </select>
                    </div>
                </div>
                <div className="form-group">
                    <label className="form-label">Question / Content *</label>
                    <textarea className="form-input" rows={6} placeholder="Describe your legal situation in detail. Include relevant facts and context..." value={form.content} onChange={e => setForm(p => ({ ...p, content: e.target.value }))} required minLength={10} style={{ resize: 'vertical' }} />
                </div>
                <div className="form-group">
                    <label className="form-label">Tags (comma-separated)</label>
                    <input className="form-input" placeholder="e.g. divorce, custody, property rights" value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} />
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                    {onCancel && <button type="button" className="btn btn-outline" onClick={onCancel} style={{ flex: 1 }}>Cancel</button>}
                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1, boxShadow: '0 0 15px var(--neon-cyan-glow)' }}>
                        {loading ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : 'Post Question'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreatePost;
