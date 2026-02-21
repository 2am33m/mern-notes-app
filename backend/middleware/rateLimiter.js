import ratelimit from "../Config/upstash.js";


const rateLimiter = async (req, res, next) => {
    try {
        const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        const { success } = await ratelimit.limit(ip || 'global');
        if (!success) {
            return res.status(429).json({ message: 'Too many requests, please try again later.' });
        }
        next();
    } catch (error) {
        console.error('Error in rateLimiter middleware', error);
        next(error);
    }
};

export default rateLimiter; 