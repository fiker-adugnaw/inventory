const mongoose = require('mongoose');

const auditSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    action: { type: String, required: true }, // e.g., 'USER_APPROVED', 'APPOINTMENT_CANCELLED'
    module: { type: String, required: true }, // e.g., 'AUTH', 'APPOINTMENT', 'DOCUMENT'
    details: { type: Object },
    ipAddress: { type: String },
    userAgent: { type: String },
    severity: { type: String, enum: ['INFO', 'WARNING', 'CRITICAL'], default: 'INFO' }
}, {
    timestamps: true
});

const AuditLog = mongoose.model('AuditLog', auditSchema);

const logAction = async (req, action, module, details = {}, severity = 'INFO') => {
    try {
        await AuditLog.create({
            userId: req.user ? req.user._id : null,
            action,
            module,
            details,
            ipAddress: req.ip,
            userAgent: req.get('User-Agent'),
            severity
        });
    } catch (err) {
        console.error('❌ Audit Logging Failed:', err.message);
    }
};

module.exports = { logAction };
