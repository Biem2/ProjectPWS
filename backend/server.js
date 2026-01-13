const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Import routes
const authRoutes = require('./src/routes/auth');
const userRoutes = require('./src/routes/user');
const danceRoutes = require('./src/routes/dances');
const batikRoutes = require('./src/routes/batiks');
const dashboardRoutes = require('./src/routes/dashboard');

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/traditional-dances', danceRoutes);
app.use('/api/batik-patterns', batikRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Budaya API',
        version: '1.0.0',
        endpoints: {
            auth: {
                login: 'POST /api/auth/login',
                profile: 'GET /api/auth/profile (Admin)',
                updatePassword: 'PUT /api/auth/password (Admin)'
            },
            user: {
                register: 'POST /api/user/register',
                apiKeyInfo: 'GET /api/user/info (requires API Key)'
            },
            publicApi: {
                traditionalDances: 'GET /api/traditional-dances (requires API Key)',
                batikPatterns: 'GET /api/batik-patterns (requires API Key)'
            },
            admin: {
                dashboard: 'GET /api/dashboard/statistics (Admin)',
                users: 'GET /api/dashboard/users (Admin)',
                crud: 'POST/PUT/DELETE endpoints for all data categories (Admin)'
            }
        },
        documentation: 'http://localhost/phpmyadmin/index.php?route=/database/sql&db=budaya_db'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint tidak ditemukan'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan pada server',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║     🏛️  NUSANTARA HERITAGE API 🏛️                    ║
║                                                       ║
║     Server running on port ${PORT}                     ║
║     Environment: ${process.env.NODE_ENV}                         ║
║                                                       ║
║     📚 API Documentation: http://localhost:${PORT}      ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
    `);
});

module.exports = app;