/**
 * DigitAll Admin CRM - JavaScript
 * ================================
 * Main application logic for the admin dashboard.
 * Handles authentication, API communication, UI updates, and CRUD operations.
 * 
 * @author DigitAll - Let's Startup Together
 * @version 2.0.0
 */

// ===================================================================
// Configuration
// ===================================================================

const API_BASE = window.location.hostname === 'localhost' 
    ? 'http://localhost:8080/api' 
    : '/api';

const AUTH_TOKEN_KEY = 'digitall_auth_token';
const REFRESH_TOKEN_KEY = 'digitall_refresh_token';
const USER_DATA_KEY = 'digitall_user';

let authToken = null;
let refreshToken = null;
let currentUser = null;
let clients = [];
let requests = [];
let services = [];
let currentLang = 'es';

// ===================================================================
// Authentication Functions
// ===================================================================

/**
 * Get stored tokens from localStorage
 */
function loadStoredAuth() {
    authToken = localStorage.getItem(AUTH_TOKEN_KEY);
    refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY);
    const userData = localStorage.getItem(USER_DATA_KEY);
    if (userData) {
        try {
            currentUser = JSON.parse(userData);
        } catch (e) {
            localStorage.removeItem(USER_DATA_KEY);
        }
    }
}

/**
 * Store auth data in localStorage
 */
function storeAuth(authData) {
    authToken = authData.accessToken;
    refreshToken = authData.refreshToken;
    currentUser = authData.user;
    
    localStorage.setItem(AUTH_TOKEN_KEY, authData.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, authData.refreshToken);
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(authData.user));
}

/**
 * Clear auth data (logout)
 */
function clearAuth() {
    authToken = null;
    refreshToken = null;
    currentUser = null;
    
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_DATA_KEY);
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    return authToken !== null;
}

/**
 * Switch between login and register tabs
 */
function switchAuthTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    tabs.forEach(t => t.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    if (tab === 'login') {
        loginForm.style.display = 'block';
        loginForm.classList.add('active');
        registerForm.style.display = 'none';
        registerForm.classList.remove('active');
    } else {
        loginForm.style.display = 'none';
        loginForm.classList.remove('active');
        registerForm.style.display = 'block';
        registerForm.classList.add('active');
    }
}

/**
 * Login user
 */
async function login(username, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Login failed');
        }
        
        storeAuth(data.data);
        showApp();
        showToast('Welcome back, ' + (currentUser.firstName || currentUser.username) + '!', 'success');
        return data;
    } catch (error) {
        throw error;
    }
}

/**
 * Register new user
 */
async function register(firstName, lastName, username, email, password) {
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ firstName, lastName, username, email, password })
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Registration failed');
        }
        
        storeAuth(data.data);
        showApp();
        showToast('Account created successfully!', 'success');
        return data;
    } catch (error) {
        throw error;
    }
}

/**
 * Refresh access token
 */
async function refreshAccessToken() {
    if (!refreshToken) {
        return false;
    }
    
    try {
        const response = await fetch(`${API_BASE}/auth/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ refreshToken })
        });
        
        if (!response.ok) {
            clearAuth();
            showLogin();
            return false;
        }
        
        const data = await response.json();
        storeAuth(data.data);
        return true;
    } catch (error) {
        clearAuth();
        showLogin();
        return false;
    }
}

/**
 * Logout user
 */
async function logout() {
    if (refreshToken) {
        try {
            await fetch(`${API_BASE}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify({ refreshToken })
            });
        } catch (e) {
            // Ignore logout errors
        }
    }
    
    clearAuth();
    showLogin();
    showToast('You have been logged out', 'success');
}

// ===================================================================
// API Functions
// ===================================================================

/**
 * Generic API request wrapper with auth
 */
