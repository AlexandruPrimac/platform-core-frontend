import axios from 'axios';
import {keycloak} from '../context/security/SecurityContextProvider.tsx';

/**
 * Platform Backend API (Spring Boot)
 * Port: 6969
 * Requires: Keycloak authentication
 */
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:6969',
    headers: {'Content-Type': 'application/json'},
});

// Automatically attach Keycloak token before every request
api.interceptors.request.use(async (config) => {
    try {
        await keycloak.updateToken(30); // Refresh if expiring within 30s

        if (keycloak.token) {
            config.headers.Authorization = `Bearer ${keycloak.token}`;
        }
    } catch (err) {
        console.warn('Failed to refresh token:', err);
        // Optionally redirect to login
    }
    return config;
});

/**
 * Chatbot Backend API (FastAPI + Ollama)
 * Port: 8002
 * Optional: Can add Keycloak authentication if needed
 */
export const chatbotApi = axios.create({
    baseURL: import.meta.env.VITE_CHATBOT_URL || 'http://localhost:8002',
    headers: {'Content-Type': 'application/json'},
    timeout: 60000, // 60 seconds for LLM responses
});

/**
 * Optional: Add Keycloak authentication to chatbot
 * Uncomment if your chatbot requires authentication
 */
// chatbotApi.interceptors.request.use(async (config) => {
//   try {
//     await keycloak.updateToken(30);
//     if (keycloak.token) {
//       config.headers.Authorization = `Bearer ${keycloak.token}`;
//     }
//   } catch (err) {
//     console.warn('Failed to refresh chatbot token:', err);
//   }
//   return config;
// });

/**
 * Response interceptor for chatbot error handling
 */
chatbotApi.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.code === 'ECONNABORTED') {
            console.error('Chatbot request timeout');
            throw new Error('The chatbot is taking too long to respond. Please try again.');
        }

        if (error.response) {
            console.error('Chatbot API error:', error.response.data);
            throw new Error(error.response.data.detail || 'Chatbot service error');
        } else if (error.request) {
            console.error('Chatbot not reachable:', error.request);
            throw new Error('Unable to reach chatbot service. Please check if it is running.');
        } else {
            console.error('Request error:', error.message);
            throw error;
        }
    }
);