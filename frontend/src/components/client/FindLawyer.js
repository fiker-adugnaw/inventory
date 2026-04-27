import React, { useState } from 'react';
import { FiSearch, FiMapPin, FiStar, FiCalendar } from 'react-icons/fi';

const PRACTICE_AREAS = ['All', 'Family Law', 'Criminal Law', 'Civil Law', 'Employment Law', 'Property Law', 'Contract Law', 'Human Rights', 'Business Law'];

const LawyerCard = ({ lawyer, onBook, onView }) => (
    <div className="card" style={{ cursor: 'pointer', transition: 'transform 0.2s', display: 'flex', gap: 16 }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'} onMouseLeave={e => e.currentTarget.style.transform = 'none'}>
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'var(--primary-blue)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22, flexShrink: 0 }}>
            {lawyer.profilePicture ? <img src={lawyer.profilePicture} alt={lawyer.fullName} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} /> : lawyer.fullName?.[0]}
        </div>
        <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                <div>
                    <div style={{ fontWeight: 700, fontSize: 16 }}>{lawyer.fullName}</div>
                    <div style={{ color: 'var(--text-muted)', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4 }}><FiMapPin size={11} />{lawyer.region}, Ethiopia</div>
                </div>
                {lawyer.averageRating && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 700, color: '#FBBF24' }}>
                        <FiStar style={{ fill: '#FBBF24' }} /> {lawyer.averageRating.toFixed(1)}
                    </div>
                )}
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                {(lawyer.lawyerProfile?.practiceAreas || []).slice(0, 3).map(a => (
                    <span key={a} style={{ background: 'rgba(74,108,247,0.1)', color: 'var(--primary-blue)', borderRadius: 20, padding: '2px 10px', fontSize: 12, fontWeight: 500 }}>{a}</span>
                ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {lawyer.lawyerProfile?.yearsOfExperience} yrs exp • {lawyer.lawyerProfile?.consultationFee ? `ETB ${lawyer.lawyerProfile.consultationFee}/session` : 'Fee varies'}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                    {onView && <button className="btn btn-outline" onClick={() => onView(lawyer._id)} style={{ fontSize: 12, padding: '6px 12px' }}>Profile</button>}
                    {onBook && <button className="btn btn-primary" onClick={() => onBook(lawyer)} style={{ fontSize: 12, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 5 }}><FiCalendar size={12} /> Book</button>}
                </div>
            </div>
        </div>
    </div>
);

const FindLawyer = ({ onBook, onView }) => {
    const [search, setSearch] = useState('');
    const [practice, setPractice] = useState('All');

    return (
        <div>
            <div className="page-header"><h2 className="page-title">Find a <span>Lawyer</span></h2></div>
            <div className="card" style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                        <FiSearch style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                        <input className="form-input" placeholder="Search by name or bar number..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
                    </div>
                    <select className="form-input" value={practice} onChange={e => setPractice(e.target.value)} style={{ width: 'auto' }}>
                        {PRACTICE_AREAS.map(a => <option key={a}>{a}</option>)}
                    </select>
                </div>
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: 14, textAlign: 'center', padding: 40 }}>
                Lawyer cards will display here when connected to the API.
                <br />Use <code>LawyerCard</code> component to render each result.
            </div>
        </div>
    );
};

export { LawyerCard };
export default FindLawyer;
