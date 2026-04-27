import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/client';

const getAuthHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

const clientService = {
    getDashboard: () => axios.get(`${API_URL}/dashboard`, getAuthHeader()),
    
    getAIGuidance: (query, language) => 
        axios.post(`${API_URL}/ai-guidance`, { query, language }, getAuthHeader()),
    
    getLawyers: (params) => 
        axios.get(`${API_URL}/lawyers`, { ...getAuthHeader(), params }),
    
    requestProBono: (data) => 
        axios.post(`${API_URL}/pro-bono`, data, getAuthHeader()),
    
    updateSMSSettings: (data) => 
        axios.patch(`${API_URL}/sms-settings`, data, getAuthHeader()),
    
    uploadDocument: (formData) => 
        axios.post(`${API_URL}/upload-document`, formData, {
            headers: {
                ...getAuthHeader().headers,
                'Content-Type': 'multipart/form-data'
            }
        })
};

export default clientService;
