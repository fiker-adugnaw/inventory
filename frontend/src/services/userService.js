import api from './api';

const userService = {
    // Get current user profile
    getProfile: async () => {
        const response = await api.get('/users/profile');
        return response.data;
    },

    // Update user profile information
    updateProfile: async (userData) => {
        const response = await api.patch('/users/profile', userData);
        return response.data;
    },

    // Get user's system settings (language, notifications)
    getSettings: async () => {
        const response = await api.get('/users/settings');
        return response.data;
    },

    // Update user's system settings
    updateSettings: async (settings) => {
        const response = await api.patch('/users/settings', settings);
        return response.data;
    },

    // Deactivate user account
    deactivateAccount: async () => {
        const response = await api.post('/users/deactivate');
        return response.data;
    }
};

export default userService;
