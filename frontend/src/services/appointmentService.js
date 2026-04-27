import api from './api';

const appointmentService = {
    // Get all appointments for current user
    getMyAppointments: async () => {
        const response = await api.get('/appointments/my');
        return response.data;
    },

    // Get appointment by ID
    getAppointmentById: async (id) => {
        const response = await api.get(`/appointments/${id}`);
        return response.data;
    },

    // Create a new appointment
    createAppointment: async (appointmentData) => {
        const response = await api.post('/appointments', appointmentData);
        return response.data;
    },

    // Update appointment status (confirm, cancel, complete)
    updateAppointmentStatus: async (id, status, notes = '') => {
        const response = await api.patch(`/appointments/${id}/status`, { status, notes });
        return response.data;
    },

    // Get available slots for a lawyer on a specific date
    getAvailableSlots: async (lawyerId, date) => {
        const response = await api.get(`/appointments/lawyer/${lawyerId}/slots`, { params: { date } });
        return response.data;
    },

    // Add feedback to an appointment
    addFeedback: async (id, feedbackData) => {
        const response = await api.post(`/appointments/${id}/feedback`, feedbackData);
        return response.data;
    }
};

export default appointmentService;
