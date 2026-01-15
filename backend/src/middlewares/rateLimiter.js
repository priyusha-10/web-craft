const rateLimit = require('express-rate-limit');

/**
 * Rate limiter for contact form submissions
 * Limit: 5 requests per 15 minutes per IP
 */
const contactRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 requests per windowMs
    message: {
        success: false,
        message: 'Too many contact form submissions from this IP, please try again later.',
    },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: 'Too many requests. Please try again in 15 minutes.',
        });
    },
});

/**
 * General API rate limiter
 * Limit: 100 requests per 15 minutes per IP
 */
const apiRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again later.',
    },
    standardHeaders: true,
    legacyHeaders: false,
});

module.exports = {
    contactRateLimiter,
    apiRateLimiter,
};
