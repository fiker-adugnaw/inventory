import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { FiFolder, FiFile, FiSearch, FiUpload, FiDownload, FiTrash2, FiShare2, FiGrid, FiList } from 'react-icons/fi';
import { toast } from 'react-toastify';

const FileExplorer = () => {
    const [documents, setDocuments] = useState([]);
    const [viewMode, setViewMode] = useState('grid');
    const [search, setSearch] = useState('');
    const [uploading, setUploading] = useState(false);

    const fetchDocuments = async () => {
        try {
            const res = await api.get(`/documents/search?q=${search}`);
            setDocuments(res.data.data.documents);
        } catch (err) {
            toast.error('Failed to sync vault data');
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, [search]);

    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('document', file);
        formData.append('title', file.name);

        setUploading(true);
        try {
            await api.post('/documents/upload', formData);
            toast.success('Document archived in vault');
            fetchDocuments();
        } catch (err) {
            toast.error('Upload failed');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Erase this document from neural memory?')) return;
        try {
            await api.delete(`/documents/${id}`);
            toast.info('Document purged');
            fetchDocuments();
        } catch (err) {
            toast.error('Purge failed');
        }
    };

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input 
                        type="text" 
                        placeholder="Search document vault..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white outline-none focus:border-neon-cyan transition-all"
                    />
                </div>
                
                <div className="flex items-center gap-4">
                    <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
                        <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-neon-cyan text-black' : 'text-gray-500 hover:text-white'}`}><FiGrid /></button>
                        <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-neon-cyan text-black' : 'text-gray-500 hover:text-white'}`}><FiList /></button>
                    </div>
                    
                    <label className={`flex items-center gap-2 px-6 py-3 bg-electric-purple text-white text-xs font-black uppercase tracking-widest rounded-2xl cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-lg shadow-electric-purple/20 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                        <FiUpload /> {uploading ? 'Archiving...' : 'Add Document'}
                        <input type="file" className="hidden" onChange={handleUpload} />
                    </label>
                </div>
            </div>

            {/* Content Area */}
            <div className={viewMode === 'grid' ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6' : 'space-y-2'}>
                {documents.length === 0 ? (
                    <div className="col-span-full py-20 text-center opacity-40">
                        <FiFolder size={60} className="mx-auto mb-4" />
                        <p className="text-xs font-black uppercase tracking-widest">Neural Vault is empty</p>
                    </div>
                ) : (
                    documents.map((doc) => (
                        <div key={doc._id} className={`group glass-card transition-all hover:border-neon-cyan/40 ${viewMode === 'grid' ? 'p-6 flex flex-col items-center text-center' : 'p-4 flex items-center justify-between'}`}>
                            <div className={`${viewMode === 'grid' ? 'w-16 h-16 mb-4' : 'w-10 h-10 mr-4'} rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-silver-gray group-hover:text-neon-cyan transition-colors`}>
                                <FiFile size={viewMode === 'grid' ? 30 : 20} />
                            </div>
                            
                            <div className={viewMode === 'list' ? 'flex-1' : ''}>
                                <h3 className="text-xs font-black text-white uppercase tracking-tight truncate max-w-full">{doc.title}</h3>
                                <p className="text-[9px] text-gray-600 font-bold uppercase tracking-widest mt-1">
                                    {(doc.fileSize / 1024 / 1024).toFixed(2)} MB • {doc.type}
                                </p>
                            </div>

                            <div className={`flex items-center gap-2 ${viewMode === 'grid' ? 'mt-6 w-full' : ''}`}>
                                <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="flex-1 p-2 bg-white/5 hover:bg-neon-cyan hover:text-black rounded-lg transition-all flex items-center justify-center"><FiDownload /></a>
                                <button className="flex-1 p-2 bg-white/5 hover:bg-electric-purple hover:text-white rounded-lg transition-all flex items-center justify-center"><FiShare2 /></button>
                                <button onClick={() => handleDelete(doc._id)} className="flex-1 p-2 bg-white/5 hover:bg-neon-red hover:text-white rounded-lg transition-all flex items-center justify-center"><FiTrash2 /></button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default FileExplorer;
