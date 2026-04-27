const { HTTP_STATUS } = require('../config/constants');

const activeUser = (req, res, next) => {
    // Ensure user exists on request (from auth middleware)
    if (!req.user) {
        return res.status(HTTP_STATUS.UNAUTHORIZED).json({
            status: 'error',
            message: 'Not authorized'
        });
    }

    const { accountStatus, statusReason } = req.user;

    if (accountStatus === 'ACTIVE') {
        return next();
    }

    let message = 'Your account is not active.';
    
    if (accountStatus === 'PENDING_APPROVAL' || accountStatus === 'PENDING') {
        message = 'Your account is pending admin approval.';
    } else if (accountStatus === 'REJECTED') {
        message = `Your account was rejected. Reason: ${statusReason || 'Not specified'}`;
    } else if (accountStatus === 'SUSPENDED') {
        message = 'Your account has been suspended.';
    }

    return res.status(HTTP_STATUS.FORBIDDEN).json({
        status: 'error',
        message
    });
};

module.exports = { activeUser };
