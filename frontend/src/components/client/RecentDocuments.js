import React from 'react';
import { FiFileText, FiUpload, FiDownload, FiShare2 } from 'react-icons/fi';

const RecentDocuments = ({ documents }) => {
    return (
        <div className="glass-card p-6 bg-[var(--bg-secondary)] border-[var(--border-color)] shadow-[var(--card-shadow)]">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-sm font-black text-[var(--text-primary)] uppercase tracking-tight flex items-center">
                    <FiFileText className="mr-3 text-ethiopia-green" />
                    Neural Vault
                </h2>
                <button className="p-2.5 bg-ethiopia-green/10 text-ethiopia-green rounded-xl hover:bg-ethiopia-green hover:text-white transition-all border border-ethiopia-green/20 shadow-lg shadow-ethiopia-green/10">
                    <FiUpload size={16} />
                </button>
            </div>

            {documents.length === 0 ? (
                <div className="py-10 text-center bg-[var(--bg-primary)] rounded-2xl border border-[var(--border-color)]">
                    <p className="text-[10px] text-[var(--text-secondary)] font-black uppercase tracking-widest italic">No Data Nodes Found</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {documents.map((doc) => (
                        <div key={doc._id} className="bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-2xl p-4 flex items-center justify-between group hover:border-ethiopia-green/30 transition-all shadow-sm">
                            <div className="flex items-center space-x-4 overflow-hidden">
                                <div className="p-2.5 bg-[var(--bg-secondary)] rounded-xl text-[var(--text-secondary)] group-hover:text-ethiopia-green transition-all border border-[var(--border-color)]">
                                    <FiFileText size={18} />
                                </div>
                                <div className="overflow-hidden">
                                    <h3 className="text-xs font-black text-[var(--text-primary)] truncate uppercase tracking-tight">{doc.fileName}</h3>
                                    <p className="text-[9px] text-[var(--text-secondary)] font-black uppercase tracking-widest mt-1">{new Date(doc.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-2">
                                <button className="p-2 text-[var(--text-secondary)] hover:text-ethiopia-green transition-all">
                                    <FiDownload size={16} />
                                </button>
                                <button className="p-2 text-[var(--text-secondary)] hover:text-ethiopia-green transition-all">
                                    <FiShare2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="mt-8 pt-6 border-t border-[var(--border-color)]">
                <h4 className="text-[9px] font-black text-[var(--text-secondary)] uppercase tracking-[0.2em] mb-4">Standard Protocols</h4>
                <div className="grid grid-cols-1 gap-2">
                    {['Power of Attorney', 'Service Contract'].map(t => (
                        <button key={t} className="flex items-center justify-between px-5 py-3 bg-[var(--bg-primary)] hover:bg-ethiopia-green/5 rounded-2xl text-[10px] text-[var(--text-primary)] font-black uppercase tracking-widest transition-all border border-[var(--border-color)] group">
                            <span className="group-hover:text-ethiopia-green transition-colors">{t}</span>
                            <FiDownload size={14} className="text-[var(--text-secondary)] group-hover:text-ethiopia-green" />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RecentDocuments;
