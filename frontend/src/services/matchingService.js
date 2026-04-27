import api from './api';

export const matchingService = {
    findLawyers: async (filters) => {
        try {
            const response = await api.get('/lawyers/matching', { params: filters });
            return response.data;
        } catch (e) {
            // Mock empty list for now until backend is up
            return [];
        }
    }
};
