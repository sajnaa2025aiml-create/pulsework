
import axios from "axios";

const api = axios.create({
    baseURL: "https://pulsework-server-1.onrender.com/api/v1",
    headers: {
        "Content-Type": "application/json"
    }
});

// Attach the JWT token to requests automatically
api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