async function apiRequest(endpoint, options = {}) {
    // If no auth token, try to refresh
    if (!authToken && refreshToken) {
        await refreshAccessToken();
    }
    
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };
    
    // Add auth header if available
    if (authToken) {
        headers['Authorization'] = `Bearer ${authToken}`;
    }
    
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });
        
        // Handle 401 (Unauthorized) - try to refresh token
        if (response.status === 401 && refreshToken) {
            const refreshed = await refreshAccessToken();
            if (refreshed) {
                // Retry request with new token
                headers['Authorization'] = `Bearer ${authToken}`;
                const retryResponse = await fetch(`${API_BASE}${endpoint}`, {
                    ...options,
                    headers
                });
                
                if (!retryResponse.ok) {
                    const errorData = await retryResponse.json().catch(() => ({}));
                    throw new Error(errorData.message || 'Request failed');
                }
                
                return await retryResponse.json();
            }
        }
        
        // Handle 401 after refresh failed
        if (response.status === 401) {
            clearAuth();
            showLogin();
            throw new Error('Session expired. Please login again.');
        }
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || 'Request failed');
        }
        
        return await response.json();
    } catch (error) {
        if (error.message === 'Failed to fetch') {
            throw new Error('Network error. Please check your connection.');
        }
        throw error;
    }
}

/**
 * Check API connection (public endpoint)
 */
async function checkApiConnection() {
    const statusEl = document.getElementById('apiStatus');
    const dot = statusEl.querySelector('.status-dot');
    
    try {
        const response = await fetch(`${API_BASE}/health`);
        if (response.ok) {
            dot.className = 'status-dot connected';
            statusEl.querySelector('span:last-child').textContent = 'Connected';
            return true;
        }
    } catch (e) {
        // Ignore
    }
    
    dot.className = 'status-dot error';
    statusEl.querySelector('span:last-child').textContent = 'Disconnected';
    return false;
}

// ===================================================================
// UI Functions
// ===================================================================

/**
 * Show login screen
 */
function showLogin() {
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('appScreen').style.display = 'none';
    switchAuthTab('login');
}

/**
 * Show main app
 */
