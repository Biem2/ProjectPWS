// ===== ADMIN AUTH =====
async function adminLogin(email, password) {
    try {
        const response = await fetch(API_ENDPOINTS.adminLogin, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success && data.token) {
            // Simpan data admin
            localStorage.setItem('adminToken', data.token);
            localStorage.setItem('adminName', data.user?.name || 'Admin');
            localStorage.setItem('adminEmail', data.user?.email || email);
            localStorage.setItem('adminRole', 'admin');
            
            return {
                success: true,
                message: 'Login admin berhasil!'
            };
        }
        
        return {
            success: false,
            message: data.message || 'Login gagal'
        };
    } catch (error) {
        return {
            success: false,
            message: 'Koneksi error: ' + error.message
        };
    }
}

// ===== DATA FETCH FUNCTIONS (DIPERBAIKI) =====
async function getTraditionalDances(page = 1, limit = 100) {
    try {
        const url = `${API_ENDPOINTS.traditionalDances}?page=${page}&limit=${limit}`;
        console.log('🌐 Fetching dances from:', url);
        
        const response = await fetch(url, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📦 Dances response:', data);
        return data;
        
    } catch (error) {
        console.error('❌ Error fetching dances:', error);
        return { 
            success: false, 
            message: 'Gagal mengambil data tarian: ' + error.message 
        };
    }
}

async function getBatikPatterns(page = 1, limit = 100) {
    try {
        const url = `${API_ENDPOINTS.batikPatterns}?page=${page}&limit=${limit}`;
        console.log('🌐 Fetching batik from:', url);
        
        const response = await fetch(url, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📦 Batik response:', data);
        return data;
        
    } catch (error) {
        console.error('❌ Error fetching batik:', error);
        return { 
            success: false, 
            message: 'Gagal mengambil data batik: ' + error.message 
        };
    }
}

// ===== USER AUTH =====
async function userRegister(name, email, organization = '') {
    try {
        const response = await fetch(API_ENDPOINTS.userRegister, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, organization })
        });
        
        const data = await response.json();
        
        if (data.success && data.data) {
            const user = data.data;
            
            // Simpan ke localStorage
            localStorage.setItem('apiKey', user.api_key);
            localStorage.setItem('apiSecret', user.api_secret);
            localStorage.setItem('userName', user.name);
            localStorage.setItem('userEmail', user.email);
            localStorage.setItem('userOrganization', user.organization || '');
            localStorage.setItem('userId', user.user_id);
            localStorage.setItem('rateLimit', user.rate_limit || 1000);
            
            return {
                success: true,
                data: user,
                message: 'Registrasi berhasil!'
            };
        }
        
        return {
            success: false,
            message: data.message || 'Registrasi gagal'
        };
    } catch (error) {
        return {
            success: false,
            message: 'Koneksi error: ' + error.message
        };
    }
}

async function userLogin(apiKey) {
    try {
        const response = await fetch(API_ENDPOINTS.userInfo, {
            headers: getAuthHeaders('user') // Gunakan header dengan x-api-key
        });
        
        if (response.ok) {
            const data = await response.json();
            
            if (data.success && data.data) {
                const user = data.data;
                
                // Simpan data
                localStorage.setItem('apiKey', apiKey);
                localStorage.setItem('userName', user.name);
                localStorage.setItem('userEmail', user.email);
                localStorage.setItem('userOrganization', user.organization || '');
                localStorage.setItem('rateLimit', user.rate_limit || 1000);
                localStorage.setItem('remainingRequests', user.remaining_requests || user.rate_limit || 1000);
                
                return {
                    success: true,
                    message: 'Login berhasil!'
                };
            }
        }
        
        return {
            success: false,
            message: 'API Key tidak valid'
        };
    } catch (error) {
        return {
            success: false,
            message: 'Koneksi error: ' + error.message
        };
    }
}

