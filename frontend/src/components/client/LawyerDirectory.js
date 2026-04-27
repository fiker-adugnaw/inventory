import React, { useState, useEffect } from 'react';
import clientService from '../../services/clientService';
import { SPECIALIZATIONS, REGIONS } from '../../utils/constants';
import { FiMapPin, FiBriefcase, FiStar, FiMessageCircle } from 'react-icons/fi';

const LawyerDirectory = () => {
    const [lawyers, setLawyers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filters, setFilters] = useState({ specialization: '', region: '' });

    const fetchLawyers = async () => {
        setLoading(true);
        try {
            const res = await clientService.getLawyers(filters);
            setLawyers(res.data.lawyers);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLawyers();
    }, [filters]);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-[var(--text-primary)]">Verified Lawyer Directory</h2>
                    <p className="text-sm text-[var(--text-secondary)]">Consult with licensed legal practitioners in your region.</p>
                </div>
                
                <div className="flex flex-wrap gap-4">
                    <select 
                        onChange={(e) => setFilters(f => ({ ...f, specialization: e.target.value }))}
                        className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg px-6 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-ethiopia-green shadow-sm"
                    >
                        <option value="">All Specializations</option>
                        {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <select 
                        onChange={(e) => setFilters(f => ({ ...f, region: e.target.value }))}
                        className="bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-lg px-6 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-ethiopia-green shadow-sm"
                    >
                        <option value="">All Regions</option>
                        {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map(i => <div key={i} className="h-48 bg-[var(--bg-secondary)] border border-[var(--border-color)] animate-pulse rounded-lg shadow-sm"></div>)}
                </div>
            ) : lawyers.length === 0 ? (
                <div className="bg-[var(--bg-secondary)] border border-[var(--border-color)] p-20 text-center rounded-lg shadow-sm">
                    <p className="text-[var(--text-secondary)] italic">No practitioners matching your criteria were found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {lawyers.map((lawyer) => (
                        <div key={lawyer._id} className="bg-[var(--bg-secondary)] p-8 border border-[var(--border-color)] hover:border-ethiopia-green hover:shadow-md transition-all group cursor-pointer rounded-lg relative">
                            <div className="flex justify-between items-start mb-6">
                                <div className="flex items-center space-x-5">
                                    <div className="w-14 h-14 bg-ethiopia-green/10 rounded-lg flex items-center justify-center text-ethiopia-green font-bold text-xl">
                                        {lawyer.fullName.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-[var(--text-primary)]">{lawyer.fullName}</h3>
                                        <p className="text-xs font-bold text-ethiopia-green uppercase tracking-widest mt-1">{lawyer.specialization}</p>
                                    </div>
                                </div>
                                <div className="flex items-center text-ethiopia-gold">
                                    <FiStar size={16} className="mr-2 fill-current" />
                                    <span className="text-sm font-bold">{lawyer.rating || '5.0'}</span>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between mt-10 pt-6 border-t border-[var(--border-color)]">
                                <div className="flex items-center text-sm text-[var(--text-secondary)] font-medium">
                                    <FiMapPin className="mr-2 text-ethiopia-green" />
                                    <span>{lawyer.city || 'Addis Ababa'}</span>
                                </div>
                                <button className="flex items-center space-x-2 text-sm font-bold text-ethiopia-green hover:text-ethiopia-gold transition-colors">
                                    <FiMessageCircle size={18} />
                                    <span>Contact Lawyer</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default LawyerDirectory;
