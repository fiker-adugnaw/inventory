const User = require('../models/User');
const Appointment = require('../models/Appointment');
const Document = require('../models/Document');
const ProBonoRequest = require('../models/ProBonoRequest');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const { HTTP_STATUS } = require('../config/constants');
const { validateEthiopianPhone } = require('../services/smsService');

/**
 * Get Client Dashboard aggregated data
 */
exports.getDashboard = catchAsync(async (req, res, next) => {
    const userId = req.user._id;

    const [appointments, documents, proBono, user] = await Promise.all([
        Appointment.find({ clientId: userId }).sort({ dateTime: 1 }).limit(5).populate('professionalId', 'fullName userType'),
        Document.find({ userId: userId }).sort({ createdAt: -1 }).limit(5),
        ProBonoRequest.findOne({ clientId: userId }).sort({ createdAt: -1 }),
        User.findById(userId).select('-password')
    ]);

    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: {
            user,
            appointments,
            documents,
            proBono,
            stats: {
                totalAppointments: appointments.length,
                totalDocuments: documents.length
            }
        }
    });
});

/**
 * Get AI Legal Guidance (FR4-FR6)
 */
exports.getAIGuidance = catchAsync(async (req, res, next) => {
    const { query, language } = req.body;
    
    // Mock AI response for now
    let response = language === 'AMHARIC' 
        ? "ይህ የሙከራ ምላሽ ነው። እባክዎን የሕግ ባለሙያ ያማክሩ።"
        : "This is a mock AI response. This is not legal advice. Consult a licensed lawyer.";

    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: {
            response,
            disclaimer: "This is not legal advice. Consult a licensed lawyer. ይህ የሕግ ምክር አይደለም። የሕግ ባለሙያ ያማክሩ።"
        }
    });
});

/**
 * Get approved lawyers for directory (FR7-FR9)
 */
exports.getLawyers = catchAsync(async (req, res, next) => {
    const { specialization, region } = req.query;
    
    const query = { 
        userType: 'LAWYER', 
        accountStatus: 'ACTIVE' 
    };

    if (specialization) query.specialization = specialization;
    // Assuming region is stored in user profile or profile linked model
    
    const lawyers = await User.find(query).select('fullName email phone specialization experienceYears rating');

    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: { lawyers }
    });
});

/**
 * Request Pro Bono Representation (FR13-FR15)
 */
exports.requestProBono = catchAsync(async (req, res, next) => {
    const { caseType, description, incomeLevel } = req.body;

    const request = await ProBonoRequest.create({
        clientId: req.user._id,
        caseType,
        description,
        incomeLevel,
        status: 'PENDING_ADMIN'
    });

    res.status(HTTP_STATUS.CREATED).json({
        status: 'success',
        data: { request }
    });
});

/**
 * Update SMS Reminder Settings (FR22)
 */
exports.updateSMSSettings = catchAsync(async (req, res, next) => {
    const { smsEnabled, smsPhone } = req.body;

    if (smsEnabled && !validateEthiopianPhone(smsPhone)) {
        return next(new AppError('Invalid Ethiopian phone number format (+251...)', HTTP_STATUS.BAD_REQUEST));
    }

    const user = await User.findByIdAndUpdate(req.user._id, {
        smsEnabled,
        smsPhone
    }, { new: true }).select('smsEnabled smsPhone');

    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: { user }
    });
});

/**
 * Upload Document (FR17-FR19)
 */
exports.uploadDocument = catchAsync(async (req, res, next) => {
    if (!req.file) return next(new AppError('No file uploaded', HTTP_STATUS.BAD_REQUEST));

    const document = await Document.create({
        userId: req.user._id,
        fileName: req.file.originalname,
        fileUrl: `/uploads/documents/${req.file.filename}`,
        type: req.body.type || 'OTHER'
    });

    res.status(HTTP_STATUS.CREATED).json({
        status: 'success',
        data: { document }
    });
});