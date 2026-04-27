import React from 'react';
import { FiUsers, FiInfo, FiExternalLink } from 'react-icons/fi';

const VolunteerAdvisorSection = () => {
    // Mock volunteers
    const volunteers = [
        { id: 1, name: 'Siham A.', affiliation: 'AAU Faculty', expertise: 'Family Law' },
        { id: 2, name: 'Yoseph T.', affiliation: 'BDU Law', expertise: 'Human Rights' }
    ];

    return (
        <div className="glass-card p-6 bg-[var(--bg-secondary)] border-[var(--border-color)] shadow-[var(--card-shadow)]">
            <h2 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight mb-2 flex items-center">
                <FiUsers className="mr-3 text-ethiopia-green" />
                Volunteer Nodes
            </h2>
            <p className="text-[10px] text-[var(--text-secondary)] font-black uppercase tracking-[0.2em] mb-6 ml-7 opacity-70">Academic & Aid Advisors</p>

            <div className="space-y-3 mb-8">
                {volunteers.map(v => (
                    <div key={v.id} className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-4 flex justify-between items-center group hover:border-ethiopia-green/30 transition-all shadow-sm">
                        <div>
                            <h3 className="text-xs font-black text-[var(--text-primary)] group-hover:text-ethiopia-green transition-colors uppercase tracking-tight">{v.name}</h3>
                            <p className="text-[9px] text-[var(--text-secondary)] font-black uppercase tracking-widest mt-1">{v.affiliation}</p>
                            <span className="text-[8px] bg-ethiopia-green/10 text-ethiopia-green px-2 py-1 rounded font-black uppercase tracking-[0.15em] mt-3 inline-block border border-ethiopia-green/20">
                                {v.expertise}
                            </span>
                        </div>
                        <button className="p-3 bg-[var(--bg-secondary)] rounded-xl text-[var(--text-secondary)] group-hover:text-ethiopia-green group-hover:bg-ethiopia-green/5 transition-all border border-[var(--border-color)] group-hover:border-ethiopia-green/20">
                            <FiExternalLink size={16} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="p-5 bg-ethiopia-green/5 border border-ethiopia-green/20 rounded-2xl flex items-start space-x-3">
                <FiInfo className="text-ethiopia-green mt-0.5 shrink-0" size={16} />
                <p className="text-[9px] text-[var(--text-secondary)] font-black uppercase leading-relaxed tracking-tighter opacity-90">
                    ADVISORY PROTOCOL: ADVISORS PROVIDE NON-BINDING DATA. NO ATTORNEY-CLIENT LINK IS ESTABLISHED.
                </p>
            </div>
        </div>
    );
};

export default VolunteerAdvisorSection;
