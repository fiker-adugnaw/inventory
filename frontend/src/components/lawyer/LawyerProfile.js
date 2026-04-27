import React from 'react';
import { FiStar, FiMapPin, FiCalendar, FiMessageSquare } from 'react-icons/fi';

const LawyerProfile = ({ lawyer, onBook, onMessage }) => {
    if (!lawyer) return null;
    const { fullName, email, region, city, lawyerProfile = {}, averageRating, profilePicture, verificationStatus } = lawyer;

    return (
        <div>
            {/* Header */}
            <div className="card" style={{ background: 'linear-gradient(135deg, #1a3c6e, var(--primary-blue))', color: '#fff', marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                    <div style={{ width: 90, height: 90, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 36, border: '3px solid rgba(255,255,255,0.4)', flexShrink: 0, overflow: 'hidden' }}>
                        {profilePicture ? <img src={profilePicture} alt={fullName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : fullName?.[0]}
                    </div>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                            <h1 style={{ fontSize: 22, fontWeight: 800 }}>{fullName}</h1>
                            {verificationStatus === 'APPROVED' && <span style={{ background: 'rgba(16,185,129,0.3)', border: '1px solid rgba(16,185,129,0.5)', color: '#fff', fontSize: 11, padding: '2px 10px', borderRadius: 20, fontWeight: 700 }}>✓ VERIFIED</span>}
                        </div>
                        <div style={{ opacity: 0.85, fontSize: 13, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}><FiMapPin size={12} />{city ? `${city}, ` : ''}{region}, Ethiopia</div>
                        {averageRating && <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}><FiStar style={{ fill: '#FBBF24', color: '#FBBF24' }} size={14} /><span style={{ fontWeight: 700 }}>{averageRating.toFixed(1)}</span><span style={{ opacity: 0.75, fontSize: 12 }}>({lawyer.reviewCount || 0} reviews)</span></div>}
                    </div>
                    <div style={{ display: 'flex', gap: 10 }}>
                        {onMessage && <button className="btn" onClick={() => onMessage(lawyer)} style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', gap: 6, backdropFilter: 'blur(10px)' }}><FiMessageSquare size={14} />Message</button>}
                        {onBook && <button className="btn" onClick={() => onBook(lawyer)} style={{ background: '#fff', color: 'var(--primary-blue)', fontWeight: 700, gap: 6 }}><FiCalendar size={14} />Book Session</button>}
                    </div>
                </div>
            </div>

            <div className="grid-2" style={{ gap: 20 }}>
                {/* Profile Details */}
                <div className="card">
                    <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Professional Details</h3>
                    {[
                        ['Bar Number', lawyerProfile.barNumber],
                        ['Experience', lawyerProfile.yearsOfExperience ? `${lawyerProfile.yearsOfExperience} years` : null],
                        ['Consultation Fee', lawyerProfile.consultationFee ? `ETB ${lawyerProfile.consultationFee}` : 'Contact for fee'],
                        ['Languages', lawyerProfile.languages?.join(', ') || 'Amharic, English']
                    ].filter(([, v]) => v).map(([k, v]) => (
                        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-color)', fontSize: 14 }}>
                            <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                            <span style={{ fontWeight: 600 }}>{v}</span>
                        </div>
                    ))}
                </div>

                {/* Practice Areas */}
                <div className="card">
                    <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Practice Areas</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {(lawyerProfile.practiceAreas || []).map(area => (
                            <span key={area} style={{ background: 'rgba(74,108,247,0.1)', color: 'var(--primary-blue)', borderRadius: 20, padding: '5px 14px', fontSize: 13, fontWeight: 500 }}>{area}</span>
                        ))}
                    </div>
                </div>
            </div>

            {lawyerProfile.bio && (
                <div className="card" style={{ marginTop: 20 }}>
                    <h3 style={{ fontWeight: 700, marginBottom: 12 }}>About</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text-secondary)' }}>{lawyerProfile.bio}</p>
                </div>
            )}
        </div>
    );
};

export default LawyerProfile;
