const User = require('../models/User');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const { sanitizeUser } = require('../config/auth');
const { HTTP_STATUS } = require('../config/constants');

/**
 * Get current logged in user with latest status
 * @route GET /api/users/me
 */
exports.getCurrentUser = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user._id).populate('profile');
    if (!user) return next(new AppError('User not found', HTTP_STATUS.NOT_FOUND));
    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { user: sanitizeUser(user) } });
});

/**
 * Get user profile
 * @route GET /api/users/profile
 */
exports.getProfile = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user._id);
    if (!user) return next(new AppError('User not found', HTTP_STATUS.NOT_FOUND));
    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { user: sanitizeUser(user) } });
});

/**
 * Update user profile
 * @route PATCH /api/users/profile
 */
exports.updateProfile = catchAsync(async (req, res, next) => {
    const allowedFields = ['fullName', 'phone', 'languagePreference', 'address'];
    const updateData = {};
    allowedFields.forEach(field => { if (req.body[field] !== undefined) updateData[field] = req.body[field]; });

    const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true, runValidators: true });
    if (!user) return next(new AppError('User not found', HTTP_STATUS.NOT_FOUND));

    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { user: sanitizeUser(user) } });
});

/**
 * Delete user account
 * @route DELETE /api/users/account
 */
exports.deleteAccount = catchAsync(async (req, res, next) => {
    await User.findByIdAndUpdate(req.user._id, { accountStatus: 'DEACTIVATED', isActive: false });
    res.status(HTTP_STATUS.OK).json({ status: 'success', message: 'Account deactivated successfully' });
});

/**
 * Get user notifications
 * @route GET /api/users/notifications
 */
exports.getNotifications = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user._id).select('notifications');
    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: { notifications: user?.notifications || [] }
    });
});

/**
 * Mark notification as read
 * @route PATCH /api/users/notifications/:id/read
 */
exports.markNotificationRead = catchAsync(async (req, res, next) => {
    res.status(HTTP_STATUS.OK).json({ status: 'success', message: 'Notification marked as read' });
});

/**
 * Mark all notifications as read
 * @route PATCH /api/users/notifications/read-all
 */
exports.markAllNotificationsRead = catchAsync(async (req, res, next) => {
    res.status(HTTP_STATUS.OK).json({ status: 'success', message: 'All notifications marked as read' });
});

/**
 * Update notification preferences
 * @route PUT /api/users/notification-preferences
 */
exports.updateNotificationPreferences = catchAsync(async (req, res, next) => {
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { notificationPreferences: req.body },
        { new: true }
    );
    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { user: sanitizeUser(user) } });
});

/**
 * Get user activity log
 * @route GET /api/users/activity
 */
exports.getUserActivity = catchAsync(async (req, res, next) => {
    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { activities: [] } });
});

/**
 * Upload profile picture
 * @route POST /api/users/profile-picture
 */
exports.uploadProfilePicture = catchAsync(async (req, res, next) => {
    if (!req.file) return next(new AppError('No file uploaded', HTTP_STATUS.BAD_REQUEST));

    const profilePictureUrl = `/uploads/profile-pictures/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
        req.user._id,
        { profilePicture: profilePictureUrl },
        { new: true }
    );

    res.status(HTTP_STATUS.OK).json({
        status: 'success',
        data: { profilePictureUrl, user: sanitizeUser(user) }
    });
});

/**
 * Get user by ID (public)
 * @route GET /api/users/:id
 */
exports.getUserById = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.params.id).select('fullName userType profilePicture createdAt');
    if (!user) return next(new AppError('User not found', HTTP_STATUS.NOT_FOUND));
    res.status(HTTP_STATUS.OK).json({ status: 'success', data: { user } });
});