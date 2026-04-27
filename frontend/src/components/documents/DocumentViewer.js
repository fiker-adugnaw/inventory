import React from 'react';
import { FiX, FiDownload, FiMaximize } from 'react-icons/fi';

const DocumentViewer = ({ document, onClose }) => {
    if (!document) return null;

    const isImage = document.mimeType?.startsWith('image/');
    const isPDF = document.mimeType === 'application/pdf';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="relative w-full h-full max-w-6xl glass-card border-white/10 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan border border-neon-cyan/20">
                            <FiMaximize />
                        </div>
                        <div>
                            <h3 className="text-sm font-black text-white uppercase tracking-tight">{document.title}</h3>
                            <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{document.mimeType}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                        <a 
                            href={document.fileUrl} 
                            download 
                            className="p-3 bg-white/5 hover:bg-neon-cyan hover:text-black rounded-xl transition-all"
                        >
                            <FiDownload />
                        </a>
                        <button 
                            onClick={onClose}
                            className="p-3 bg-white/5 hover:bg-neon-red hover:text-white rounded-xl transition-all"
                        >
                            <FiX />
                        </button>
                    </div>
                </div>

                {/* Viewer Body */}
                <div className="flex-1 bg-black/40 overflow-auto p-4 flex items-center justify-center">
                    {isImage ? (
                        <img src={document.fileUrl} alt={document.title} className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
                    ) : isPDF ? (
                        <iframe 
                            src={`${document.fileUrl}#toolbar=0`} 
                            title={document.title}
                            className="w-full h-full border-none rounded-lg"
                        />
                    ) : (
                        <div className="text-center p-20">
                            <div className="text-gray-700 font-black uppercase tracking-[0.2em] mb-4">Preview not available for this neural type</div>
                            <a 
                                href={document.fileUrl} 
                                className="px-8 py-3 bg-neon-cyan text-black text-xs font-black uppercase tracking-widest rounded-xl"
                            >
                                Download to View
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DocumentViewer;
