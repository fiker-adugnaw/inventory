import api from './api';

const forumService = {
    // Get all forum posts with filtering
    getPosts: async (filters = {}) => {
        const response = await api.get('/forum/posts', { params: filters });
        return response.data;
    },

    // Get a specific post by ID
    getPostById: async (id) => {
        const response = await api.get(`/forum/posts/${id}`);
        return response.data;
    },

    // Create a new forum post
    createPost: async (postData) => {
        const response = await api.post('/forum/posts', postData);
        return response.data;
    },

    // Add an answer/reply to a post
    addAnswer: async (postId, content) => {
        const response = await api.post(`/forum/posts/${postId}/answers`, { content });
        return response.data;
    },

    // Vote on a post or answer
    vote: async (id, type, voteType) => {
        const endpoint = type === 'post' ? `/forum/posts/${id}/vote` : `/forum/answers/${id}/vote`;
        const response = await api.post(endpoint, { voteType });
        return response.data;
    },

    // Flag a post for moderation
    flagPost: async (id, reason, details) => {
        const response = await api.post(`/forum/posts/${id}/flag`, { reason, details });
        return response.data;
    }
};

export default forumService;
