import api from './api';

export const lawyerService = {
    // ─── Public endpoints ─────────────────────────────────────────────────────
    getAllLawyers: async (params = {}) => {
        const response = await api.get('/lawyers', { params });
        return response.data;
    },

    getLawyerById: async (lawyerId) => {
        const response = await api.get(`/lawyers/${lawyerId}`);
        return response.data;
    },

    searchLawyers: async (q, params = {}) => {
        const response = await api.get('/lawyers/search', { params: { q, ...params } });
        return response.data;
    },

    getFeaturedLawyers: async () => {
        const response = await api.get('/lawyers/featured');
        return response.data;
    },

    getSpecializations: async () => {
        const response = await api.get('/lawyers/specializations');
        return response.data;
    },

    getLawyerReviews: async (lawyerId) => {
        const response = await api.get(`/lawyers/${lawyerId}/reviews`);
        return response.data;
    },

    addReview: async (lawyerId, data) => {
        const response = await api.post(`/lawyers/${lawyerId}/reviews`, data);
        return response.data;
    },

    getLawyerAvailability: async (lawyerId, date) => {
        const response = await api.get(`/lawyers/${lawyerId}/availability`, { params: { date } });
        return response.data;
    },

    // ─── Lawyer private endpoints ─────────────────────────────────────────────
    getStatistics: async () => {
        const response = await api.get('/lawyers/statistics');
        return response.data;
    },

    updateProfile: async (data) => {
        const response = await api.patch('/lawyers/profile', data);
        return response.data;
    },

    // ─── Verification endpoints (Lawyer-side) ────────────────────────────────
    getMyVerificationStatus: async () => {
        const response = await api.get('/lawyers/my/verification-status');
        return response.data;
    },

    uploadVerificationDocuments: async (formData) => {
        const response = await api.post('/lawyers/my/documents', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    resubmitVerification: async (data) => {
        const response = await api.post('/lawyers/my/resubmit', data);
        return response.data;
    },

    submitAppeal: async (formData) => {
        const response = await api.post('/lawyers/my/appeal', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    }
};