// ===== DATA FETCH FUNCTIONS =====
async function getTraditionalDances() {
    try {
        const response = await fetch(API_ENDPOINTS.traditionalDances, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching dances:', error);
        return { 
            success: false, 
            message: 'Gagal mengambil data tarian: ' + error.message 
        };
    }
}

async function getBatikPatterns() {
    try {
        const response = await fetch(API_ENDPOINTS.batikPatterns, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('Error fetching batik:', error);
        return { 
            success: false, 
            message: 'Gagal mengambil data batik: ' + error.message 
        };
    }
}

async function getTraditionalDanceById(id) {
    try {
        const response = await fetch(API_ENDPOINTS.traditionalDanceById(id), {
            headers: getAuthHeaders()
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

async function getBatikPatternById(id) {
    try {
        const response = await fetch(API_ENDPOINTS.batikPatternById(id), {
            headers: getAuthHeaders()
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

// ===== ADMIN FUNCTIONS =====
async function getDashboardStats() {
    try {
        const response = await fetch(API_ENDPOINTS.dashboardStats, {
            headers: getAuthHeaders('admin')
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

async function getDashboardUsers() {
    try {
        const response = await fetch(API_ENDPOINTS.dashboardUsers, {
            headers: getAuthHeaders('admin')
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

// Create new batik (admin only)
async function createBatikPattern(batikData) {
    try {
        const response = await fetch(API_ENDPOINTS.createBatik, {
            method: 'POST',
            headers: getAuthHeaders('admin'),
            body: JSON.stringify(batikData)
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

// Create new dance (admin only)
async function createTraditionalDance(danceData) {
    try {
        const response = await fetch(API_ENDPOINTS.createDance, {
            method: 'POST',
            headers: getAuthHeaders('admin'),
            body: JSON.stringify(danceData)
        });
        return await response.json();
    } catch (error) {
        return { success: false, message: error.message };
    }
}

// ===== COMMON FUNCTIONS =====
function logout() {
    localStorage.clear();
    window.location.href = 'index.html';
}

async function getProfile() {
    try {
        if (isAdmin()) {
            const response = await fetch(API_ENDPOINTS.adminProfile, {
                headers: getAuthHeaders('admin')
            });
            
            if (response.ok) {
                const data = await response.json();
                return { success: true, data: data.user, isAdmin: true };
            }
        } else {
            const apiKey = localStorage.getItem('apiKey');
            if (!apiKey) return { success: false };
            
            const response = await fetch(API_ENDPOINTS.userInfo, {
                headers: getAuthHeaders('user')
            });
            
            if (response.ok) {
                const data = await response.json();
                return { success: true, data: data.data, isAdmin: false };
            }
        }
        return { success: false };
    } catch (error) {
        return { success: false };
    }
}

// ===== HELPER FUNCTIONS =====
function showMessage(elementId, type, text) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    let html = '';
    if (type === 'loading') {
        html = `<div class="loading"><i class="fas fa-spinner fa-spin"></i> ${text}</div>`;
    } else if (type === 'success') {
        html = `<div class="success"><i class="fas fa-check-circle"></i> ${text}</div>`;
    } else if (type === 'error') {
        html = `<div class="error"><i class="fas fa-exclamation-circle"></i> ${text}</div>`;
    } else if (type === 'warning') {
        html = `<div class="warning"><i class="fas fa-exclamation-triangle"></i> ${text}</div>`;
    }
    
    element.innerHTML = html;
}

function clearMessage(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '';
    }
}

// ===== EXPORT =====
window.adminLogin = adminLogin;
window.userRegister = userRegister;
window.userLogin = userLogin;
window.logout = logout;
window.getProfile = getProfile;
window.getTraditionalDances = getTraditionalDances;
window.getBatikPatterns = getBatikPatterns;
window.getTraditionalDanceById = getTraditionalDanceById;
window.getBatikPatternById = getBatikPatternById;
window.getDashboardStats = getDashboardStats;
window.getDashboardUsers = getDashboardUsers;
window.createBatikPattern = createBatikPattern;
window.createTraditionalDance = createTraditionalDance;
window.showMessage = showMessage;
window.clearMessage = clearMessage;