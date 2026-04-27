import api from './api';

const AI_SERVICE_URL = process.env.REACT_APP_AI_SERVICE_URL || 'http://localhost:5001';

export const aiService = {
    // Get legal guidance with jurisdiction filtering
    getLegalGuidance: async (query, language = 'English') => {
        try {
            const response = await api.post('/ai/guidance', { query, language });
            return response.data.data;
        } catch (error) {
            console.error('AI Service Error:', error);
            throw error;
        }
    },

    // Analyze document
    analyzeDocument: async (file) => {
        const formData = new FormData();
        formData.append('document', file);

        const response = await api.post('/ai/analyze-document', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data.data;
    },

    // Translate legal content
    translateText: async (text, targetLanguage) => {
        const response = await api.post('/ai/translate', { text, targetLanguage });
        return response.data.data;
    },

    // Get FAQ
    getFAQ: async () => {
        const response = await api.get('/ai/faq');
        return response.data;
    }
};
