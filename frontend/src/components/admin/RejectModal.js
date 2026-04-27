import React, { useState } from 'react';
import adminService from '../../services/adminService';
import { FiX, FiAlertCircle, FiMessageSquare } from 'react-icons/fi';

const RejectModal = ({ user, onClose, onSuccess }) => {
    const [reason, setReason] = useState('');
    const [loading, setLoading] = useState(false);

    const QUICK_REASONS = [
        "Incomplete credentials uploaded.",
        "License documents are unclear/unreadable.",
        "Provided license number could not be verified.",
        "Experience requirements not met.",
        "Institution affiliation not confirmed."
    ];

    const handleReject = async () => {
        if (!reason.trim()) {
            alert('Please provide a reason for rejection.');
            return;
        }

        setLoading(true);
        try {
            await adminService.rejectUser(user._id, reason);
            onSuccess();
        } catch (err) {
            alert('Rejection failed: ' + (err.response?.data?.message || 'Server error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#121212] border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="w-12 h-12 bg-ethiopia-red/20 rounded-2xl flex items-center justify-center text-ethiopia-red">
                            <FiAlertCircle size={28} />
                        </div>
                        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                            <FiX size={24} />
                        </button>
                    </div>

                    <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Reject Application</h2>
                    <p className="text-gray-400 text-sm mb-6">
                        Rejecting <span className="text-white font-bold">{user.fullName}</span>. Please provide a clear reason that will be shown to the user.
                    </p>

                    <div className="space-y-6 mb-8">
                        <div>
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Rejection Reason</label>
                            <textarea 
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                placeholder="Enter specific feedback for the user..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-ethiopia-red h-32 resize-none"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Quick Select Reasons</label>
                            <div className="flex flex-wrap gap-2">
                                {QUICK_REASONS.map((r) => (
                                    <button 
                                        key={r}
                                        onClick={() => setReason(r)}
                                        className="text-[10px] bg-white/5 hover:bg-white/10 text-gray-400 py-1.5 px-3 rounded-lg transition-all border border-white/5"
                                    >
                                        {r}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex space-x-4">
                        <button 
                            onClick={onClose}
                            className="flex-1 py-4 bg-white/5 text-white font-bold rounded-2xl hover:bg-white/10 transition-all border border-white/10"
                        >
                            Cancel
                        </button>
                        <button 
                            onClick={handleReject}
                            disabled={loading || !reason.trim()}
                            className="flex-1 py-4 bg-ethiopia-red text-white font-bold rounded-2xl hover:bg-red-700 transition-all shadow-lg shadow-red-900/40 disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            {loading ? <span>Processing...</span> : <span>Confirm Rejection</span>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RejectModal;
