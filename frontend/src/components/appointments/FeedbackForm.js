import React, { useState } from 'react';
import { FiStar, FiLoader } from 'react-icons/fi';

const FeedbackForm = ({ appointmentId, lawyerName, onSubmit, loading, onClose }) => {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
    const [feedback, setFeedback] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!rating) return;
        onSubmit({ appointmentId, rating, feedback });
    };

    return (
        <div style={{ padding: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 6 }}>Rate Your Session</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 24 }}>How was your session with <strong>{lawyerName}</strong>?</p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 20 }}>
                {[1, 2, 3, 4, 5].map(s => (
                    <FiStar key={s} size={32} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)}
                        style={{ cursor: 'pointer', color: (hover || rating) >= s ? '#FBBF24' : 'var(--border-color)', fill: (hover || rating) >= s ? '#FBBF24' : 'none', transition: 'color 0.15s' }} />
                ))}
            </div>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label className="form-label">Additional Comments (optional)</label>
                    <textarea className="form-input" rows={3} placeholder="Share your experience..." value={feedback} onChange={e => setFeedback(e.target.value)} style={{ resize: 'none' }} />
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                    {onClose && <button type="button" className="btn btn-outline" onClick={onClose} style={{ flex: 1 }}>Skip</button>}
                    <button type="submit" className="btn btn-primary" disabled={!rating || loading} style={{ flex: 1 }}>
                        {loading ? <FiLoader style={{ animation: 'spin 1s linear infinite' }} /> : 'Submit Rating'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FeedbackForm;
