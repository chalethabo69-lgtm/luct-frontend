// src/services/userService.js
import api from './api';

export const userService = {
    // Get all users (PRL/PL only)
    getAllUsers: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    // Get users by role
    getUsersByRole: async (role) => {
        const response = await api.get(`/users/role/${role}`);
        return response.data;
    },

    // Get user by ID
    getUserById: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    }
};
