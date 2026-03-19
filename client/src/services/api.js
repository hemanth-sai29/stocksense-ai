import axios from 'axios';
import { auth } from '../firebase';
import { mockStocks, mockIndices, mockSectors, mockGainers, mockLosers, mockNews } from '../data/mockData';

// In production, VITE_API_URL will be set to the Render backend URL.
// Locally, the Vite proxy will forward /api requests to localhost:5000.
const BASE_URL = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : '/api';

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
});

API.interceptors.request.use(async (config) => {
  if (auth.currentUser) {
    try {
      const token = await auth.currentUser.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    } catch (err) {
      console.error("Error getting Firebase token", err);
    }
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && auth.currentUser) {
      auth.signOut();
    }
    return Promise.reject(error);
  }
);

// Helper: wrap an API call with a mock data fallback.
// Also guards against Firebase Hosting returning index.html (status 200) for /api/* requests.
const withFallback = async (apiCall, fallbackData) => {
  try {
    const response = await apiCall();
    const data = response.data;
    // If we got a string (e.g. HTML from the SPA fallback), use mock data instead
    if (typeof data === 'string' || data === null || data === undefined) {
      return { data: fallbackData };
    }
    return response;
  } catch {
    return { data: fallbackData };
  }
};

// Stock APIs
export const getStocks = () => withFallback(() => API.get('/stocks'), mockStocks);
export const searchStocks = (q) => withFallback(
  () => API.get(`/stocks/search?q=${q}`),
  mockStocks.filter(s => s.symbol.includes(q.toUpperCase()) || s.name.toLowerCase().includes(q.toLowerCase()))
);
export const getStock = (symbol) => withFallback(
  () => API.get(`/stocks/${symbol}`),
  mockStocks.find(s => s.symbol === symbol.toUpperCase()) || mockStocks[0]
);
export const getStockHistory = (symbol, period = '1Y') => withFallback(() => API.get(`/stocks/${symbol}/history?period=${period}`), []);
export const getStockFundamentals = (symbol) => withFallback(
  () => API.get(`/stocks/${symbol}/fundamentals`),
  mockStocks.find(s => s.symbol === symbol.toUpperCase()) || mockStocks[0]
);
export const classifyStock = (symbol) => withFallback(() => API.get(`/stocks/${symbol}/classify`), { signal: 'HOLD', confidence: 70 });
export const getIndices = () => withFallback(() => API.get('/stocks/indices'), mockIndices);
export const getSectors = () => withFallback(() => API.get('/stocks/sectors'), mockSectors);
export const getGainers = () => withFallback(() => API.get('/stocks/gainers'), mockGainers);
export const getLosers = () => withFallback(() => API.get('/stocks/losers'), mockLosers);

// News APIs
export const getStockNews = (symbol) => withFallback(() => API.get(`/news/${symbol}`), mockNews);
export const getMarketNews = () => withFallback(() => API.get('/news/market'), mockNews);

// Sentiment APIs
export const getSentiment = (symbol) => withFallback(() => API.get(`/sentiment/${symbol}`), { sentiment: 'Neutral', score: 50 });

// AI APIs
export const getRecommendation = (symbol) => withFallback(() => API.get(`/ai/recommendation/${symbol}`), { recommendation: 'HOLD', reasoning: 'Backend offline — demo mode.' });
export const getPrediction = (symbol) => withFallback(() => API.get(`/ai/prediction/${symbol}`), { prediction: 'N/A' });

// Auth APIs
export const loginUser = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);
export const getMe = () => API.get('/auth/me');

// Watchlist APIs - these always need the backend
export const getWatchlist = () => withFallback(() => API.get('/watchlist'), { stocks: [] });
export const addToWatchlist = (symbol) => API.post('/watchlist', { symbol });
export const removeFromWatchlist = (symbol) => API.delete(`/watchlist/${symbol}`);

export default API;
