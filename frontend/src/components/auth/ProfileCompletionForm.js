import React, { useState } from 'react';
import { FiFile, FiCheck, FiLoader } from 'react-icons/fi';
import { useLanguage } from '../../hooks/useLanguage';

const SPECIALIZATIONS = [
    { value: 'FAMILY_LAW', label: 'Family Law' },
    { value: 'CRIMINAL_LAW', label: 'Criminal Law' },
    { value: 'CIVIL_LAW', label: 'Civil Law' },
    { value: 'COMMERCIAL_LAW', label: 'Commercial Law' },
    { value: 'LABOR_LAW', label: 'Labor Law' },
    { value: 'PROPERTY_LAW', label: 'Property Law' },
    { value: 'CONTRACT_LAW', label: 'Contract Law' },
    { value: 'HUMAN_RIGHTS', label: 'Human Rights' }
];

const ETHIOPIAN_REGIONS = [
    'Addis Ababa', 'Afar', 'Amhara', 'Benishangul-Gumuz', 'Dire Dawa',
    'Gambela', 'Harari', 'Oromia', 'Sidama', 'Somali', 'Tigray',
    'South Ethiopia', 'Southwest Ethiopia', 'SNNP'
];

const ProfileCompletionForm = ({ onSubmit, loading, error, userType }) => {
    const { language } = useLanguage();
    const [form, setForm] = useState({
        region: '',
        city: '',
        languagePreference: 'Amharic',
        licenseNumber: '',
        specialization: [],
        experience: 0,
        expertise: [],
        affiliation: '',
        proBonoExperience: ''
    });
    const [fileName, setFileName] = useState('');

    const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) setFileName(file.name);
    };

    const handleToggleSpecialization = (spec) => {
        setForm(p => {
            const current = p.specialization || [];
            if (current.includes(spec)) {
                return { ...p, specialization: current.filter(s => s !== spec) };
            }
            return { ...p, specialization: [...current, spec] };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(form);
    };

    const isLawyer = userType === 'LAWYER';
    const isVolunteer = userType === 'VOLUNTEER_ADVISOR';
    const isProBono = userType === 'PRO_BONO' || userType === 'VOLUNTEER_REPRESENTATIVE';
    const isClient = userType === 'CLIENT';

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>{error}</div>}

            {isClient && (<>
                <div className="form-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">Region / ክልል</label>
                    <select name="region" className="form-input" value={form.region} onChange={handleChange} required>
                        <option value="">Select region</option>
                        {ETHIOPIAN_REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
                <div className="form-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">City / ከተማ</label>
                    <input name="city" type="text" className="form-input" placeholder="Addis Ababa" value={form.city} onChange={handleChange} required />
                </div>
                <div className="form-group" style={{ marginBottom: 25 }}>
                    <label className="form-label">Language Preference / የቋንቋ ምርጫ</label>
                    <select name="languagePreference" className="form-input" value={form.languagePreference} onChange={handleChange}>
                        <option value="Amharic">Amharic / አማርኛ</option>
                        <option value="English">English</option>
                    </select>
                </div>
            </>)}

            {(isLawyer || isProBono) && (<>
                <div className="form-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">License Number / የፈቃድ ቁጥር</label>
                    <input name="licenseNumber" type="text" className="form-input" placeholder="FED/LAW/12345" value={form.licenseNumber} onChange={handleChange} required />
                </div>

                {isLawyer && (
                    <div className="form-group" style={{ marginBottom: 20 }}>
                        <label className="form-label">Years of Experience / የሥራ ልምድ (በዓመት)</label>
                        <input name="experience" type="number" className="form-input" min="0" value={form.experience} onChange={handleChange} required />
                    </div>
                )}

                <div className="form-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">Specialization / የሙያ ዘርፍ</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        {SPECIALIZATIONS.map(s => (
                            <div 
                                key={s.value} 
                                onClick={() => handleToggleSpecialization(s.value)}
                                style={{ 
                                    padding: '10px', 
                                    borderRadius: '8px', 
                                    background: form.specialization.includes(s.value) ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.05)',
                                    color: form.specialization.includes(s.value) ? 'black' : 'white',
                                    fontSize: 12,
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                }}
                            >
                                {s.label}
                                {form.specialization.includes(s.value) && <FiCheck />}
                            </div>
                        ))}
                    </div>
                </div>

                {isProBono && (
                    <div className="form-group" style={{ marginBottom: 20 }}>
                        <label className="form-label">Pro Bono Experience / የነጻ አገልግሎት ልምድ</label>
                        <textarea name="proBonoExperience" className="form-input" style={{ height: 100 }} value={form.proBonoExperience} onChange={handleChange} placeholder="Describe your past pro bono work..." />
                    </div>
                )}

                <div className="form-group" style={{ marginBottom: 25 }}>
                    <label className="form-label">Upload License/Accreditation / ሰነድ ይስቀሉ</label>
                    <div style={{ position: 'relative' }}>
                        <input type="file" id="fileDoc" onChange={handleFileChange} style={{ display: 'none' }} />
                        <label htmlFor="fileDoc" style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center', 
                            gap: 10, 
                            border: '2px dashed rgba(255,255,255,0.2)', 
                            borderRadius: '12px', 
                            padding: '30px', 
                            cursor: 'pointer',
                            color: 'var(--text-muted)'
                        }}>
                            <FiFile size={24} />
                            {fileName || 'Select license PDF/Image'}
                        </label>
                    </div>
                </div>
            </>)}

            {isVolunteer && (<>
                <div className="form-group" style={{ marginBottom: 20 }}>
                    <label className="form-label">Expertise Area / የሙያ መስክ</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                        {SPECIALIZATIONS.slice(0, 6).map(s => (
                            <div 
                                key={s.value} 
                                onClick={() => handleToggleSpecialization(s.value)}
                                style={{ 
                                    padding: '10px', 
                                    borderRadius: '8px', 
                                    background: form.specialization.includes(s.value) ? 'var(--neon-cyan)' : 'rgba(255,255,255,0.05)',
                                    color: form.specialization.includes(s.value) ? 'black' : 'white',
                                    fontSize: 12,
                                    cursor: 'pointer'
                                }}
                            >
                                {s.label}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-group" style={{ marginBottom: 25 }}>
                    <label className="form-label">Affiliation / ተቋም (e.g. Law School, NGO)</label>
                    <input name="affiliation" type="text" className="form-input" placeholder="Addis Ababa University" value={form.affiliation} onChange={handleChange} required />
                </div>
            </>)}

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', height: '50px', fontWeight: 'bold' }}>
                {loading ? <FiLoader className="spin" /> : 'Complete Application'}
            </button>
        </form>
    );
};

export default ProfileCompletionForm;
