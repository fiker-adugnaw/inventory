const Appointment = require('../models/Appointment');
const User = require('../models/User');
const { getIO } = require('../socket/socketManager');
const smsService = require('../services/smsService');
const features = require('../config/features');

/**
 * Check if a professional is already booked at a given time
 */
const isOverlap = async (professionalId, dateTime, duration) => {
    const start = new Date(dateTime);
    const end = new Date(start.getTime() + duration * 60000);

    const existing = await Appointment.findOne({
        professionalId,
        status: { $in: ['PENDING', 'CONFIRMED'] },
        $or: [
            { dateTime: { $gte: start, $lt: end } },
            { 
                $expr: {
                    $and: [
                        { $lte: ['$dateTime', start] },
                        { $gt: [{ $add: ['$dateTime', { $multiply: ['$duration', 60000] }] }, start] }
                    ]
                }
            }
        ]
    });
    return !!existing;
};

exports.createAppointment = async (req, res) => {
    try {
        const { professionalId, dateTime, type, notes } = req.body;
        const duration = 60; // Standard 1 hour

        // 1. Check overlap
        if (await isOverlap(professionalId, dateTime, duration)) {
            return res.status(400).json({ status: 'error', message: 'Time slot already booked' });
        }

        // 2. Validate Professional
        const professional = await User.findById(professionalId);
        if (!professional || !['LAWYER', 'VOLUNTEER_ADVISOR', 'PRO_BONO'].includes(professional.role)) {
            return res.status(404).json({ status: 'error', message: 'Professional not found' });
        }

        // 3. Create Appointment
        const appointment = await Appointment.create({
            clientId: req.user._id,
            professionalId,
            professionalType: professional.role,
            dateTime,
            duration,
            type,
            notes,
            paymentStatus: features.PAYMENT_MODE === 'all_appointments' ? 'PENDING' : 'FREE'
        });

        // 4. Notify Professional
        const io = getIO();
        io.to(`user_${professionalId}`).emit('notification', {
            type: 'NEW_APPOINTMENT',
            message: `New ${type} request from ${req.user.fullName}`,
            appointmentId: appointment._id
        });

        // 5. Send SMS if enabled
        if (professional.smsEnabled) {
            await smsService.sendAppointmentReminder(
                professional.phone, 
                professional.fullName, 
                dateTime, 
                req.user.fullName
            );
        }

        res.status(201).json({ status: 'success', data: { appointment } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.confirmAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOneAndUpdate(
            { _id: req.params.id, professionalId: req.user._id },
            { status: 'CONFIRMED' },
            { new: true }
        ).populate('clientId');

        if (!appointment) return res.status(404).json({ status: 'error', message: 'Appointment not found' });

        // Notify Client
        getIO().to(`user_${appointment.clientId._id}`).emit('notification', {
            type: 'APPOINTMENT_CONFIRMED',
            message: `Your appointment with ${req.user.fullName} has been confirmed.`,
            appointmentId: appointment._id
        });

        res.status(200).json({ status: 'success', data: { appointment } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOne({ _id: req.params.id });
        
        if (!appointment) return res.status(404).json({ status: 'error', message: 'Appointment not found' });
        
        // Authorization check
        if (appointment.clientId.toString() !== req.user._id.toString() && 
            appointment.professionalId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ status: 'error', message: 'Unauthorized' });
        }

        appointment.status = 'CANCELLED';
        await appointment.save();

        // Notify other participant
        const notifyId = appointment.clientId.toString() === req.user._id.toString() 
            ? appointment.professionalId 
            : appointment.clientId;

        getIO().to(`user_${notifyId}`).emit('notification', {
            type: 'APPOINTMENT_CANCELLED',
            message: `Appointment on ${new Date(appointment.dateTime).toLocaleDateString()} was cancelled.`,
            appointmentId: appointment._id
        });

        res.status(200).json({ status: 'success', message: 'Appointment cancelled' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getMyAppointments = async (req, res) => {
    try {
        const query = req.user.role === 'CLIENT' 
            ? { clientId: req.user._id } 
            : { professionalId: req.user._id };

        const appointments = await Appointment.find(query)
            .populate('clientId professionalId', 'fullName phone email role')
            .sort({ dateTime: 1 });

        res.status(200).json({ status: 'success', results: appointments.length, data: { appointments } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.updateAvailability = async (req, res) => {
    try {
        const { availability } = req.body; // Array of objects { day, slots: [{start, end}] }
        await User.findByIdAndUpdate(req.user._id, { availability });
        res.status(200).json({ status: 'success', message: 'Availability updated' });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};

exports.getAvailableSlots = async (req, res) => {
    try {
        const professional = await User.findById(req.params.lawyerId);
        if (!professional) return res.status(404).json({ status: 'error', message: 'Professional not found' });

        // Logic would normally generate slots based on 'availability' array 
        // and filter out 'appointments' for that day.
        // For production simplicity, we return the raw availability.
        res.status(200).json({ status: 'success', data: { availability: professional.availability || [] } });
    } catch (err) {
        res.status(500).json({ status: 'error', message: err.message });
    }
};