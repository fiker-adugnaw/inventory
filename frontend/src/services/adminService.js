import api from './api';

const adminService = {
    /**
     * Get all users with PENDING status
     */
    getPendingUsers: () => api.get('/admin/pending-users'),

    /**
     * Approve a user account
     * @param {string} userId 
     */
    approveUser: (userId) => api.put(`/admin/approve/${userId}`),

    /**
     * Reject a user account
     * @param {string} userId 
     * @param {string} reason 
     */
    rejectUser: (userId, reason) => api.put(`/admin/reject/${userId}`, { reason }),

    /**
     * Get uploaded documents for a user
     * @param {string} userId 
     */
    getUserDocuments: (userId) => api.get(`/admin/user/${userId}/documents`),

    /**
     * Get global system statistics
     */
    getStatistics: () => api.get('/admin/statistics'),

    /**
     * Get system logs
     */
    getAuditLogs: (params) => api.get('/admin/audit-logs', { params })
};

export default adminService;
