const db = require('../config/database');

/**
 * Log API requests
 */
const apiLogger = async (req, res, next) => {
    const startTime = Date.now();
    
    // Override res.json to capture status code
    const originalJson = res.json.bind(res);
    
    res.json = function (body) {
        const responseTime = Date.now() - startTime;
        
        // Log to database (async, don't wait)
        logRequest(req, res.statusCode, responseTime).catch(err => {
            console.error('Error logging request:', err);
        });
        
        return originalJson(body);
    };
    
    next();
};

async function logRequest(req, statusCode, responseTime) {
    try {
        const userId = req.user ? req.user.id : null;
        const apiKey = req.headers['x-api-key'] || null;
        const endpoint = req.originalUrl;
        const method = req.method;
        const ipAddress = req.ip || req.connection.remoteAddress;
        const userAgent = req.get('user-agent');

        await db.query(
            `INSERT INTO api_logs (user_id, api_key, endpoint, method, status_code, response_time, ip_address, user_agent) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [userId, apiKey, endpoint, method, statusCode, responseTime, ipAddress, userAgent]
        );
    } catch (error) {
        console.error('Error inserting log:', error);
    }
}

module.exports = apiLogger;