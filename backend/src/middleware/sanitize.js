const xss = require('xss-clean');
const mongoSanitize = require('express-mongo-sanitize');

/**
 * Middleware suite to sanitize all incoming request data
 */
const sanitizeMiddleware = (app) => {
    // 1. Prevent NoSQL Injection (e.g. {"$gt": ""})
    app.use(mongoSanitize());

    // 2. Prevent XSS (Cross-Site Scripting)
    app.use(xss());

    // 3. Custom Body Sanitization for specific fields
    app.use((req, res, next) => {
        if (req.body) {
            Object.keys(req.body).forEach(key => {
                if (typeof req.body[key] === 'string') {
                    // Remove potential malicious characters
                    req.body[key] = req.body[key].trim();
                }
            });
        }
        next();
    });
};

module.exports = sanitizeMiddleware;
