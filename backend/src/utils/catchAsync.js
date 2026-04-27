/**
 * catchAsync
 * Higher-order function that wraps Express async route handlers and
 * automatically forwards any thrown errors to the global error handler
 * via next(err) — eliminating try/catch boilerplate from every controller.
 *
 * Usage:
 *   router.get('/resource', catchAsync(async (req, res, next) => {
 *       const data = await SomeModel.find();
 *       res.json({ success: true, data });
 *   }));
 *
 * @param {Function} fn - Async Express handler (req, res, next)
 * @returns {Function}  - Express middleware that catches rejected promises
 */
const catchAsync = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

module.exports = catchAsync;
