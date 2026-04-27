import React, { useRef, useState } from 'react';
import { FiUpload, FiFile, FiImage, FiTrash2, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

/**
 * DocumentUploader — Shared drag-and-drop file upload component
 * Props:
 *   fieldName      string  — the HTTP form field name (e.g. 'licenseDocument')
 *   label          string  — display label
 *   accept         string  — accepted MIME types (e.g. '.pdf,.jpg,.png')
 *   maxSizeMB      number  — max file size in MB (default 5)
 *   required       bool
 *   onFile         func    — callback(file) when file selected/cleared
 *   existingUrl    string  — URL of already-uploaded document (show as existing)
 */
const DocumentUploader = ({
    fieldName,
    label,
    accept = '.pdf,.jpg,.jpeg,.png',
    maxSizeMB = 5,
    required = false,
    onFile,
    existingUrl = null
}) => {
    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const [error, setError] = useState('');
    const inputRef = useRef();

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    const minSizeBytes = 50 * 1024; // 50KB for credential docs

    const validateFile = (f) => {
        const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (!allowedTypes.includes(f.type)) {
            return `Invalid file type. Accepted: JPEG, PNG, PDF`;
        }
        if (f.size > maxSizeBytes) {
            return `File too large. Max: ${maxSizeMB}MB (your file: ${(f.size / 1024 / 1024).toFixed(1)}MB)`;
        }
        if (required && f.size < minSizeBytes) {
            return `File too small (min 50KB). Upload a clear, high-resolution document.`;
        }
        return null;
    };

    const handleFile = (f) => {
        const err = validateFile(f);
        if (err) {
            setError(err);
            setFile(null);
            onFile && onFile(null, fieldName);
            return;
        }
        setError('');
        setFile(f);
        onFile && onFile(f, fieldName);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) handleFile(dropped);
    };

    const handleChange = (e) => {
        const selected = e.target.files[0];
        if (selected) handleFile(selected);
    };

    const handleRemove = () => {
        setFile(null);
        setError('');
        if (inputRef.current) inputRef.current.value = '';
        onFile && onFile(null, fieldName);
    };

    const isPDF = (f) => f?.type === 'application/pdf' || f?.name?.endsWith('.pdf');
    const previewUrl = file && !isPDF(file) ? URL.createObjectURL(file) : null;

    return (
        <div style={{ marginBottom: 20 }}>
            <label style={{
                display: 'block',
                fontSize: 12,
                fontWeight: 700,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: 8
            }}>
                {label} {required && <span style={{ color: 'var(--danger-red)' }}>*</span>}
            </label>

            {/* Drop zone */}
            {!file && !existingUrl && (
                <div
                    onClick={() => inputRef.current?.click()}
                    onDrop={handleDrop}
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    style={{
                        border: `2px dashed ${dragOver ? 'var(--primary-blue)' : error ? 'var(--danger-red)' : 'var(--border-color)'}`,
                        borderRadius: 12,
                        padding: '28px 20px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        background: dragOver ? 'rgba(26,35,126,0.08)' : 'rgba(255,255,255,0.02)',
                        transition: 'all 0.2s',
                        color: 'var(--text-muted)'
                    }}
                >
                    <FiUpload size={24} style={{ marginBottom: 8, opacity: 0.7 }} />
                    <div style={{ fontSize: 13, fontWeight: 600 }}>
                        {dragOver ? 'Drop file here' : 'Click or drag to upload'}
                    </div>
                    <div style={{ fontSize: 11, marginTop: 4 }}>
                        PDF, JPEG, PNG • Max {maxSizeMB}MB
                    </div>
                </div>
            )}

            {/* Existing document indicator */}
            {existingUrl && !file && (
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '12px 16px',
                    background: 'rgba(0,200,83,0.06)',
                    border: '1px solid rgba(0,200,83,0.3)',
                    borderRadius: 10
                }}>
                    <FiCheckCircle color="var(--success-green)" size={18} />
                    <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--success-green)' }}>Document uploaded</div>
                        <a href={existingUrl} target="_blank" rel="noopener noreferrer"
                            style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'underline' }}>
                            View existing file
                        </a>
                    </div>
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        style={{ fontSize: 11, background: 'none', border: 'none', color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: 600 }}
                    >
                        Replace
                    </button>
                </div>
            )}

            {/* Selected file preview */}
            {file && (
                <div style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 16px',
                    background: 'rgba(26,35,126,0.06)',
                    border: '1px solid var(--primary-blue)',
                    borderRadius: 10
                }}>
                    {previewUrl
                        ? <img src={previewUrl} alt="preview" style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6 }} />
                        : <div style={{ width: 48, height: 48, background: 'rgba(0,0,0,0.1)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <FiFile size={22} color="var(--primary-blue)" />
                        </div>
                    }
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{(file.size / 1024).toFixed(0)} KB</div>
                    </div>
                    <FiCheckCircle color="var(--success-green)" size={18} />
                    <button type="button" onClick={handleRemove}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger-red)', padding: 4 }}>
                        <FiTrash2 size={16} />
                    </button>
                </div>
            )}

            {/* Error */}
            {error && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, color: 'var(--danger-red)', fontSize: 12 }}>
                    <FiAlertCircle size={14} />
                    {error}
                </div>
            )}

            <input
                ref={inputRef}
                type="file"
                name={fieldName}
                accept={accept}
                onChange={handleChange}
                style={{ display: 'none' }}
            />
        </div>
    );
};

export default DocumentUploader;
