const mcache = require('memory-cache');

/**
 * In-memory caching middleware
 * @param {number} duration - Cache duration in seconds
 */
const cache = (duration) => {
    return (req, res, next) => {
        // Only cache GET requests
        if (req.method !== 'GET') return next();

        const key = '__express__' + (req.originalUrl || req.url);
        const cachedBody = mcache.get(key);

        if (cachedBody) {
            return res.send(cachedBody);
        } else {
            res.sendResponse = res.send;
            res.send = (body) => {
                mcache.put(key, body, duration * 1000);
                res.sendResponse(body);
            };
            next();
        }
    };
};

module.exports = cache;
