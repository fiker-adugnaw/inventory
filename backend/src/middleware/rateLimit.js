const rateLimit = require('express-rate-limit');

// 1. Global API Limiter
exports.globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000,
    message: { status: 'error', message: 'Too many requests, please try again later.' },
    standardHeaders: true,
    legacyHeaders: false
});

// 2. Strict Auth Limiter (Login/Register)
exports.authLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 10, // 10 attempts per hour
    message: { status: 'error', message: 'Too many authentication attempts. Account temporarily locked for 1 hour.' },
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true
});

// 3. SMS Gateway Limiter (Prevents expensive abuse)
exports.smsLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 20, // 20 SMS per hour per user
    message: { status: 'error', message: 'SMS notification quota exceeded.' },
    standardHeaders: true,
    legacyHeaders: false
});

// 4. AI Service Limiter
exports.aiLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
    max: 50, // 50 AI queries per day
    message: { status: 'error', message: 'Daily AI guidance quota reached.' },
    standardHeaders: true,
    legacyHeaders: false
});
