import api from './api';

const volunteerService = {
    // Get volunteer dashboard stats and sessions
    getDashboard: async () => {
        const response = await api.get('/volunteers/dashboard');
        return response.data;
    },

    // Request authorization as a representative
    requestAuthorization: async (advisorId) => {
        const response = await api.post('/volunteers/request-authorization', { advisorId });
        return response.data;
    },

    // Get list of pending supervision requests for advisors
    getSupervisionRequests: async () => {
        const response = await api.get('/volunteers/supervision-requests');
        return response.data;
    },

    // Approve a representative's authorization request (Advisors only)
    approveRepresentative: async (id, validUntil) => {
        const response = await api.post(`/volunteers/supervision-requests/${id}/approve`, { validUntil });
        return response.data;
    },

    // Accept an open pro-bono task
    acceptTask: async (taskId) => {
        const response = await api.post(`/volunteers/tasks/${taskId}/accept`);
        return response.data;
    }
};

export default volunteerService;
