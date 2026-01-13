// Konfigurasi API - DISESUAIKAN DENGAN BACKEND YANG ADA
const API_BASE_URL = 'http://localhost:5001/api'; // PORT 5000, bukan 5001
const API_ENDPOINTS = {
    // Admin Auth - SESUAI routes/auth.js
    adminLogin: `${API_BASE_URL}/auth/login`,
    adminProfile: `${API_BASE_URL}/auth/profile`,
    adminUpdatePassword: `${API_BASE_URL}/auth/password`,
    
    // User API - SESUAI routes/user.js
    userRegister: `${API_BASE_URL}/user/register`,
    userInfo: `${API_BASE_URL}/user/info`,
    
    // Public API - SESUAI dengan routes/dances.js dan routes/batiks.js
    traditionalDances: `${API_BASE_URL}/traditional-dances`,      // ✅ BENAR
    batikPatterns: `${API_BASE_URL}/batik-patterns`,             // ✅ BENAR
    traditionalDanceById: (id) => `${API_BASE_URL}/traditional-dances/${id}`,
    batikPatternById: (id) => `${API_BASE_URL}/batik-patterns/${id}`,
    
    // Admin Dashboard - SESUAI routes/dashboard.js
    dashboardStats: `${API_BASE_URL}/dashboard/statistics`,
    dashboardUsers: `${API_BASE_URL}/dashboard/users`,
    
    // CRUD Admin (untuk batik)
    createBatik: `${API_BASE_URL}/batik-patterns`,
    updateBatik: (id) => `${API_BASE_URL}/batik-patterns/${id}`,
    deleteBatik: (id) => `${API_BASE_URL}/batik-patterns/${id}`,
    
    // CRUD Admin (untuk dance)
    createDance: `${API_BASE_URL}/traditional-dances`,
    updateDance: (id) => `${API_BASE_URL}/traditional-dances/${id}`,
    deleteDance: (id) => `${API_BASE_URL}/traditional-dances/${id}`,
    
    // Root untuk check API
    root: API_BASE_URL
};

// Helper untuk headers - DIPERBAIKI
function getAuthHeaders(type = 'user') {
    const headers = {
        'Content-Type': 'application/json',
    };
    
    if (type === 'user') {
        const apiKey = localStorage.getItem('apiKey');
        if (apiKey) {
            headers['x-api-key'] = apiKey;  // ✅ SESUAI middleware authApiKey
        }
    } else if (type === 'admin') {
        const adminToken = localStorage.getItem('adminToken');
        if (adminToken) {
            headers['Authorization'] = `Bearer ${adminToken}`;  // ✅ SESUAI middleware authAdmin
        }
    }
    
    return headers;
}

// Cek login status
function isLoggedIn() {
    return !!localStorage.getItem('apiKey') || !!localStorage.getItem('adminToken');
}

function isAdmin() {
    return !!localStorage.getItem('adminToken');
}

// Ambil data user
function getUserData() {
    if (isAdmin()) {
        return {
            name: localStorage.getItem('adminName') || 'Admin',
            email: localStorage.getItem('adminEmail') || '',
            role: 'admin',
            token: localStorage.getItem('adminToken') || ''
        };
    } else {
        return {
            name: localStorage.getItem('userName') || 'User',
            email: localStorage.getItem('userEmail') || '',
            apiKey: localStorage.getItem('apiKey') || '',
            organization: localStorage.getItem('userOrganization') || '',
            role: 'user'
        };
    }
}

// Redirect berdasarkan auth
function checkAuthAndRedirect() {
    if (isLoggedIn()) {
        if (isAdmin()) {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'user.html';
        }
    }
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

function requireAdmin() {
    if (!isAdmin()) {
        window.location.href = 'login.html';
    }
}
// Di config.js, tambah fungsi untuk pagination
function getPaginationParams(page = 1, limit = 100) {
    return `?page=${page}&limit=${limit}`;
}
//config
// Export
window.API_BASE_URL = API_BASE_URL;
window.API_ENDPOINTS = API_ENDPOINTS;
window.getAuthHeaders = getAuthHeaders;
window.isLoggedIn = isLoggedIn;
window.isAdmin = isAdmin;
window.getUserData = getUserData;
window.checkAuthAndRedirect = checkAuthAndRedirect;
window.requireAuth = requireAuth;
window.requireAdmin = requireAdmin;