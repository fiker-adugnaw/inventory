import React from 'react';
import { FiFileText, FiDownload, FiEye, FiShare2, FiTrash2 } from 'react-icons/fi';

const TYPE_ICONS = { PDF: '📄', DOC: '📝', DOCX: '📝', IMG: '🖼️', TXT: '📃' };

const MyDocuments = ({ documents = [], onDownload, onShare, onDelete, onView, onUpload }) => (
    <div>
        <div className="page-header">
            <h2 className="page-title">My <span>Documents</span></h2>
            <button className="btn btn-primary" onClick={onUpload}><FiFileText /> Upload Document</button>
        </div>
        {documents.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: 48 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📁</div>
                <h3 style={{ fontWeight: 700, marginBottom: 8 }}>No Documents Yet</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: 14 }}>Upload legal documents to share with your lawyer or keep for reference.</p>
                <button className="btn btn-primary" onClick={onUpload}>Upload First Document</button>
            </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {documents.map(doc => (
                <div key={doc._id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px' }}>
                    <div style={{ fontSize: 28, flexShrink: 0 }}>{TYPE_ICONS[doc.fileType] || TYPE_ICONS.TXT}</div>
                    <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>{doc.originalName || doc.fileName}</div>
                        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                            {doc.documentType} · {(doc.fileSize / 1024).toFixed(1)} KB · {new Date(doc.createdAt).toLocaleDateString()}
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8 }}>
                        {onView && <button title="View" onClick={() => onView(doc)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-blue)', fontSize: 16, padding: 6 }}><FiEye /></button>}
                        {onDownload && <button title="Download" onClick={() => onDownload(doc)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--success-green)', fontSize: 16, padding: 6 }}><FiDownload /></button>}
                        {onShare && <button title="Share" onClick={() => onShare(doc)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--warning-yellow)', fontSize: 16, padding: 6 }}><FiShare2 /></button>}
                        {onDelete && <button title="Delete" onClick={() => onDelete(doc._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-red)', fontSize: 16, padding: 6 }}><FiTrash2 /></button>}
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default MyDocuments;
