// Admin Dashboard Functions

// Load admin data
// Admin Dashboard Functions - DISESUAIKAN

// Load admin data
async function loadAdminData() {
    try {
        // Ambil data dari localStorage dulu
        const userData = getUserData();
        
        // Update UI dengan data user
        document.getElementById('adminName').textContent = userData.name;
        document.getElementById('adminEmail').textContent = userData.email;
        
        // Jika perlu data statistik dari API, fetch dari endpoint dashboard
        const response = await fetch(API_ENDPOINTS.dashboard, {
            headers: getAuthHeaders()
        });
        
        if (response.ok) {
            const data = await response.json();
            
            if (data.success && data.stats) {
                const stats = data.stats;
                
                // Update stats
                document.getElementById('totalUsers').textContent = stats.totalUsers || 0;
                document.getElementById('activeUsers').textContent = stats.activeUsers || 0;
                document.getElementById('totalDataAdmin').textContent = stats.totalData || 0;
                document.getElementById('apiCallsToday').textContent = stats.apiCallsToday || 0;
                document.getElementById('totalApiCalls').textContent = stats.totalApiCalls || 0;
            }
        }
        
        // Update last checked time
        document.getElementById('lastChecked').textContent = new Date().toLocaleTimeString('id-ID');
        
        // Check API key expiry
        const expiry = checkApiKeyExpiry();
        if (expiry.expired) {
            document.getElementById('securityStatus').innerHTML = '<span style="color: #ef4444;">Expired</span>';
        } else {
            document.getElementById('securityStatus').innerHTML = '<span style="color: #10b981;">Good</span>';
        }
        
    } catch (error) {
        console.error('Error loading admin data:', error);
        // Fallback ke data localStorage
        const userData = getUserData();
        document.getElementById('adminName').textContent = userData.name;
        document.getElementById('totalUsers').textContent = 'N/A';
        document.getElementById('activeUsers').textContent = 'N/A';
    }
}

