import { rateLimit } from "express-rate-limit";

const loginRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: true,
    message: {
        success: false,
        message: 'Too many login attempts. Please try again later'
    }
})

export default loginRateLimiter