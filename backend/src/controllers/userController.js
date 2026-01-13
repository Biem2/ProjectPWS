const db = require('../config/database');
const bcrypt = require('bcryptjs');
const { 
    generateApiKey, 
    generateApiSecret, 
    calculateExpiryDate,
    successResponse, 
    errorResponse 
} = require('../utils/helpers');

/**
 * Register new user and generate API key
 */
const register = async (req, res) => {
    try {
        const { name, email, organization } = req.body;

        // Validation
        if (!name || !email) {
            return res.status(400).json(
                errorResponse('Nama dan email harus diisi')
            );
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json(
                errorResponse('Format email tidak valid')
            );
        }

        // Check if email already exists
        const [existingUsers] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(400).json(
                errorResponse('Email sudah terdaftar. Gunakan email lain atau hubungi admin jika Anda lupa API key.')
            );
        }

        // Generate API key and secret
        const apiKey = generateApiKey(process.env.API_KEY_PREFIX || 'nha_', 32);
        const apiSecret = generateApiSecret(64);
        const hashedSecret = await bcrypt.hash(apiSecret, 10);
        const expiresAt = calculateExpiryDate(365); // 1 year

        // Insert new user
        const [result] = await db.query(
            `INSERT INTO users (name, email, organization, api_key, api_secret, expires_at, status, rate_limit) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, email, organization || null, apiKey, hashedSecret, expiresAt, 'active', 1000]
        );

        // Return API key (only show secret once)
        res.status(201).json(successResponse({
            user_id: result.insertId,
            name,
            email,
            organization: organization || null,
            api_key: apiKey,
            api_secret: apiSecret,  // Only shown once!
            rate_limit: 1000,
            expires_at: expiresAt,
            status: 'active'
        }, 'Registrasi berhasil! Simpan API Key dan API Secret Anda dengan aman. API Secret hanya ditampilkan sekali.'));

    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

/**
 * Get API key info
 */
const getApiKeyInfo = async (req, res) => {
    try {
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(400).json(
                errorResponse('API Key tidak ditemukan di header')
            );
        }

        const [users] = await db.query(
            `SELECT id, name, email, organization, api_key, status, rate_limit, 
                    request_count, last_request_at, expires_at, created_at 
             FROM users WHERE api_key = ?`,
            [apiKey]
        );

        if (users.length === 0) {
            return res.status(404).json(
                errorResponse('API Key tidak ditemukan')
            );
        }

        const user = users[0];

        // Calculate remaining requests
        const today = new Date().toISOString().split('T')[0];
        const lastRequest = user.last_request_at ? 
            new Date(user.last_request_at).toISOString().split('T')[0] : null;

        const remainingRequests = lastRequest === today ? 
            user.rate_limit - user.request_count : user.rate_limit;

        res.json(successResponse({
            ...user,
            remaining_requests: remainingRequests,
            requests_today: lastRequest === today ? user.request_count : 0
        }));

    } catch (error) {
        console.error('Get API Key Info Error:', error);
        res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

module.exports = {
    register,
    getApiKeyInfo
};