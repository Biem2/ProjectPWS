// ===== FUNGSI HELPER =====
function getColorCode(colorName) {
    // Map warna nama ke kode hex
    const colorMap = {
        'merah': '#ff0000',
        'biru': '#0000ff', 
        'hijau': '#00ff00',
        'kuning': '#ffff00',
        'coklat': '#a52a2a',
        'hitam': '#000000',
        'putih': '#ffffff',
        'ungu': '#800080',
        'orange': '#ffa500',
        'pink': '#ffc0cb'
    };
    
    const lowerColor = colorName.toLowerCase();
    return colorMap[lowerColor] || '#cccccc'; // Default gray
}

// ===== FUNGSI EXTRACT DATA YANG DIPERBAIKI =====
function extractDataFromResponse(response, dataType) {
    console.log(`🔍 Extracting ${dataType} data from:`, response);
    
    // Jika response success false
    if (response.success === false) {
        console.log(`❌ ${dataType}: Response success is false`);
        return [];
    }
    
    // Format 1: response.data.data (pagination format)
    if (response.data && response.data.data && Array.isArray(response.data.data)) {
        console.log(`✅ ${dataType}: Found in response.data.data (pagination format)`);
        console.log(`📊 Total items: ${response.data.data.length}, Total records: ${response.data.total}`);
        return response.data.data;
    }
    
    // Format 2: response.data (array langsung)
    if (response.data && Array.isArray(response.data)) {
        console.log(`✅ ${dataType}: Found in response.data`);
        console.log(`📊 Items: ${response.data.length}`);
        return response.data;
    }
    
    // Format 3: response langsung array
    if (Array.isArray(response)) {
        console.log(`✅ ${dataType}: Response is direct array`);
        console.log(`📊 Items: ${response.length}`);
        return response;
    }
    
    // Format 4: response.items atau lainnya
    const possibleKeys = ['items', 'records', 'batiks', 'dances', 'traditional_dances', 'batik_patterns'];
    for (const key of possibleKeys) {
        if (response[key] && Array.isArray(response[key])) {
            console.log(`✅ ${dataType}: Found in response.${key}`);
            console.log(`📊 Items: ${response[key].length}`);
            return response[key];
        }
    }
    
    // Format 5: response.data adalah object dengan property array
    if (response.data && typeof response.data === 'object') {
        for (const key in response.data) {
            if (Array.isArray(response.data[key])) {
                console.log(`✅ ${dataType}: Found in response.data.${key}`);
                console.log(`📊 Items: ${response.data[key].length}`);
                return response.data[key];
            }
        }
    }
    
    console.log(`❌ ${dataType}: No array data found`);
    console.log('Response structure:', JSON.stringify(response, null, 2));
    
    return [];
}

