import React from 'react';
import { FiStar, FiMapPin, FiCalendar, FiBriefcase } from 'react-icons/fi';

const LawyerCard = ({ lawyer, onBook, onViewProfile }) => {
    const { fullName, region, lawyerProfile = {}, averageRating, profilePicture } = lawyer;

    return (
        <div className="card" style={{ display: 'flex', gap: 16, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer', borderLeft: '4px solid transparent' }} 
             onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderLeftColor = 'var(--neon-cyan)'; e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,255,255,0.08)'; }}
             onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderLeftColor = 'transparent'; e.currentTarget.style.boxShadow = 'none'; }}>
            
            <div style={{ width: 64, height: 64, borderRadius: 12, background: 'linear-gradient(135deg, var(--space-black), #1a1a1a)', color: 'var(--neon-cyan)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 24, flexShrink: 0, boxShadow: '0 0 10px rgba(0,255,255,0.1)' }}>
                {profilePicture ? <img src={profilePicture} alt={fullName} style={{ width: '100%', height: '100%', borderRadius: 12, objectFit: 'cover' }} /> : fullName?.[0]}
            </div>

            <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                        <h4 style={{ fontWeight: 800, fontSize: 16, marginBottom: 4, color: 'white' }}>{fullName}</h4>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, letterSpacing: 0.5 }}>
                            <FiMapPin size={12} style={{ color: 'var(--neon-cyan)' }} /> {region}, Ethiopia
                        </div>
                    </div>
                    {averageRating && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(0, 255, 255, 0.08)', color: 'var(--neon-cyan)', padding: '2px 8px', borderRadius: 8, fontSize: 12, fontWeight: 800, border: '1px solid rgba(0, 255, 255, 0.2)' }}>
                            <FiStar style={{ fill: 'var(--neon-cyan)' }} size={12} /> {averageRating.toFixed(1)}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '12px 0' }}>
                    {(lawyerProfile.practiceAreas || []).slice(0, 3).map(area => (
                        <span key={area} style={{ fontSize: 10, background: 'rgba(138, 43, 226, 0.1)', color: 'var(--electric-purple)', padding: '3px 10px', borderRadius: 6, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, border: '1px solid rgba(138, 43, 226, 0.2)' }}>
                            {area}
                        </span>
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                        <FiBriefcase size={12} style={{ color: 'var(--electric-purple)' }} /> <span style={{ color: 'var(--silver-gray)', fontWeight: 600 }}>{lawyerProfile.yearsOfExperience || 0}</span> yrs exp
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-outline" onClick={(e) => { e.stopPropagation(); onViewProfile(lawyer._id); }} style={{ padding: '6px 12px', fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>Profile</button>
                        <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onBook(lawyer); }} style={{ padding: '6px 14px', fontSize: 11, fontWeight: 800, gap: 5, textTransform: 'uppercase', boxShadow: '0 0 10px var(--neon-cyan-glow)' }}>
                            <FiCalendar size={12} /> Book
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LawyerCard;