function showApp() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appScreen').style.display = 'flex';
    
    // Update user info in header
    if (currentUser) {
        const userNameEl = document.getElementById('userName');
        const userRoleEl = document.getElementById('userRole');
        if (userNameEl) userNameEl.textContent = `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || currentUser.username;
        if (userRoleEl) {
            const isAdmin = currentUser.roles && currentUser.roles.includes('ROLE_ADMIN');
            userRoleEl.textContent = isAdmin ? 'Administrator' : 'User';
        }
    }
}

/**
 * Format date to local string
 */
function formatDate(dateString) {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

/**
 * Format currency
 */
function formatCurrency(amount) {
    if (!amount) return '-';
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 0
    }).format(amount);
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' 
        ? '<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/>' 
        : type === 'error' 
        ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>' 
        : '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>';
    
    toast.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20">
            ${icon}
        </svg>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/**
 * Update current time display
 */
function updateTime() {
    const el = document.getElementById('currentTime');
    if (el) {
        const now = new Date();
        el.textContent = now.toLocaleString('es-ES', {
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}

// ===================================================================
// Dashboard Functions
// ===================================================================

async function loadDashboard() {
    try {
        const data = await apiRequest('/stats');
        const stats = data.data;
        
        document.getElementById('totalClients').textContent = stats.clients.total || 0;
        document.getElementById('totalRequests').textContent = stats.requests.total || 0;
        document.getElementById('totalServices').textContent = stats.services.active || 0;
        document.getElementById('avgPrice').textContent = formatCurrency(stats.services.averagePrice);
        
        // Status chart
        const statusChart = document.getElementById('statusChart');
        const statusData = stats.requests.byStatus || [];
        const maxCount = Math.max(...statusData.map(s => s.count || 0), 1);
        
        statusChart.innerHTML = statusData.filter(s => s.count > 0).map(s => `
            <div class="chart-bar">
                <span class="chart-bar-label">${s.status.replace('_', ' ')}</span>
                <div class="chart-bar-track">
                    <div class="chart-bar-fill ${s.status}" style="width: ${(s.count / maxCount) * 100}%">
                        ${s.count}
                    </div>
                </div>
            </div>
        `).join('') || '<p class="empty-state">No data available</p>';
        
        // Priority chart
        const priorityChart = document.getElementById('priorityChart');
        const priorityData = stats.requests.byPriority || [];
        const maxPriority = Math.max(...priorityData.map(p => p.count || 0), 1);
        
        priorityChart.innerHTML = priorityData.filter(p => p.count > 0).map(p => `
            <div class="chart-bar">
                <span class="chart-bar-label">${p.priority}</span>
                <div class="chart-bar-track">
                    <div class="chart-bar-fill ${p.priority}" style="width: ${(p.count / maxPriority) * 100}%">
                        ${p.count}
                    </div>
                </div>
            </div>
        `).join('') || '<p class="empty-state">No data available</p>';
        
        // Recent activity
        const activityList = document.getElementById('recentActivity');
        const recentRequests = stats.recentRequests || [];
        
        if (recentRequests.length === 0) {
            activityList.innerHTML = '<p class="empty-state">No requests yet</p>';
        } else {
            activityList.innerHTML = recentRequests.map(r => `
                <div class="activity-item" onclick="openRequestModal(${r.id})">
                    <div class="activity-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                            <path d="M14 2v6h6"/>
                        </svg>
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">${r.subject || 'Request'}</div>
                        <div class="activity-meta">
                            <span>${r.clientName || r.client_name || 'Unknown'}</span>
                            <span>•</span>
                            <span>${r.serviceName || r.service_name || 'General'}</span>
                        </div>
                    </div>
                    <span class="activity-status ${r.status}">${(r.status || 'pending').replace('_', ' ')}</span>
                </div>
            `).join('');
        }
        
    } catch (error) {
        showToast('Failed to load dashboard: ' + error.message, 'error');
    }
}

// ===================================================================
// Clients Functions
// ===================================================================

async function loadClients() {
    try {
        const data = await apiRequest('/clients');
        clients = data.data || [];
        renderClientsTable();
    } catch (error) {
        showToast('Failed to load clients: ' + error.message, 'error');
    }
}

function renderClientsTable() {
    const tbody = document.getElementById('clientsTableBody');
    const searchTerm = (document.getElementById('clientSearch')?.value || '').toLowerCase();
    const statusFilter = document.getElementById('clientStatusFilter')?.value || '';
    
    let filtered = clients.filter(c => {
        const matchesSearch = !searchTerm || 
            (c.name && c.name.toLowerCase().includes(searchTerm)) ||
            (c.email && c.email.toLowerCase().includes(searchTerm)) ||
            (c.company && c.company.toLowerCase().includes(searchTerm));
        const matchesStatus = !statusFilter || c.status === statusFilter;
        return matchesSearch && matchesStatus;
    });
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No clients found</td></tr>';
        return;
    }
    
    tbody.innerHTML = filtered.map(c => `
        <tr>
            <td><strong>${c.name || '-'}</strong></td>
            <td>${c.email || '-'}</td>
            <td>${c.company || '-'}</td>
            <td><span class="status-badge ${c.status || 'potential'}">${c.status || 'potential'}</span></td>
            <td>${c.source || 'website'}</td>
            <td>${formatDate(c.createdAt)}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="editClient(${c.id})" title="Edit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="action-btn delete" onclick="deleteClient(${c.id})" title="Delete">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"/>
                            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function openClientModal(clientId = null) {
    const modal = document.getElementById('clientModal');
    const form = document.getElementById('clientForm');
    const title = document.getElementById('clientModalTitle');
    
    form.reset();
    document.getElementById('clientId').value = '';
    
    if (clientId) {
        const client = clients.find(c => c.id === clientId);
        if (client) {
            title.textContent = 'Edit Client';
            document.getElementById('clientId').value = client.id;
            document.getElementById('clientName').value = client.name || '';
            document.getElementById('clientEmail').value = client.email || '';
            document.getElementById('clientPhone').value = client.phone || '';
            document.getElementById('clientCompany').value = client.company || '';
            document.getElementById('clientIndustry').value = client.industry || '';
            document.getElementById('clientSource').value = client.source || 'website';
            document.getElementById('clientStatus').value = client.status || 'potential';
            document.getElementById('clientNotes').value = client.notes || '';
        }
    } else {
        title.textContent = 'Add Client';
    }
    
    modal.classList.add('active');
}

function editClient(id) {
    openClientModal(id);
}

async function saveClient(event) {
    event.preventDefault();
    
    const id = document.getElementById('clientId').value;
    const clientData = {
        name: document.getElementById('clientName').value,
        email: document.getElementById('clientEmail').value,
        phone: document.getElementById('clientPhone').value,
        company: document.getElementById('clientCompany').value,
        industry: document.getElementById('clientIndustry').value,
        source: document.getElementById('clientSource').value,
        status: document.getElementById('clientStatus').value,
        notes: document.getElementById('clientNotes').value
    };
    
    try {
        if (id) {
            await apiRequest(`/clients/${id}`, {
                method: 'PUT',
                body: JSON.stringify(clientData)
            });
            showToast('Client updated successfully');
        } else {
            await apiRequest('/clients', {
                method: 'POST',
                body: JSON.stringify(clientData)
            });
            showToast('Client created successfully');
        }
        
        closeClientModal();
        loadClients();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function deleteClient(id) {
    if (!confirm('Are you sure you want to delete this client?')) return;
    
    try {
        await apiRequest(`/clients/${id}`, { method: 'DELETE' });
        showToast('Client deleted successfully');
        loadClients();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

function closeClientModal() {
    document.getElementById('clientModal').classList.remove('active');
}

// ===================================================================
// Requests Functions
// ===================================================================

async function loadRequests() {
    try {
        const data = await apiRequest('/requests');
        requests = data.data || [];
        renderRequestsTable();
    } catch (error) {
        showToast('Failed to load requests: ' + error.message, 'error');
    }
}

function renderRequestsTable() {
    const tbody = document.getElementById('requestsTableBody');
    const searchTerm = (document.getElementById('requestSearch')?.value || '').toLowerCase();
    const statusFilter = document.getElementById('requestStatusFilter')?.value || '';
    const priorityFilter = document.getElementById('requestPriorityFilter')?.value || '';
    
    let filtered = requests.filter(r => {
        const matchesSearch = !searchTerm || 
            (r.subject && r.subject.toLowerCase().includes(searchTerm)) ||
            (r.clientName && r.clientName.toLowerCase().includes(searchTerm)) ||
            (r.client_name && r.client_name.toLowerCase().includes(searchTerm)) ||
            (r.clientCompany && r.clientCompany.toLowerCase().includes(searchTerm));
        const matchesStatus = !statusFilter || r.status === statusFilter;
        const matchesPriority = !priorityFilter || r.priority === priorityFilter;
        return matchesSearch && matchesStatus && matchesPriority;
    });
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="empty-state">No requests found</td></tr>';
        return;
    }
    
    tbody.innerHTML = filtered.map(r => `
        <tr>
            <td>#${r.id}</td>
            <td><strong>${r.subject || '-'}</strong></td>
            <td>${r.clientName || r.client_name || '-'}</td>
            <td>${r.serviceName || r.service_name || '-'}</td>
            <td><span class="priority-badge ${r.priority || 'normal'}">${r.priority || 'normal'}</span></td>
            <td><span class="status-badge ${r.status || 'pending'}">${(r.status || 'pending').replace('_', ' ')}</span></td>
            <td>${r.budget ? formatCurrency(r.budget) : '-'}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="openRequestModal(${r.id})" title="Edit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="action-btn delete" onclick="deleteRequest(${r.id})" title="Delete">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3,6 5,6 21,6"/>
                            <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

async function openRequestModal(requestId = null) {
    const modal = document.getElementById('requestModal');
    const form = document.getElementById('requestForm');
    const title = document.getElementById('requestModalTitle');
    
    form.reset();
    document.getElementById('requestId').value = '';
    
    // Populate client dropdown
    const clientSelect = document.getElementById('requestClient');
    clientSelect.innerHTML = '<option value="">-- Select Client --</option>' +
        clients.map(c => `<option value="${c.id}">${c.name}${c.company ? ' (' + c.company + ')' : ''}</option>`).join('');
    
    // Populate service dropdown
    const serviceSelect = document.getElementById('requestService');
    serviceSelect.innerHTML = '<option value="">-- Select Service --</option>' +
        services.map(s => `<option value="${s.id}">${s.name || s.name_en || 'Service ' + s.id}</option>`).join('');
    
    if (requestId) {
        const request = requests.find(r => r.id === requestId);
        if (request) {
            title.textContent = 'Edit Request';
            document.getElementById('requestId').value = request.id;
            document.getElementById('requestClient').value = request.clientId || request.client_id || '';
            document.getElementById('requestService').value = request.serviceId || request.service_id || '';
            document.getElementById('requestStatus').value = request.status || 'pending';
            document.getElementById('requestPriority').value = request.priority || 'normal';
            document.getElementById('requestSubject').value = request.subject || '';
            document.getElementById('requestMessage').value = request.message || '';
            document.getElementById('requestBudget').value = request.budget || '';
            document.getElementById('requestTimeline').value = request.timeline || '';
            document.getElementById('requestNotes').value = request.notes || '';
        }
    } else {
        title.textContent = 'New Request';
    }
    
    modal.classList.add('active');
}

async function saveRequest(event) {
    event.preventDefault();
    
    const id = document.getElementById('requestId').value;
    const clientId = document.getElementById('requestClient').value;
    const serviceId = document.getElementById('requestService').value;
    const budget = document.getElementById('requestBudget').value;
    
    const requestData = {
        clientId: clientId || null,
        serviceId: serviceId || null,
        status: document.getElementById('requestStatus').value,
        priority: document.getElementById('requestPriority').value,
        subject: document.getElementById('requestSubject').value,
        message: document.getElementById('requestMessage').value,
        budget: budget || null,
        timeline: document.getElementById('requestTimeline').value,
        notes: document.getElementById('requestNotes').value
    };
    
    try {
        if (id) {
            await apiRequest(`/requests/${id}`, {
                method: 'PUT',
                body: JSON.stringify(requestData)
            });
            showToast('Request updated successfully');
        } else {
            await apiRequest('/requests', {
                method: 'POST',
                body: JSON.stringify(requestData)
            });
            showToast('Request created successfully');
        }
        
        closeRequestModal();
        loadRequests();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

async function deleteRequest(id) {
    if (!confirm('Are you sure you want to delete this request?')) return;
    
    try {
        await apiRequest(`/requests/${id}`, { method: 'DELETE' });
        showToast('Request deleted successfully');
        loadRequests();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

function closeRequestModal() {
    document.getElementById('requestModal').classList.remove('active');
}

// ===================================================================
// Services Functions
// ===================================================================

async function loadServices() {
    try {
        const data = await apiRequest('/services');
        services = data.data || [];
        renderServicesGrid();
    } catch (error) {
        showToast('Failed to load services: ' + error.message, 'error');
    }
}

function renderServicesGrid() {
    const grid = document.getElementById('servicesGrid');
    
    if (services.length === 0) {
        grid.innerHTML = '<p class="empty-state">No services found</p>';
        return;
    }
    
    grid.innerHTML = services.map(s => {
        const name = currentLang === 'en' ? (s.nameEn || s.name_en || s.name) : s.name;
        const desc = currentLang === 'en' ? (s.descriptionEn || s.description_en || s.description) : s.description;
        
        return `
            <div class="service-card-admin">
                <div class="service-card-header">
                    <div class="service-card-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            ${getServiceIcon(s.icon)}
                        </svg>
                    </div>
                    <div class="service-card-price">
                        <div class="amount">${formatCurrency(s.price)}</div>
                        <div class="type">${s.priceType || s.price_type || 'fixed'}${s.durationDays || s.duration_days ? ' • ' + (s.durationDays || s.duration_days) + ' days' : ''}</div>
                    </div>
                </div>
                <h4>${name || 'Service'}</h4>
                <p>${desc || ''}</p>
                <div class="service-card-meta">
                    <span>ID: ${s.id}</span>
                    <span>Sort: ${s.sortOrder || s.sort_order || 0}</span>
                </div>
            </div>
        `;
    }).join('');
}

function getServiceIcon(icon) {
    const icons = {
        'layers': '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
        'code': '<polyline points="16,18 22,12 16,6"/><polyline points="8,6 2,12 8,18"/>',
        'palette': '<circle cx="13.5" cy="6.5" r="2.5"/><circle cx="6.5" cy="9.5" r="2.5"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.555C21.965 6.012 17.461 2 12 2z"/>',
        'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        'chart': '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'
    };
    return icons[icon] || '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>';
}

// ===================================================================
// Navigation
// ===================================================================

document.querySelectorAll('.nav-item[data-section]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        
        const section = item.dataset.section;
        
        document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        document.getElementById(`${section}Section`).classList.add('active');
        
        const titles = {
            dashboard: ['Dashboard', 'Overview of your business metrics'],
            clients: ['Clients', 'Manage your client database'],
            requests: ['Requests', 'Track service requests and quotes'],
            services: ['Services', 'Digitalization services catalog']
        };
        
        document.getElementById('pageTitle').textContent = titles[section][0];
        document.getElementById('pageSubtitle').textContent = titles[section][1];
        
        if (section === 'dashboard') loadDashboard();
        if (section === 'clients') loadClients();
        if (section === 'requests') loadRequests();
        if (section === 'services') loadServices();
    });
});

document.getElementById('sidebarToggle')?.addEventListener('click', () => {
    document.querySelector('.sidebar')?.classList.toggle('collapsed');
});

// ===================================================================
// Search and Filter Event Listeners
// ===================================================================

document.getElementById('clientSearch')?.addEventListener('input', renderClientsTable);
document.getElementById('clientStatusFilter')?.addEventListener('change', renderClientsTable);
document.getElementById('requestSearch')?.addEventListener('input', renderRequestsTable);
document.getElementById('requestStatusFilter')?.addEventListener('change', renderRequestsTable);
document.getElementById('requestPriorityFilter')?.addEventListener('change', renderRequestsTable);

document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentLang = btn.dataset.lang;
        loadServices();
    });
});

// ===================================================================
// Modal Close Handlers
// ===================================================================

document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    }
});

// ===================================================================
// Login Form Handler
// ===================================================================

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Signing in...';
    submitBtn.disabled = true;
    
    try {
        await login(username, password);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// ===================================================================
// Register Form Handler
// ===================================================================

document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const username = document.getElementById('registerUsername').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Validate passwords match
    if (password !== passwordConfirm) {
        showToast('Passwords do not match', 'error');
        return;
    }
    
    // Validate password length
    if (password.length < 8) {
        showToast('Password must be at least 8 characters', 'error');
        return;
    }
    
    submitBtn.textContent = 'Creating account...';
    submitBtn.disabled = true;
    
    try {
        await register(firstName, lastName, username, email, password);
    } catch (error) {
        showToast(error.message, 'error');
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});

// Logout button handler
document.getElementById('logoutBtn')?.addEventListener('click', logout);

// ===================================================================
// Initialization
// ===================================================================

async function init() {
    // Update time immediately and every minute
    updateTime();
    setInterval(updateTime, 60000);
    
    // Load stored auth
    loadStoredAuth();
    
    // Check API connection
    await checkApiConnection();
    
    if (isAuthenticated()) {
        // User is logged in
        showApp();
        
        // Load data
        try {
            await Promise.all([loadClients(), loadRequests(), loadServices()]);
            loadDashboard();
        } catch (error) {
            showToast('Session expired. Please login again.', 'warning');
            showLogin();
        }
    } else {
        // Show login screen
        showLogin();
    }
}

// Start application
document.addEventListener('DOMContentLoaded', init);