// ===== LOAD BATIK DATA =====
async function loadBatikData() {
    console.log('🚀 START loadBatikData()');
    
    const messageDiv = document.getElementById('batikMessage');
    if (messageDiv) {
        messageDiv.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Memuat data batik...</div>';
    }
    
    try {
        // Get data dengan pagination
        const result = await getBatikPatterns(1, 100);
        console.log('📋 Batik API result:', result);
        
        // Extract data
        const dataArray = extractDataFromResponse(result, 'batik');
        console.log('📊 Extracted batik data:', dataArray);
        console.log('🔢 Number of items:', dataArray.length);
        
        const tbody = document.getElementById('batikTableBody');
        if (!tbody) {
            console.error('❌ ERROR: batikTableBody not found');
            if (messageDiv) messageDiv.innerHTML = '<div class="error">Element table tidak ditemukan</div>';
            return;
        }
        
        // Clear table
        tbody.innerHTML = '';
        
        if (dataArray.length > 0) {
            console.log('🎨 Rendering', dataArray.length, 'batik items');
            
            // Render data dengan field names dari database
            dataArray.forEach((item, index) => {
                console.log(`📝 Batik item ${index}:`, item);
                
                // Field names dari controller batik:
                // code, name, origin, province, description, meaning, pattern_type, philosophy, image_url
                const id = item.id || index + 1;
                const code = item.code || '';
                const nama = item.name || item.nama || 'N/A';
                const asal = item.origin || item.asal || item.asal_daerah || 'N/A';
                const provinsi = item.province || '';
                const deskripsi = item.description || item.deskripsi || item.meaning || item.makna || '';
                const jenis = item.pattern_type || item.type || item.jenis || '';
                const filosofi = item.philosophy || item.filosofi || '';
                const gambar = item.image_url || '';
                
                // Simple row tanpa warna complex
                const row = `
                    <tr>
                        <td>${index + 1}</td>
                        <td>
                            <strong>${nama}</strong>
                            ${code ? `<br><small><code>${code}</code></small>` : ''}
                            ${jenis ? `<br><span style="background: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem;">${jenis}</span>` : ''}
                        </td>
                        <td>
                            <div>
                                <strong>${asal}</strong>
                                ${provinsi ? `<br><small>${provinsi}</small>` : ''}
                            </div>
                        </td>
                        <td>
                            ${deskripsi.substring(0, 80)}${deskripsi.length > 80 ? '...' : ''}
                            ${filosofi ? `<br><small><i>"${filosofi.substring(0, 60)}..."</i></small>` : ''}
                        </td>
                        <td>
                            <div style="display: flex; align-items: center; gap: 8px;">
                                ${gambar ? `
                                <img src="${gambar}" alt="${nama}" 
                                     style="width: 40px; height: 40px; object-fit: cover; border-radius: 4px;"
                                     onerror="this.style.display='none'">
                                ` : ''}
                            </div>
                        </td>
                        <td>
                            <div style="display: flex; gap: 5px;">
                                <button class="btn btn-sm btn-primary" onclick="viewBatikDetail(${id})" title="Lihat detail">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="btn btn-sm btn-outline" onclick="console.log('Batik item:', ${JSON.stringify(item).replace(/"/g, '\\"')})" title="Debug">
                                    <i class="fas fa-code"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
                
                tbody.innerHTML += row;
            });
            
            // Update total data count di dashboard
            const totalDataEl = document.getElementById('totalData');
            if (totalDataEl) {
                totalDataEl.textContent = dataArray.length;
            }
            
            // Update pagination info jika ada
            if (result.data && result.data.total) {
                console.log(`📊 Total records in database: ${result.data.total}`);
            }
            
            // Initialize DataTable
            setTimeout(() => {
                try {
                    if ($.fn.DataTable.isDataTable('#batikTable')) {
                        $('#batikTable').DataTable().destroy();
                    }
                    
                    $('#batikTable').DataTable({
                        pageLength: 10,
                        language: {
                            search: "Cari batik...",
                            lengthMenu: "Tampilkan _MENU_ data",
                            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data batik"
                        }
                    });
                    
                    console.log('✅ DataTable initialized for batik');
                    
                    if (messageDiv) {
                        messageDiv.innerHTML = `<div class="success">
                            <i class="fas fa-check-circle"></i> Berhasil memuat ${dataArray.length} data batik
                        </div>`;
                    }
                    
                } catch (dtError) {
                    console.error('❌ DataTable error:', dtError);
                    if (messageDiv) {
                        messageDiv.innerHTML = `<div class="warning">
                            <i class="fas fa-exclamation-triangle"></i> Data berhasil dimuat (${dataArray.length} items)
                        </div>`;
                    }
                }
            }, 100);
            
        } else {
            // No data found
            console.log('⚠️ No batik data found');
            
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px;">
                        <div style="color: var(--gray);">
                            <i class="fas fa-tshirt" style="font-size: 3rem; margin-bottom: 20px;"></i>
                            <h3>Tidak Ada Data Batik</h3>
                            <p>Database batik_patterns kosong atau data tidak ditemukan.</p>
                        </div>
                    </td>
                </tr>
            `;
            
            if (messageDiv) {
                messageDiv.innerHTML = '<div class="warning"><i class="fas fa-exclamation-triangle"></i> Tidak ada data batik ditemukan</div>';
            }
        }
        
    } catch (error) {
        console.error('❌ Error in loadBatikData:', error);
        
        if (messageDiv) {
            messageDiv.innerHTML = `<div class="error">
                <i class="fas fa-exclamation-circle"></i> Gagal memuat data batik: ${error.message}
            </div>`;
        }
    }
}

// ===== LOAD DANCE DATA =====
async function loadDanceData() {
    console.log('🚀 START loadDanceData()');
    
    const messageDiv = document.getElementById('danceMessage');
    if (messageDiv) {
        messageDiv.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Memuat data tarian...</div>';
    }
    
    try {
        // Get data dengan pagination
        const result = await getTraditionalDances(1, 100);
        console.log('📋 Dance API result:', result);
        
        // Extract data
        const dataArray = extractDataFromResponse(result, 'dance');
        console.log('📊 Extracted dance data:', dataArray);
        console.log('🔢 Number of items:', dataArray.length);
        
        const tbody = document.getElementById('danceTableBody');
        if (!tbody) {
            console.error('❌ ERROR: danceTableBody not found');
            if (messageDiv) messageDiv.innerHTML = '<div class="error">Element table tidak ditemukan</div>';
            return;
        }
        
        // Clear table
        tbody.innerHTML = '';
        
        if (dataArray.length > 0) {
            console.log('🎨 Rendering', dataArray.length, 'dance items');
            
            // Render data dengan field names dari database
            dataArray.forEach((item, index) => {
                console.log(`📝 Dance item ${index}:`, item);
                
                // Field names dari controller dance:
                // code, name, origin, province, description, type, history, image_url, video_url
                const id = item.id || index + 1;
                const code = item.code || '';
                const nama = item.name || item.nama_tarian || 'N/A';
                const asal = item.origin || item.asal_daerah || 'N/A';
                const provinsi = item.province || '';
                const deskripsi = item.description || item.deskripsi || '';
                const jenis = item.type || item.jenis || '';
                const sejarah = item.history || item.sejarah || '';
                const gambar = item.image_url || '';
                const video = item.video_url || '';
                
                const row = `
                    <tr>
                        <td>${index + 1}</td>
                        <td>
                            <strong>${nama}</strong>
                            ${code ? `<br><small><code>${code}</code></small>` : ''}
                            ${jenis ? `<br><span style="background: #f0f9ff; color: #0369a1; padding: 2px 8px; border-radius: 12px; font-size: 0.8rem;">${jenis}</span>` : ''}
                        </td>
                        <td>
                            <div>
                                <strong>${asal}</strong>
                                ${provinsi ? `<br><small>${provinsi}</small>` : ''}
                            </div>
                        </td>
                        <td>${jenis}</td>
                        <td>
                            ${deskripsi.substring(0, 80)}${deskripsi.length > 80 ? '...' : ''}
                            ${sejarah ? `<br><small><i>${sejarah.substring(0, 60)}...</i></small>` : ''}
                        </td>
                        <td>
                            <div style="display: flex; gap: 5px;">
                                <button class="btn btn-sm btn-primary" onclick="viewDanceDetail(${id})" title="Lihat detail">
                                    <i class="fas fa-eye"></i>
                                </button>
                                ${gambar ? `
                                <button class="btn btn-sm btn-outline" onclick="window.open('${gambar}', '_blank')" title="Lihat gambar">
                                    <i class="fas fa-image"></i>
                                </button>
                                ` : ''}
                                ${video ? `
                                <button class="btn btn-sm btn-outline" onclick="window.open('${video}', '_blank')" title="Lihat video">
                                    <i class="fas fa-video"></i>
                                </button>
                                ` : ''}
                            </div>
                        </td>
                    </tr>
                `;
                
                tbody.innerHTML += row;
            });
            
            // Update total data count
            const totalDataEl = document.getElementById('totalData');
            if (totalDataEl) {
                const currentTotal = parseInt(totalDataEl.textContent) || 0;
                totalDataEl.textContent = currentTotal + dataArray.length;
            }
            
            // Initialize DataTable
            setTimeout(() => {
                try {
                    if ($.fn.DataTable.isDataTable('#danceTable')) {
                        $('#danceTable').DataTable().destroy();
                    }
                    
                    $('#danceTable').DataTable({
                        pageLength: 10,
                        language: {
                            search: "Cari tarian...",
                            lengthMenu: "Tampilkan _MENU_ data",
                            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data tarian"
                        }
                    });
                    
                    console.log('✅ DataTable initialized for dance');
                    
                    if (messageDiv) {
                        messageDiv.innerHTML = `<div class="success">
                            <i class="fas fa-check-circle"></i> Berhasil memuat ${dataArray.length} data tarian
                        </div>`;
                    }
                    
                } catch (dtError) {
                    console.error('❌ DataTable error:', dtError);
                    if (messageDiv) {
                        messageDiv.innerHTML = `<div class="warning">
                            <i class="fas fa-exclamation-triangle"></i> Data berhasil dimuat (${dataArray.length} items)
                        </div>`;
                    }
                }
            }, 100);
            
        } else {
            // No data found
            console.log('⚠️ No dance data found');
            
            tbody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; padding: 40px;">
                        <div style="color: var(--gray);">
                            <i class="fas fa-dancing" style="font-size: 3rem; margin-bottom: 20px;"></i>
                            <h3>Tidak Ada Data Tarian</h3>
                            <p>Database traditional_dances kosong atau data tidak ditemukan.</p>
                        </div>
                    </td>
                </tr>
            `;
            
            if (messageDiv) {
                messageDiv.innerHTML = '<div class="warning"><i class="fas fa-exclamation-triangle"></i> Tidak ada data tarian ditemukan</div>';
            }
        }
        
    } catch (error) {
        console.error('❌ Error in loadDanceData:', error);
        
        if (messageDiv) {
            messageDiv.innerHTML = `<div class="error">
                <i class="fas fa-exclamation-circle"></i> Gagal memuat data tarian: ${error.message}
            </div>`;
        }
    }
}

// ===== VIEW DETAIL FUNCTIONS =====
async function viewBatikDetail(id) {
    try {
        console.log(`🔍 Viewing batik detail ID: ${id}`);
        
        const response = await fetch(`${API_ENDPOINTS.batikPatternById(id)}`, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('📋 Batik detail response:', result);
        
        // Extract data
        let batik = null;
        if (result.success && result.data) {
            // Bisa jadi result.data adalah object langsung atau result.data.data
            batik = result.data.data || result.data;
        }
        
        if (!batik) {
            alert('Detail batik tidak ditemukan');
            return;
        }
        
        // Show modal dengan data
        const modalContent = `
            <div style="padding: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 20px;">${batik.name || 'N/A'}</h3>
                
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; margin-bottom: 20px;">
                    <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius);">
                        <h4><i class="fas fa-info-circle"></i> Informasi</h4>
                        <p><strong>Kode:</strong> ${batik.code || 'N/A'}</p>
                        <p><strong>Asal:</strong> ${batik.origin || 'N/A'}</p>
                        <p><strong>Provinsi:</strong> ${batik.province || 'N/A'}</p>
                        <p><strong>Jenis:</strong> ${batik.pattern_type || batik.type || 'N/A'}</p>
                    </div>
                    
                    <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius);">
                        <h4><i class="fas fa-book"></i> Deskripsi & Makna</h4>
                        <p><strong>Deskripsi:</strong><br>${batik.description || 'Tidak ada deskripsi'}</p>
                        <p><strong>Makna:</strong><br>${batik.meaning || batik.makna || 'Tidak ada makna'}</p>
                    </div>
                </div>
                
                ${batik.philosophy ? `
                <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius); margin-bottom: 20px;">
                    <h4><i class="fas fa-brain"></i> Filosofi</h4>
                    <p>${batik.philosophy}</p>
                </div>
                ` : ''}
                
                ${batik.image_url ? `
                <div style="text-align: center; margin-top: 20px;">
                    <img src="${batik.image_url}" alt="${batik.name}" 
                         style="max-width: 100%; max-height: 300px; border-radius: var(--border-radius);">
                </div>
                ` : ''}
                
                <div style="text-align: center; margin-top: 30px;">
                    <button class="btn btn-primary" onclick="closeModal('batikModal')">
                        <i class="fas fa-times"></i> Tutup
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('batikModalContent').innerHTML = modalContent;
        document.getElementById('batikModal').classList.add('active');
        
    } catch (error) {
        console.error('❌ Error viewing batik detail:', error);
        alert('Gagal memuat detail batik: ' + error.message);
    }
}

async function viewDanceDetail(id) {
    try {
        console.log(`🔍 Viewing dance detail ID: ${id}`);
        
        const response = await fetch(`${API_ENDPOINTS.traditionalDanceById(id)}`, {
            headers: getAuthHeaders()
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('📋 Dance detail response:', result);
        
        // Extract data
        let dance = null;
        if (result.success && result.data) {
            dance = result.data.data || result.data;
        }
        
        if (!dance) {
            alert('Detail tarian tidak ditemukan');
            return;
        }
        
        // Show modal dengan data
        const modalContent = `
            <div style="padding: 20px;">
                <h3 style="color: var(--primary); margin-bottom: 20px;">${dance.name || 'N/A'}</h3>
                
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 20px; margin-bottom: 20px;">
                    <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius);">
                        <h4><i class="fas fa-info-circle"></i> Informasi</h4>
                        <p><strong>Kode:</strong> ${dance.code || 'N/A'}</p>
                        <p><strong>Asal:</strong> ${dance.origin || 'N/A'}</p>
                        <p><strong>Provinsi:</strong> ${dance.province || 'N/A'}</p>
                        <p><strong>Jenis:</strong> ${dance.type || 'N/A'}</p>
                    </div>
                    
                    <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius);">
                        <h4><i class="fas fa-book"></i> Deskripsi</h4>
                        <p>${dance.description || 'Tidak ada deskripsi'}</p>
                    </div>
                </div>
                
                ${dance.history ? `
                <div style="background: var(--light); padding: 15px; border-radius: var(--border-radius); margin-bottom: 20px;">
                    <h4><i class="fas fa-history"></i> Sejarah</h4>
                    <p>${dance.history}</p>
                </div>
                ` : ''}
                
                <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                    ${dance.image_url ? `
                    <button class="btn btn-outline" onclick="window.open('${dance.image_url}', '_blank')">
                        <i class="fas fa-image"></i> Lihat Gambar
                    </button>
                    ` : ''}
                    
                    ${dance.video_url ? `
                    <button class="btn btn-outline" onclick="window.open('${dance.video_url}', '_blank')">
                        <i class="fas fa-video"></i> Lihat Video
                    </button>
                    ` : ''}
                </div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <button class="btn btn-primary" onclick="closeModal('danceModal')">
                        <i class="fas fa-times"></i> Tutup
                    </button>
                </div>
            </div>
        `;
        
        document.getElementById('danceModalContent').innerHTML = modalContent;
        document.getElementById('danceModal').classList.add('active');
        
    } catch (error) {
        console.error('❌ Error viewing dance detail:', error);
        alert('Gagal memuat detail tarian: ' + error.message);
    }
}

// ===== UTILITY FUNCTIONS =====
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update active nav
    document.querySelectorAll('.sidebar-nav a').forEach(nav => {
        nav.classList.remove('active');
    });
    document.querySelector(`[onclick="showSection('${sectionId}')"]`).classList.add('active');
    
    // Load data if needed
    if (sectionId === 'batik') {
        loadBatikData();
    } else if (sectionId === 'dances') {
        loadDanceData();
    } else if (sectionId === 'dashboard') {
        loadUserData();
    }
}

async function loadUserData() {
    try {
        const user = getUserData();
        
        // Update sidebar
        document.getElementById('sidebarUserName').textContent = user.name;
        document.getElementById('sidebarUserEmail').textContent = user.email;
        
        // Update profile section
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profileApiKey').textContent = user.apiKey;
        
        console.log('✅ User data loaded:', user.name);
        
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function copyApiKey() {
    const user = getUserData();
    if (user.apiKey) {
        navigator.clipboard.writeText(user.apiKey).then(() => {
            alert('✅ API Key berhasil disalin ke clipboard!');
        });
    } else {
        alert('❌ Tidak ada API Key yang dapat disalin');
    }
}

function refreshData() {
    const activeSection = document.querySelector('.section.active');
    if (activeSection && activeSection.id === 'batik') {
        loadBatikData();
    } else if (activeSection && activeSection.id === 'dances') {
        loadDanceData();
    } else {
        loadUserData();
        loadBatikData();
        loadDanceData();
    }
    
    alert('🔄 Data diperbarui!');
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('📋 DOM Content Loaded');
    
    // Check authentication
    if (!isLoggedIn() || isAdmin()) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load initial data
    loadUserData();
    loadBatikData();
    loadDanceData();
    
    // Setup event listeners
    document.getElementById('searchBatik')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') loadBatikData();
    });
    
    document.getElementById('searchDance')?.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') loadDanceData();
    });
    
    // Close modal when clicking outside
    window.onclick = function(event) {
        if (event.target.className === 'modal') {
            event.target.classList.remove('active');
        }
    };
    
    console.log('✅ User dashboard initialized');
});

// ===== EXPORT FUNCTIONS =====
window.showSection = showSection;
window.logout = logout;
window.copyApiKey = copyApiKey;
window.refreshData = refreshData;
window.viewBatikDetail = viewBatikDetail;
window.viewDanceDetail = viewDanceDetail;
window.closeModal = closeModal;