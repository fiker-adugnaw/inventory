import React, { useState } from 'react';
import adminService from '../../services/adminService';
import { FiCheck, FiX, FiAlertTriangle, FiMail } from 'react-icons/fi';

const ApproveModal = ({ user, onClose, onSuccess }) => {
    const [loading, setLoading] = useState(false);

    const handleApprove = async () => {
        setLoading(true);
        try {
            await adminService.approveUser(user._id);
            onSuccess();
        } catch (err) {
            alert('Approval failed: ' + (err.response?.data?.message || 'Server error'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#121212] border border-white/10 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="p-8">
                    <div className="flex items-center justify-between mb-8">
                        <div className="w-12 h-12 bg-ethiopia-green/20 rounded-2xl flex items-center justify-center text-ethiopia-green">
                            <FiCheck size={28} />
                        </div>
                        <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors">
                            <FiX size={24} />
                        </button>
                    </div>

                    <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tight">Confirm Approval</h2>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        By approving <span className="text-white font-bold">{user.fullName}</span>, they will receive full access to the platform as a <span className="text-ethiopia-green font-bold">{user.userType.replace('_', ' ')}</span>.
                    </p>

                    <div className="bg-white/5 rounded-2xl p-6 border border-white/5 mb-8 space-y-4">
                        <div className="flex items-start space-x-3 text-xs text-gray-400">
                            <FiMail className="mt-1 flex-shrink-0" />
                            <span>An automated approval email will be sent to <strong>{user.email}</strong>.</span>
                        </div>
                        <div className="flex items-start space-x-3 text-xs text-yellow-400/80">
                            <FiAlertTriangle className="mt-1 flex-shrink-0" />
                            <span>This user will now appear in public directories and be able to accept client appointments.</span>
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
                            onClick={handleApprove}
                            disabled={loading}
                            className="flex-1 py-4 bg-ethiopia-green text-white font-bold rounded-2xl hover:bg-green-700 transition-all shadow-lg shadow-green-900/40 disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            {loading ? <span>Processing...</span> : <span>Confirm Approval</span>}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApproveModal;
