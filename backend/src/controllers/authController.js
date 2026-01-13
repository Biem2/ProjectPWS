const db = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * Admin Login
 */
const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // Validation
        if (!username || !password) {
            return res.status(400).json(
                errorResponse('Username dan password harus diisi')
            );
        }

        // Find admin
        const [admins] = await db.query(
            'SELECT * FROM admins WHERE username = ? OR email = ?',
            [username, username]
        );

        if (admins.length === 0) {
            return res.status(401).json(
                errorResponse('Username atau password salah')
            );
        }

        const admin = admins[0];

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, admin.password);

        if (!isPasswordValid) {
            return res.status(401).json(
                errorResponse('Username atau password salah')
            );
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                id: admin.id,
                username: admin.username,
                email: admin.email
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        // Return response
        res.json(successResponse({
            token,
            admin: {
                id: admin.id,
                username: admin.username,
                email: admin.email,
                full_name: admin.full_name
            }
        }, 'Login berhasil'));

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

/**
 * Get Admin Profile
 */
const getProfile = async (req, res) => {
    try {
        const adminId = req.admin.id;

        const [admins] = await db.query(
            'SELECT id, username, email, full_name, created_at FROM admins WHERE id = ?',
            [adminId]
        );

        if (admins.length === 0) {
            return res.status(404).json(
                errorResponse('Admin tidak ditemukan')
            );
        }

        res.json(successResponse(admins[0]));

    } catch (error) {
        console.error('Get Profile Error:', error);
        res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

/**
 * Update Admin Password
 */
const updatePassword = async (req, res) => {
    try {
        const adminId = req.admin.id;
        const { old_password, new_password } = req.body;

        // Validation
        if (!old_password || !new_password) {
            return res.status(400).json(
                errorResponse('Password lama dan password baru harus diisi')
            );
        }

        if (new_password.length < 6) {
            return res.status(400).json(
                errorResponse('Password baru minimal 6 karakter')
            );
        }

        // Get admin
        const [admins] = await db.query(
            'SELECT * FROM admins WHERE id = ?',
            [adminId]
        );

        if (admins.length === 0) {
            return res.status(404).json(
                errorResponse('Admin tidak ditemukan')
            );
        }

        const admin = admins[0];

        // Verify old password
        const isOldPasswordValid = await bcrypt.compare(old_password, admin.password);

        if (!isOldPasswordValid) {
            return res.status(401).json(
                errorResponse('Password lama salah')
            );
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(new_password, 10);

        // Update password
        await db.query(
            'UPDATE admins SET password = ? WHERE id = ?',
            [hashedPassword, adminId]
        );

        res.json(successResponse(null, 'Password berhasil diubah'));

    } catch (error) {
        console.error('Update Password Error:', error);
        res.status(500).json(
            errorResponse('Terjadi kesalahan pada server')
        );
    }
};

module.exports = {
    login,
    getProfile,
    updatePassword
};