// ... (fungsi lainnya tetap sama)
async function loadAdminData() {
    try {
        const response = await fetch(API_ENDPOINTS.dashboard, {
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        
        if (data.success) {
            const stats = data.stats;
            
            // Update UI
            document.getElementById('adminName').textContent = localStorage.getItem('userName');
            document.getElementById('totalUsers').textContent = stats.totalUsers || 0;
            document.getElementById('activeUsers').textContent = stats.activeUsers || 0;
            document.getElementById('totalDataAdmin').textContent = stats.totalData || 0;
            document.getElementById('apiCallsToday').textContent = stats.apiCallsToday || 0;
            document.getElementById('totalApiCalls').textContent = stats.totalApiCalls || 0;
            
            // Update last checked time
            document.getElementById('lastChecked').textContent = new Date().toLocaleTimeString();
        }
    } catch (error) {
        console.error('Error loading admin data:', error);
    }
}

// Load users for management
async function loadUsers() {
    try {
        const response = await fetch(API_ENDPOINTS.users, {
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        const tbody = document.getElementById('usersTableBody');
        tbody.innerHTML = '';
        
        if (data.success && data.users) {
            data.users.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td><strong>${user.name}</strong></td>
                    <td>${user.email}</td>
                    <td><span class="role-badge ${user.role}">${user.role}</span></td>
                    <td><code>${user.apiKey ? user.apiKey.substring(0, 10) + '...' : 'No API Key'}</code></td>
                    <td><span class="status-badge ${user.status || 'active'}">${user.status || 'active'}</span></td>
                    <td>${new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm" onclick="editUser(${user.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteUser(${user.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            
            // Initialize DataTable
            $('#usersTable').DataTable({
                pageLength: 10,
                language: {
                    search: "Search:",
                    lengthMenu: "Show _MENU_ entries",
                    info: "Showing _START_ to _END_ of _TOTAL_ entries"
                }
            });
        }
    } catch (error) {
        console.error('Error loading users:', error);
    }
}

// Load batiks for admin
async function loadBatiksAdmin() {
    try {
        const response = await fetch(API_ENDPOINTS.batiks, {
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        const tbody = document.getElementById('batikTableBodyAdmin');
        tbody.innerHTML = '';
        
        if (data.success && data.data) {
            data.data.forEach(batik => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${batik.id}</td>
                    <td><strong>${batik.nama}</strong></td>
                    <td>${batik.asal_daerah}</td>
                    <td>${batik.makna.substring(0, 50)}...</td>
                    <td>${batik.warna_dominan}</td>
                    <td>${new Date(batik.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm" onclick="editBatik(${batik.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteBatik(${batik.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            
            $('#batikTableAdmin').DataTable({
                pageLength: 10
            });
        }
    } catch (error) {
        console.error('Error loading batiks:', error);
    }
}

// Load dances for admin
async function loadDancesAdmin() {
    try {
        const response = await fetch(API_ENDPOINTS.dances, {
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        const tbody = document.getElementById('danceTableBodyAdmin');
        tbody.innerHTML = '';
        
        if (data.success && data.data) {
            data.data.forEach(dance => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${dance.id}</td>
                    <td><strong>${dance.nama_tarian}</strong></td>
                    <td>${dance.asal_daerah}</td>
                    <td>${dance.jenis}</td>
                    <td>${dance.deskripsi.substring(0, 50)}...</td>
                    <td>${new Date(dance.created_at).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm" onclick="editDance(${dance.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteDance(${dance.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                tbody.appendChild(row);
            });
            
            $('#danceTableAdmin').DataTable({
                pageLength: 10
            });
        }
    } catch (error) {
        console.error('Error loading dances:', error);
    }
}

// Add new user
document.getElementById('addUserForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    const password = document.getElementById('newUserPassword').value;
    const role = document.getElementById('newUserRole').value;
    
    try {
        const response = await fetch(API_ENDPOINTS.users, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ name, email, password, role })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('User added successfully!');
            closeModal('addUserModal');
            loadUsers();
            loadAdminData();
        } else {
            alert('Error adding user: ' + data.message);
        }
    } catch (error) {
        console.error('Error adding user:', error);
    }
});

// Add new batik
function openAddBatikModal() {
    const html = `
        <div id="addBatikModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('addBatikModal')">&times;</span>
                <h2>Add New Batik</h2>
                <form id="addBatikForm">
                    <div class="form-group">
                        <label>Nama Batik</label>
                        <input type="text" id="batikNama" required>
                    </div>
                    <div class="form-group">
                        <label>Asal Daerah</label>
                        <input type="text" id="batikAsal" required>
                    </div>
                    <div class="form-group">
                        <label>Makna</label>
                        <textarea id="batikMakna" rows="3" required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Warna Dominan</label>
                        <input type="text" id="batikWarna" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Batik</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', html);
    document.getElementById('addBatikModal').style.display = 'block';
    
    document.getElementById('addBatikForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const batikData = {
            nama: document.getElementById('batikNama').value,
            asal_daerah: document.getElementById('batikAsal').value,
            makna: document.getElementById('batikMakna').value,
            warna_dominan: document.getElementById('batikWarna').value
        };
        
        try {
            const response = await fetch(API_ENDPOINTS.batiks, {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify(batikData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('Batik added successfully!');
                closeModal('addBatikModal');
                loadBatiksAdmin();
                loadAdminData();
            } else {
                alert('Error adding batik: ' + data.message);
            }
        } catch (error) {
            console.error('Error adding batik:', error);
        }
    });
}

// Add new dance
function openAddDanceModal() {
    const html = `
        <div id="addDanceModal" class="modal">
            <div class="modal-content">
                <span class="close" onclick="closeModal('addDanceModal')">&times;</span>
                <h2>Add New Dance</h2>
                <form id="addDanceForm">
                    <div class="form-group">
                        <label>Nama Tarian</label>
                        <input type="text" id="danceNama" required>
                    </div>
                    <div class="form-group">
                        <label>Asal Daerah</label>
                        <input type="text" id="danceAsal" required>
                    </div>
                    <div class="form-group">
                        <label>Jenis Tarian</label>
                        <input type="text" id="danceJenis" required>
                    </div>
                    <div class="form-group">
                        <label>Deskripsi</label>
                        <textarea id="danceDeskripsi" rows="3" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Add Dance</button>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', html);
    document.getElementById('addDanceModal').style.display = 'block';
    
    document.getElementById('addDanceForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const danceData = {
            nama_tarian: document.getElementById('danceNama').value,
            asal_daerah: document.getElementById('danceAsal').value,
            jenis: document.getElementById('danceJenis').value,
            deskripsi: document.getElementById('danceDeskripsi').value
        };
        
        try {
            const response = await fetch(API_ENDPOINTS.dances, {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify(danceData)
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('Dance added successfully!');
                closeModal('addDanceModal');
                loadDancesAdmin();
                loadAdminData();
            } else {
                alert('Error adding dance: ' + data.message);
            }
        } catch (error) {
            console.error('Error adding dance:', error);
        }
    });
}

// Edit user
function editUser(userId) {
    alert(`Edit user ${userId} - This would open an edit modal in a real implementation.`);
}

// Delete user
function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        fetch(`${API_ENDPOINTS.users}/${userId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('User deleted successfully!');
                loadUsers();
            } else {
                alert('Error deleting user: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error deleting user:', error);
        });
    }
}

// Delete batik
function deleteBatik(batikId) {
    if (confirm('Are you sure you want to delete this batik?')) {
        fetch(`${API_ENDPOINTS.batiks}/${batikId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Batik deleted successfully!');
                loadBatiksAdmin();
            } else {
                alert('Error deleting batik: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error deleting batik:', error);
        });
    }
}

// Delete dance
function deleteDance(danceId) {
    if (confirm('Are you sure you want to delete this dance?')) {
        fetch(`${API_ENDPOINTS.dances}/${danceId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Dance deleted successfully!');
                loadDancesAdmin();
            } else {
                alert('Error deleting dance: ' + data.message);
            }
        })
        .catch(error => {
            console.error('Error deleting dance:', error);
        });
    }
}

// Initialize admin charts
function initAdminCharts() {
    // User Growth Chart
    const userCtx = document.getElementById('userGrowthChart').getContext('2d');
    new Chart(userCtx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Users',
                data: [12, 19, 3, 5, 2, 3],
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true
        }
    });
    
    // API Usage Chart
    const apiCtx = document.getElementById('apiUsageChart').getContext('2d');
    new Chart(apiCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'API Calls',
                data: [1200, 1900, 3000, 2500, 2200, 1800, 1500],
                backgroundColor: 'rgba(16, 185, 129, 0.5)',
                borderColor: 'rgb(16, 185, 129)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true
        }
    });
    
    // Data Distribution Chart
    const dataCtx = document.getElementById('dataDistributionChart').getContext('2d');
    new Chart(dataCtx, {
        type: 'pie',
        data: {
            labels: ['Batik', 'Tarian', 'Lainnya'],
            datasets: [{
                data: [300, 150, 50],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(245, 158, 11, 0.8)'
                ]
            }]
        },
        options: {
            responsive: true
        }
    });
}

// Save API settings
async function saveApiSettings() {
    const rateLimit = document.getElementById('rateLimit').value;
    const apiKeyExpiry = document.getElementById('apiKeyExpiry').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/admin/settings/api`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ rateLimit, apiKeyExpiry })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('API settings saved successfully!');
        } else {
            alert('Error saving settings: ' + data.message);
        }
    } catch (error) {
        console.error('Error saving API settings:', error);
    }
}

// Save security settings
async function saveSecuritySettings() {
    const adminCode = document.getElementById('adminCode').value;
    const twoFactorAuth = document.getElementById('twoFactorAuth').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/admin/settings/security`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ adminCode, twoFactorAuth })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Security settings saved successfully!');
        } else {
            alert('Error saving settings: ' + data.message);
        }
    } catch (error) {
        console.error('Error saving security settings:', error);
    }
}

// Backup database
async function backupDatabase() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/database/backup`, {
            headers: getAuthHeaders()
        });
        
        if (response.ok) {
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `backup-${new Date().toISOString().split('T')[0]}.sql`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            
            alert('Database backup downloaded successfully!');
        } else {
            alert('Error creating backup');
        }
    } catch (error) {
        console.error('Error backing up database:', error);
    }
}

// Optimize database
async function optimizeDatabase() {
    if (confirm('Optimize database? This may take a few moments.')) {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/database/optimize`, {
                method: 'POST',
                headers: getAuthHeaders()
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('Database optimized successfully!');
            } else {
                alert('Error optimizing database: ' + data.message);
            }
        } catch (error) {
            console.error('Error optimizing database:', error);
        }
    }
}

// Reset test data
async function resetDatabase() {
    if (confirm('WARNING: This will reset all test data. Are you sure?')) {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/database/reset`, {
                method: 'POST',
                headers: getAuthHeaders()
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('Test data reset successfully!');
                location.reload();
            } else {
                alert('Error resetting data: ' + data.message);
            }
        } catch (error) {
            console.error('Error resetting database:', error);
        }
    }
}

// Clear all logs
async function clearAllLogs() {
    if (confirm('Clear all system logs? This cannot be undone.')) {
        try {
            const response = await fetch(`${API_BASE_URL}/admin/logs/clear`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert('All logs cleared successfully!');
            } else {
                alert('Error clearing logs: ' + data.message);
            }
        } catch (error) {
            console.error('Error clearing logs:', error);
        }
    }
}

// Export functions
window.loadAdminData = loadAdminData;
window.loadUsers = loadUsers;
window.loadBatiksAdmin = loadBatiksAdmin;
window.loadDancesAdmin = loadDancesAdmin;
window.openAddBatikModal = openAddBatikModal;
window.openAddDanceModal = openAddDanceModal;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.deleteBatik = deleteBatik;
window.deleteDance = deleteDance;
window.saveApiSettings = saveApiSettings;
window.saveSecuritySettings = saveSecuritySettings;
window.backupDatabase = backupDatabase;
window.optimizeDatabase = optimizeDatabase;
window.resetDatabase = resetDatabase;
window.clearAllLogs = clearAllLogs;