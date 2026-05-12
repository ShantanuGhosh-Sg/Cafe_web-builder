/**
 * Wraps async route handlers to automatically catch errors
 * and pass them to Express error middleware — eliminates
 * repetitive try/catch in every controller.
 *
 * Usage: router.get('/', asyncHandler(async (req, res) => { ... }))
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
