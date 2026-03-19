/**
 * API Service for DigitAll Frontend
 * Centralized HTTP client for backend communication
 * Module: Programación de Servicios y Procesos - REST API Integration
 */

const API_BASE_URL = 'http://localhost:8080';

/**
 * Generic fetch wrapper with error handling
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise<any>} - Response data
 */
const fetchApi = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  
  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Handle 401 Unauthorized - token expired
    if (response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
      throw new Error('Session expired');
    }

    // Handle non-OK responses
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    // Handle empty responses
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
};

// ============================================
// Authentication Service
// ============================================
export const authService = {
  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   */
  login: async (email, password) => {
    return fetchApi('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  /**
   * Refresh access token
   * @param {string} refreshToken - Refresh token
   */
  refreshToken: async (refreshToken) => {
    return fetchApi('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  },

  /**
   * Logout user
   */
  logout: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    return fetchApi('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    });
  },
};

// ============================================
// Clients Service (CRUD)
// Module: Acceso a Datos - Client Management
// ============================================
export const clientsService = {
  /**
   * Get all clients
   */
  getAll: async () => {
    return fetchApi('/clients');
  },

  /**
   * Get client by ID
   * @param {number} id - Client ID
   */
  getById: async (id) => {
    return fetchApi(`/clients/${id}`);
  },

  /**
   * Create new client
   * @param {Object} clientData - Client data
   */
  create: async (clientData) => {
    return fetchApi('/clients', {
      method: 'POST',
      body: JSON.stringify(clientData),
    });
  },

  /**
   * Update existing client
   * @param {number} id - Client ID
   * @param {Object} clientData - Updated client data
   */
  update: async (id, clientData) => {
    return fetchApi(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(clientData),
    });
  },

  /**
   * Delete client
   * @param {number} id - Client ID
   */
  delete: async (id) => {
    return fetchApi(`/clients/${id}`, {
      method: 'DELETE',
    });
  },
};

// ============================================
// Services Service (CRUD)
// Module: Acceso a Datos - Service Management
// ============================================
export const servicesService = {
  /**
   * Get all services
   */
  getAll: async () => {
    return fetchApi('/services');
  },

  /**
   * Get service by ID
   * @param {number} id - Service ID
   */
  getById: async (id) => {
    return fetchApi(`/services/${id}`);
  },

  /**
   * Create new service
   * @param {Object} serviceData - Service data
   */
  create: async (serviceData) => {
    return fetchApi('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  },

  /**
   * Update existing service
   * @param {number} id - Service ID
   * @param {Object} serviceData - Updated service data
   */
  update: async (id, serviceData) => {
    return fetchApi(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    });
  },

  /**
   * Delete service
   * @param {number} id - Service ID
   */
  delete: async (id) => {
    return fetchApi(`/services/${id}`, {
      method: 'DELETE',
    });
  },
};

// ============================================
// Requests Service (CRUD)
// Module: SGE - Request/Quote Management
// ============================================
export const requestsService = {
  /**
   * Get all requests
   */
  getAll: async () => {
    return fetchApi('/requests');
  },

  /**
   * Get request by ID
   * @param {number} id - Request ID
   */
  getById: async (id) => {
    return fetchApi(`/requests/${id}`);
  },

  /**
   * Create new request (public - contact form)
   * @param {Object} requestData - Request data
   */
  create: async (requestData) => {
    return fetchApi('/requests', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  },

  /**
   * Update request status
   * @param {number} id - Request ID
   * @param {Object} requestData - Updated request data
   */
  update: async (id, requestData) => {
    return fetchApi(`/requests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(requestData),
    });
  },

  /**
   * Delete request
   * @param {number} id - Request ID
   */
  delete: async (id) => {
    return fetchApi(`/requests/${id}`, {
      method: 'DELETE',
    });
  },
};

// ============================================
// Stats Service
// Module: SGE - Dashboard Statistics
// ============================================
export const statsService = {
  /**
   * Get dashboard statistics
   */
  getDashboardStats: async () => {
    return fetchApi('/stats');
  },
};

// ============================================
// Export aliases for backward compatibility
// Used by admin pages
// ============================================
export const clientsApi = clientsService;
export const servicesApi = servicesService;
export const requestsApi = requestsService;
export const statsApi = statsService;
export const authApi = authService;

export default {
  auth: authService,
  clients: clientsService,
  services: servicesService,
  requests: requestsService,
  stats: statsService,
};
