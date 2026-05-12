/**
 * Simple in-memory rate limiter.
 * For production, swap with express-rate-limit + Redis.
 */
const rateLimitMap = new Map();

const rateLimit = ({ windowMs = 15 * 60 * 1000, max = 100, message = 'Too many requests' } = {}) => {
  return (req, res, next) => {
    const key = req.ip || 'unknown';
    const now = Date.now();
    const windowStart = now - windowMs;

    // Clean old entries for this IP
    const requests = (rateLimitMap.get(key) || []).filter((t) => t > windowStart);
    requests.push(now);
    rateLimitMap.set(key, requests);

    if (requests.length > max) {
      return res.status(429).json({ success: false, message });
    }

    // Set rate limit headers
    res.setHeader('X-RateLimit-Limit', max);
    res.setHeader('X-RateLimit-Remaining', Math.max(0, max - requests.length));
    next();
  };
};

// Auth-specific stricter limit
const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 20,
  message: 'Too many login attempts. Please try again in 15 minutes.',
});

// General API limit
const apiRateLimit = rateLimit({
  windowMs: 60 * 1000, // 1 min
  max: 60,
  message: 'Too many requests. Please slow down.',
});

module.exports = { authRateLimit, apiRateLimit };
