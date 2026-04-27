const mongoose = require('mongoose');

const proBonoRequestSchema = new mongoose.Schema({
    clientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    caseType: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    incomeLevel: String,
    status: {
        type: String,
        enum: ['PENDING_ADMIN', 'APPROVED', 'REJECTED', 'ASSIGNED', 'CLOSED'],
        default: 'PENDING_ADMIN'
    },
    assignedLawyerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    adminNotes: String
}, { timestamps: true });

const ProBonoRequest = mongoose.model('ProBonoRequest', proBonoRequestSchema);

module.exports = ProBonoRequest;
