const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/helpers');

/**
 * Verify JWT token for admin
 */
const authAdmin = async (req, res, next) => {
    try {
        // Get token from header
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json(
                errorResponse('Token tidak ditemukan. Harap login terlebih dahulu.')
            );
        }

        const token = authHeader.substring(7); // Remove 'Bearer '

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach admin info to request
        req.admin = decoded;
        
        next();
    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json(
                errorResponse('Token tidak valid')
            );
        }
        
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json(
                errorResponse('Token telah kadaluarsa. Harap login kembali.')
            );
        }
        
        return res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

module.exports = authAdmin;