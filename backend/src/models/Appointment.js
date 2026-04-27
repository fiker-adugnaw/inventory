const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    professionalId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    professionalType: {
        type: String,
        enum: ['LAWYER', 'VOLUNTEER_ADVISOR', 'PRO_BONO'],
        required: true
    },
    dateTime: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        default: 60 // Minutes
    },
    status: {
        type: String,
        enum: ['PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED', 'RESCHEDULED'],
        default: 'PENDING'
    },
    type: {
        type: String,
        enum: ['CONSULTATION', 'REPRESENTATION', 'ADVISORY'],
        required: true
    },
    notes: {
        type: String,
        maxlength: 1000
    },
    reminderSent: {
        type: Boolean,
        default: false
    },
    paymentStatus: {
        type: String,
        enum: ['PENDING', 'PAID', 'FREE', 'REFUNDED'],
        default: 'FREE'
    },
    paymentId: {
        type: String // Chapa transaction reference
    }
}, {
    timestamps: true
});

// Index for quick overlap checks
appointmentSchema.index({ professionalId: 1, dateTime: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);
