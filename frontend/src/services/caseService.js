import api from './api';

export const caseService = {
    getCases: async () => {
        try {
            const response = await api.get('/cases');
            return response.data;
        } catch (e) {
            // return mock data if backend not available
            return [];
        }
    },
    getCaseById: async (id) => {
        try {
            const response = await api.get(`/cases/${id}`);
            return response.data;
        } catch (e) {
            return null;
        }
    }
};
