const db = require('../config/database');
const { errorResponse } = require('../utils/helpers');

/**
 * Verify API Key for users
 */
const authApiKey = async (req, res, next) => {
    try {
        // Get API key from header
        const apiKey = req.headers['x-api-key'];
        
        if (!apiKey) {
            return res.status(401).json(
                errorResponse('API Key tidak ditemukan. Harap sertakan API Key di header X-API-Key')
            );
        }

        // Verify API key in database
        const [users] = await db.query(
            'SELECT * FROM users WHERE api_key = ? AND status = ?',
            [apiKey, 'active']
        );

        if (users.length === 0) {
            return res.status(401).json(
                errorResponse('API Key tidak valid atau sudah tidak aktif')
            );
        }

        const user = users[0];

        // Check if API key is expired
        if (user.expires_at && new Date(user.expires_at) < new Date()) {
            return res.status(401).json(
                errorResponse('API Key telah kadaluarsa. Harap daftar ulang untuk mendapatkan API Key baru.')
            );
        }

        // Check rate limit
        const today = new Date().toISOString().split('T')[0];
        const lastRequest = user.last_request_at ? 
            new Date(user.last_request_at).toISOString().split('T')[0] : null;

        let requestCount = user.request_count;

        // Reset counter if it's a new day
        if (lastRequest !== today) {
            requestCount = 0;
        }

        if (requestCount >= user.rate_limit) {
            return res.status(429).json(
                errorResponse('Rate limit tercapai. Anda telah mencapai batas maksimal request untuk hari ini.')
            );
        }

        // Update request count
        await db.query(
            'UPDATE users SET request_count = ?, last_request_at = NOW() WHERE id = ?',
            [requestCount + 1, user.id]
        );

        // Attach user info to request
        req.user = user;
        
        next();
    } catch (error) {
        console.error('Auth API Key Error:', error);
        return res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

module.exports = authApiKey;