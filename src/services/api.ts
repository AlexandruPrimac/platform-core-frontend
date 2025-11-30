import axios from "axios";
import {keycloak} from "../context/SecurityContextProvider.tsx";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    headers: {"Content-Type": "application/json"},
});

/**
 * Automatically attach Keycloak token before every request
 */
api.interceptors.request.use(async (config) => {
    try {
        await keycloak.updateToken(30); // Refresh if expiring within 30s

        if (keycloak.token) {
            config.headers.Authorization = `Bearer ${keycloak.token}`;
        }
    } catch (err) {
        console.warn("Failed to refresh token:", err);
        // Optionally redirect to login
    }
    return config;
});
