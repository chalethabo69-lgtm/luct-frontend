// src/services/classService.js
import api from './api';

export const classService = {
    // Get all classes
    getAllClasses: async () => {
        try {
            const response = await api.get('/classes');
            return response;
        } catch (error) {
            console.error('Error in getAllClasses:', error);
            throw new Error('Failed to fetch classes: ' + error.message);
        }
    },

    // Get classes with all details
    getClassesWithDetails: async () => {
        try {
            const response = await api.get('/classes/all');
            return response;
        } catch (error) {
            console.error('Error in getClassesWithDetails:', error);
            // Fallback to basic classes endpoint
            console.log('Falling back to basic classes endpoint');
            return await classService.getAllClasses();
        }
    },

    // Get classes by lecturer
    getClassesByLecturer: async (lecturerId) => {
        try {
            // If your backend has this endpoint
            const response = await api.get(`/classes/lecturer/${lecturerId}`);
            return response;
        } catch (error) {
            console.error('Error in getClassesByLecturer:', error);
            // Fallback: get all classes and filter
            const allClasses = await classService.getAllClasses();
            const filteredClasses = allClasses.classes?.filter(cls => cls.lecturer_id == lecturerId) || [];
            return { classes: filteredClasses };
        }
    },

    // Create new class
    createClass: async (classData) => {
        try {
            const response = await api.post('/classes', classData);
            return response;
        } catch (error) {
            console.error('Error in createClass:', error);
            throw new Error('Failed to create class: ' + error.message);
        }
    },

    // Update class
    updateClass: async (classId, classData) => {
        try {
            const response = await api.put(`/classes/${classId}`, classData);
            return response;
        } catch (error) {
            console.error('Error in updateClass:', error);
            throw new Error('Failed to update class: ' + error.message);
        }
    },

    // Delete class
    deleteClass: async (classId) => {
        try {
            const response = await api.delete(`/classes/${classId}`);
            return response;
        } catch (error) {
            console.error('Error in deleteClass:', error);
            throw new Error('Failed to delete class: ' + error.message);
        }
    }
};