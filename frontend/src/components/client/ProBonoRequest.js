import React, { useState } from 'react';
import clientService from '../../services/clientService';
import { FiShield, FiSend, FiCheckCircle, FiClock } from 'react-icons/fi';

const ProBonoRequest = ({ currentRequest }) => {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ caseType: '', description: '', incomeLevel: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await clientService.requestProBono(formData);
            window.location.reload(); 
        } catch (err) {
            alert('Request failed');
        } finally {
            setLoading(false);
        }
    };

    if (currentRequest) {
        return (
            <div className="glass-card p-6 bg-[var(--bg-secondary)] border-[var(--border-color)] shadow-[var(--card-shadow)] relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-ethiopia-red"></div>
                <div className="flex items-center space-x-3 text-ethiopia-red mb-4">
                    <FiShield className="text-lg" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Active Protocol</span>
                </div>
                
                <h3 className="text-[var(--text-primary)] font-black text-sm mb-2 uppercase tracking-tight">{currentRequest.caseType}</h3>
                <p className="text-[var(--text-secondary)] text-[11px] font-medium line-clamp-2 mb-6 leading-relaxed uppercase tracking-tighter">{currentRequest.description}</p>

                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        {currentRequest.status === 'PENDING_ADMIN' ? (
                            <div className="flex items-center text-ethiopia-yellow space-x-2">
                                <FiClock size={14} className="animate-spin-slow" />
                                <span className="text-[9px] font-black uppercase tracking-widest">In Analysis</span>
                            </div>
                        ) : (
                            <div className="flex items-center text-ethiopia-green space-x-2">
                                <FiCheckCircle size={14} />
                                <span className="text-[9px] font-black uppercase tracking-widest">{currentRequest.status}</span>
                            </div>
                        )}
                    </div>
                    <button className="text-[9px] text-[var(--text-secondary)] hover:text-ethiopia-red uppercase font-black tracking-widest transition-all">Audit</button>
                </div>
            </div>
        );
    }

    return (
        <div className="glass-card p-6 bg-[var(--bg-secondary)] border-[var(--border-color)] shadow-[var(--card-shadow)] relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-ethiopia-red opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <h2 className="text-[var(--text-primary)] font-black text-sm mb-2 uppercase tracking-tight">Pro-Bono Aid</h2>
            <p className="text-[var(--text-secondary)] text-[11px] leading-relaxed mb-6 font-black uppercase tracking-tighter opacity-80">
                Submit for free representation based on socioeconomic eligibility.
            </p>

            {showForm ? (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input 
                        type="text" 
                        placeholder="Case Logic (e.g. Civil, Labor)"
                        required
                        className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl px-5 py-4 text-xs text-[var(--text-primary)] outline-none focus:border-ethiopia-red transition-all placeholder:text-[var(--text-secondary)]"
                        onChange={e => setFormData({...formData, caseType: e.target.value})}
                    />
                    <textarea 
                        placeholder="Contextual Situation Details..."
                        required
                        className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-xl px-5 py-4 text-xs text-[var(--text-primary)] h-32 outline-none focus:border-ethiopia-red transition-all placeholder:text-[var(--text-secondary)]"
                        onChange={e => setFormData({...formData, description: e.target.value})}
                    />
                    <button 
                        disabled={loading}
                        className="w-full bg-ethiopia-red text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3 shadow-lg shadow-ethiopia-red/20"
                    >
                        <FiSend />
                        <span>Initialize Protocol</span>
                    </button>
                    <button onClick={() => setShowForm(false)} className="w-full text-[9px] text-[var(--text-secondary)] hover:text-ethiopia-red uppercase font-black py-2 tracking-widest transition-all">Cancel</button>
                </form>
            ) : (
                <button 
                    onClick={() => setShowForm(true)}
                    className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)] hover:bg-ethiopia-red hover:text-white hover:border-ethiopia-red transition-all shadow-md group-hover:scale-[1.02]"
                >
                    Apply for Free Counsel
                </button>
            )}
        </div>
    );
};

export default ProBonoRequest;
