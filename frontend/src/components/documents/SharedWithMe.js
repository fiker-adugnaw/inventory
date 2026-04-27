import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FiShare2, FiDownload, FiUser, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-toastify';

const SharedWithMe = () => {
    const [documents, setDocuments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchShared = async () => {
            try {
                const res = await api.get('/documents/shared-with-me');
                setDocuments(res.data.data.documents);
            } catch (err) {
                toast.error('Failed to load shared access protocols');
            } finally {
                setLoading(false);
            }
        };
        fetchShared();
    }, []);

    if (loading) return <div className="p-10 text-neon-cyan animate-pulse">Syncing Shared Neural Data...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-black text-white uppercase tracking-tight flex items-center">
                <FiShare2 className="mr-3 text-electric-purple" />
                Shared with Me
            </h2>

            <div className="grid grid-cols-1 gap-4">
                {documents.length === 0 ? (
                    <div className="glass-card p-20 text-center border-white/5 opacity-40">
                        <p className="text-xs font-black uppercase tracking-[0.2em]">No external neural links shared</p>
                    </div>
                ) : (
                    documents.map((doc) => (
                        <div key={doc._id} className="glass-card p-6 border-white/5 hover:border-electric-purple/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center space-x-6">
                                <div className="w-14 h-14 bg-electric-purple/5 rounded-2xl flex items-center justify-center text-electric-purple border border-electric-purple/10 text-2xl">
                                    <FiShare2 />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-base uppercase tracking-tight">{doc.title}</h3>
                                    <div className="flex flex-wrap gap-4 mt-2">
                                        <div className="flex items-center text-[9px] text-gray-500 font-black uppercase tracking-widest">
                                            <FiUser className="mr-1.5 text-electric-purple" />
                                            Owner: {doc.ownerId?.fullName}
                                        </div>
                                        <div className="flex items-center text-[9px] text-gray-500 font-black uppercase tracking-widest">
                                            <FiCalendar className="mr-1.5 text-electric-purple" />
                                            Shared: {new Date(doc.createdAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <a 
                                href={doc.fileUrl} 
                                target="_blank" 
                                rel="noreferrer"
                                className="px-8 py-3 bg-electric-purple text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-electric-purple/10 hover:scale-105 transition-all flex items-center justify-center gap-2"
                            >
                                <FiDownload /> Access Data
                            </a>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SharedWithMe;
