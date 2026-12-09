
import api from "./api";

// Register a new user
export const signup = async (userData) => {
    const response = await api.post("/auth/signup", userData);
    return response.data;
};

// Login existing user
export const login = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
};

// Logout user
export const logout = async () => {
    const response = await api.post("/auth/logout");
    sessionStorage.removeItem("token");
    return response.data;
};

// Get currently logged-in user
export const getCurrentUser = async () => {
    const response = await api.get("/auth/me");
    return response.data;
};
