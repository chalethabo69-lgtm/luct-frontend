// src/services/studentService.js
const API_BASE_URL = 'http://localhost:5000/api';

export const studentService = {
    // Get all lectures available for rating
    async getAvailableLectures() {
        try {
            console.log('🔄 Fetching available lectures...');
            const response = await fetch(`${API_BASE_URL}/student/lectures`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${await response.text()}`);
            }
            
            const data = await response.json();
            console.log('✅ Available lectures:', data.lectures?.length || 0);
            return data.lectures || [];
            
        } catch (error) {
            console.error('❌ Error fetching lectures:', error);
            throw new Error('Failed to load lectures: ' + error.message);
        }
    },

    // Get student's ratings
    async getMyRatings() {
        try {
            console.log('🔄 Fetching my ratings...');
            const response = await fetch(`${API_BASE_URL}/student/my-ratings`);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('❌ Server response:', errorText);
                throw new Error(`HTTP ${response.status}: ${errorText}`);
            }
            
            const data = await response.json();
            console.log('✅ My ratings:', data.ratings?.length || 0);
            
            // Transform the data to use 'rated_at' for compatibility with frontend
            const transformedRatings = data.ratings.map(rating => ({
                ...rating,
                rated_at: rating.created_at // Map created_at to rated_at for frontend
            }));
            
            return transformedRatings;
            
        } catch (error) {
            console.error('❌ Error fetching ratings:', error);
            throw new Error('Failed to load your ratings: ' + error.message);
        }
    },

    // Submit a rating
    async submitRating(reportId, rating, comments = '') {
        try {
            console.log('🔄 Submitting rating for report:', reportId);
            
            const response = await fetch(`${API_BASE_URL}/student/rate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    report_id: reportId,
                    rating: parseInt(rating),
                    comments: comments
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to submit rating');
            }

            const result = await response.json();
            console.log('✅ Rating submitted:', result);
            return result;
            
        } catch (error) {
            console.error('❌ Error submitting rating:', error);
            throw new Error('Failed to submit rating: ' + error.message);
        }
    },

    // Get dashboard statistics
    async getDashboardStats() {
        try {
            console.log('🔄 Fetching dashboard stats...');
            const response = await fetch(`${API_BASE_URL}/student/stats`);
            
            if (!response.ok) {
                // If stats endpoint doesn't exist, calculate from existing data
                throw new Error('Stats endpoint not available');
            }
            
            const data = await response.json();
            console.log('✅ Dashboard stats:', data);
            return data;
            
        } catch (error) {
            console.log('⚠️ Using fallback stats calculation');
            // We'll calculate stats on the frontend as fallback
            return {};
        }
    },

    // Update a rating
    async updateRating(ratingId, rating, comments = '') {
        try {
            console.log('🔄 Updating rating:', ratingId);
            
            const response = await fetch(`${API_BASE_URL}/student/ratings/${ratingId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    rating: parseInt(rating),
                    comments: comments
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update rating');
            }

            const result = await response.json();
            console.log('✅ Rating updated:', result);
            return result;
            
        } catch (error) {
            console.error('❌ Error updating rating:', error);
            throw new Error('Failed to update rating: ' + error.message);
        }
    },

    // Debug function to check all endpoints
    async debugEndpoints() {
        try {
            console.log('🔍 Testing all student endpoints...');
            
            const endpoints = [
                '/student/lectures',
                '/student/my-ratings', 
                '/student/stats'
            ];
            
            for (const endpoint of endpoints) {
                try {
                    const response = await fetch(`${API_BASE_URL}${endpoint}`);
                    const data = await response.json();
                    console.log(`✅ ${endpoint}:`, data);
                } catch (e) {
                    console.log(`❌ ${endpoint}:`, e.message);
                }
            }
        } catch (error) {
            console.error('Debug error:', error);
        }
    }
};

export default studentService;