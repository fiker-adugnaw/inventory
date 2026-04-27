import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import ApproveModal from './ApproveModal';
import RejectModal from './RejectModal';
import { FiClock, FiCheck, FiX, FiFileText, FiUser } from 'react-icons/fi';
import LoadingSpinner from '../common/LoadingSpinner';

const PendingUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [showApprove, setShowApprove] = useState(false);
    const [showReject, setShowReject] = useState(false);

    useEffect(() => {
        fetchPendingUsers();
    }, []);

    const fetchPendingUsers = async () => {
        setLoading(true);
        try {
            const res = await adminService.getPendingUsers();
            setUsers(res.data.users);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = (user) => {
        setSelectedUser(user);
        setShowApprove(true);
    };

    const handleReject = (user) => {
        setSelectedUser(user);
        setShowReject(true);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">Pending Approvals</h2>
                    <p className="text-gray-500 text-sm">{users.length} applications awaiting review</p>
                </div>
            </div>

            {users.length === 0 ? (
                <div className="bg-white/5 border border-white/5 rounded-3xl p-20 text-center">
                    <FiCheck size={48} className="text-ethiopia-green mx-auto mb-4" />
                    <p className="text-gray-400">All caught up! No pending applications.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {users.map((user) => (
                        <div key={user._id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-ethiopia-green/30 transition-all group">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                                        <FiUser size={24} />
                                    </div>
                                    <div>
                                        <div className="flex items-center space-x-3 mb-1">
                                            <h3 className="font-bold text-white">{user.fullName}</h3>
                                            <span className="text-[10px] font-black bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded uppercase tracking-widest">
                                                {user.userType.replace('_', ' ')}
                                            </span>
                                        </div>
                                        <div className="text-xs text-gray-500 space-y-1">
                                            <p>{user.email} • {user.phone}</p>
                                            <p className="flex items-center">
                                                <FiClock className="mr-1" size={10} />
                                                Applied: {new Date(user.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    {user.licenseDocumentUrl && (
                                        <a 
                                            href={user.licenseDocumentUrl} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className="flex items-center space-x-2 text-xs font-bold text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 px-3 py-2 rounded-xl border border-blue-500/20"
                                        >
                                            <FiFileText />
                                            <span>View Credentials</span>
                                        </a>
                                    )}
                                    <button 
                                        onClick={() => handleApprove(user)}
                                        className="flex items-center space-x-2 text-xs font-bold bg-ethiopia-green text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-all shadow-lg shadow-green-900/20"
                                    >
                                        <FiCheck />
                                        <span>Approve</span>
                                    </button>
                                    <button 
                                        onClick={() => handleReject(user)}
                                        className="flex items-center space-x-2 text-xs font-bold bg-white/5 text-ethiopia-red border border-ethiopia-red/20 px-4 py-2 rounded-xl hover:bg-ethiopia-red hover:text-white transition-all"
                                    >
                                        <FiX />
                                        <span>Reject</span>
                                    </button>
                                </div>
                            </div>

                            {/* Detail Snippet */}
                            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4">
                                {user.specialization && (
                                    <div>
                                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest block">Specialization</span>
                                        <span className="text-xs text-gray-300">{user.specialization}</span>
                                    </div>
                                )}
                                {user.experienceYears && (
                                    <div>
                                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest block">Experience</span>
                                        <span className="text-xs text-gray-300">{user.experienceYears} Years</span>
                                    </div>
                                )}
                                {user.affiliation && (
                                    <div>
                                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest block">Affiliation</span>
                                        <span className="text-xs text-gray-300">{user.affiliation}</span>
                                    </div>
                                )}
                                {user.expertiseArea && (
                                    <div>
                                        <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest block">Expertise</span>
                                        <span className="text-xs text-gray-300">{user.expertiseArea}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showApprove && (
                <ApproveModal 
                    user={selectedUser} 
                    onClose={() => setShowApprove(false)} 
                    onSuccess={() => {
                        setShowApprove(false);
                        fetchPendingUsers();
                    }} 
                />
            )}

            {showReject && (
                <RejectModal 
                    user={selectedUser} 
                    onClose={() => setShowReject(false)} 
                    onSuccess={() => {
                        setShowReject(false);
                        fetchPendingUsers();
                    }} 
                />
            )}
        </div>
    );
};

export default PendingUsers;
