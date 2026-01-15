// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/auth/login`,
  SIGNUP: `${API_BASE_URL}/auth/signup`,
  ME: `${API_BASE_URL}/auth/me`,
  PROFILE: `${API_BASE_URL}/auth/profile`,
  
  // Events
  EVENTS: `${API_BASE_URL}/events`,
  FEATURED_EVENTS: `${API_BASE_URL}/events/featured`,
  EVENT: (id) => `${API_BASE_URL}/events/${id}`,
  
  // Bookings
  BOOKINGS: `${API_BASE_URL}/bookings`,
  BOOKING: (id) => `${API_BASE_URL}/bookings/${id}`,
  CANCEL_BOOKING: (id) => `${API_BASE_URL}/bookings/${id}/cancel`,
  
  // Health
  HEALTH: `${API_BASE_URL}/health`,
};

export default API_BASE_URL;
