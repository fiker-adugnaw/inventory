const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    fileName: {
        type: String,
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['IDENTITY', 'LEGAL_CASE', 'TEMPLATE', 'EVIDENCE', 'OTHER'],
        default: 'OTHER'
    },
    sharedWith: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    status: {
        type: String,
        enum: ['ACTIVE', 'ARCHIVED', 'DELETED'],
        default: 'ACTIVE'
    }
}, { timestamps: true });

const Document = mongoose.model('Document', documentSchema);

module.exports = Document;
