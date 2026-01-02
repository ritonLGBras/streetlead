import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';
const API_KEY = process.env.REACT_APP_API_KEY || 'streetlead-mvp-2024';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
  },
});

// Product API
export const createProduct = (productData) => {
  return api.post('/product', productData);
};

export const getProduct = (productId) => {
  return api.get(`/product/${productId}`);
};

// Recommendation API
export const generateRecommendations = (data) => {
  return api.post('/recommend', data);
};

// Visit API
export const logVisit = (visitData) => {
  return api.post('/visit', visitData);
};

export const getVisitStats = () => {
  return api.get('/visit/stats');
};

// Watchlist API
export const flagRestaurant = (restaurantId, flagged) => {
  return api.post('/watchlist/flag', {
    restaurant_id: restaurantId,
    flagged,
  });
};

export const getWatchlist = (filter = 'all') => {
  return api.get('/watchlist', { params: { filter } });
};

export const getWatchlistStats = () => {
  return api.get('/watchlist/stats');
};

export const bulkFlagRestaurants = (restaurantIds, flagged) => {
  return api.post('/watchlist/bulk-flag', {
    restaurant_ids: restaurantIds,
    flagged,
  });
};

export default api;
