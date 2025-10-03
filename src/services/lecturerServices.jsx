// src/services/lecturerService.js
const API_BASE_URL = 'http://localhost:5000/api';

export const lecturerService = {
    // Get lecturer's assigned classes
    async getMyClasses() {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/classes`);
            if (!response.ok) {
                throw new Error('Failed to fetch classes');
            }
            const data = await response.json();
            return data.classes || [];
        } catch (error) {
            console.error('Error fetching classes:', error);
            throw error;
        }
    },

    // Get lecturer's reports
    async getMyReports() {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/reports`);
            if (!response.ok) {
                throw new Error('Failed to fetch reports');
            }
            const data = await response.json();
            return data.reports || [];
        } catch (error) {
            console.error('Error fetching reports:', error);
            throw error;
        }
    },

    // Create a new report
    async createReport(reportData) {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/reports`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(reportData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create report');
            }

            return await response.json();
        } catch (error) {
            console.error('Error creating report:', error);
            throw error;
        }
    },

    // Get monitoring data
    async getMonitoringData() {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/monitoring`);
            if (!response.ok) {
                throw new Error('Failed to fetch monitoring data');
            }
            const data = await response.json();
            return data.monitoring || [];
        } catch (error) {
            console.error('Error fetching monitoring data:', error);
            throw error;
        }
    },

    // Get ratings and feedback
    async getMyRatings() {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/ratings`);
            if (!response.ok) {
                throw new Error('Failed to fetch ratings');
            }
            const data = await response.json();
            return data.ratings || [];
        } catch (error) {
            console.error('Error fetching ratings:', error);
            throw error;
        }
    },

    // Update profile
    async updateProfile(profileData) {
        try {
            const response = await fetch(`${API_BASE_URL}/lecturer/profile`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(profileData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update profile');
            }

            return await response.json();
        } catch (error) {
            console.error('Error updating profile:', error);
            throw error;
        }
    }
};

export default lecturerService;