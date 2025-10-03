// src/services/principalService.js - FIXED VERSION
const API_BASE_URL = 'http://localhost:5000/api';

export const principalService = {
    // Get principal dashboard statistics
    async getDashboardStats() {
        try {
            console.log('🔄 Fetching principal dashboard stats...');
            const response = await fetch(`${API_BASE_URL}/principal/dashboard-stats`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to fetch dashboard stats`);
            }
            
            const data = await response.json();
            console.log('✅ Dashboard stats loaded:', data);
            return data;
            
        } catch (error) {
            console.error('❌ Error fetching dashboard stats:', error);
            // Return fallback data
            return {
                totalCourses: 0,
                totalClasses: 0,
                totalReports: 0,
                totalLecturers: 0,
                assignedClasses: 0,
                unassignedClasses: 0,
                totalRatings: 0,
                averageRating: '0.0'
            };
        }
    },

    // Get all courses under principal's stream/faculty
    async getAllCourses() {
        try {
            console.log('🔄 Fetching all courses...');
            const response = await fetch(`${API_BASE_URL}/principal/courses`);
            
            if (!response.ok) {
                // Fallback to basic courses endpoint
                const fallbackResponse = await fetch(`${API_BASE_URL}/courses`);
                if (!fallbackResponse.ok) {
                    throw new Error('Failed to fetch courses with fallback');
                }
                const fallbackData = await fallbackResponse.json();
                return fallbackData.courses || [];
            }
            
            const data = await response.json();
            console.log('✅ Courses loaded:', data.courses?.length || 0);
            return data.courses || [];
            
        } catch (error) {
            console.error('❌ Error fetching courses:', error);
            return [];
        }
    },

    // Get all classes with lecturer assignments
    async getAllClasses() {
        try {
            console.log('🔄 Fetching all classes...');
            const response = await fetch(`${API_BASE_URL}/principal/classes`);
            
            if (!response.ok) {
                // Fallback to basic classes endpoint
                const fallbackResponse = await fetch(`${API_BASE_URL}/classes`);
                if (!fallbackResponse.ok) {
                    throw new Error('Failed to fetch classes with fallback');
                }
                const fallbackData = await fallbackResponse.json();
                return fallbackData.classes || [];
            }
            
            const data = await response.json();
            console.log('✅ Classes loaded:', data.classes?.length || 0);
            return data.classes || [];
            
        } catch (error) {
            console.error('❌ Error fetching classes:', error);
            return [];
        }
    },

    // Get all lecturers
    async getAllLecturers() {
        try {
            console.log('🔄 Fetching all lecturers...');
            const response = await fetch(`${API_BASE_URL}/lecturers`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to fetch lecturers`);
            }
            
            const data = await response.json();
            console.log('✅ Lecturers loaded:', data.lecturers?.length || 0);
            return data.lecturers || [];
            
        } catch (error) {
            console.error('❌ Error fetching lecturers:', error);
            return [];
        }
    },

    // Get all lecture reports for monitoring
    async getAllReports() {
        try {
            console.log('🔄 Fetching all reports...');
            const response = await fetch(`${API_BASE_URL}/principal/reports`);
            
            if (!response.ok) {
                // Fallback to basic reports endpoint
                const fallbackResponse = await fetch(`${API_BASE_URL}/reports`);
                if (!fallbackResponse.ok) {
                    throw new Error('Failed to fetch reports with fallback');
                }
                const fallbackData = await fallbackResponse.json();
                return fallbackData.reports || [];
            }
            
            const data = await response.json();
            console.log('✅ Reports loaded:', data.reports?.length || 0);
            return data.reports || [];
            
        } catch (error) {
            console.error('❌ Error fetching reports:', error);
            return [];
        }
    },

    // Get reports with ratings data
    async getReportsWithFeedback() {
        try {
            console.log('🔄 Fetching reports with feedback...');
            const response = await fetch(`${API_BASE_URL}/principal/reports`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to fetch reports with feedback`);
            }
            
            const data = await response.json();
            console.log('✅ Reports with feedback loaded:', data.reports?.length || 0);
            return data.reports || [];
            
        } catch (error) {
            console.error('❌ Error fetching reports with feedback:', error);
            // Return empty array instead of throwing to prevent UI crashes
            return [];
        }
    },

    // Assign lecturer to class
    async assignLecturerToClass(classId, lecturerId) {
        try {
            console.log('🔄 Assigning lecturer to class:', { classId, lecturerId });
            const response = await fetch(`${API_BASE_URL}/classes/${classId}/assign-lecturer`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ lecturer_id: lecturerId })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to assign lecturer');
            }

            const result = await response.json();
            console.log('✅ Lecturer assigned successfully');
            return result;
            
        } catch (error) {
            console.error('❌ Error assigning lecturer:', error);
            throw error;
        }
    },

    // Remove lecturer from class
    async removeLecturerFromClass(classId) {
        try {
            console.log('🔄 Removing lecturer from class:', classId);
            const response = await fetch(`${API_BASE_URL}/classes/${classId}/remove-lecturer`, {
                method: 'PUT'
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to remove lecturer');
            }

            const result = await response.json();
            console.log('✅ Lecturer removed successfully');
            return result;
            
        } catch (error) {
            console.error('❌ Error removing lecturer:', error);
            throw error;
        }
    },

    // Create new class
    async createClass(classData) {
        try {
            console.log('🔄 Creating new class:', classData);
            const response = await fetch(`${API_BASE_URL}/classes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(classData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create class');
            }

            const result = await response.json();
            console.log('✅ Class created successfully');
            return result;
            
        } catch (error) {
            console.error('❌ Error creating class:', error);
            throw error;
        }
    },

    // Get courses for class creation
    async getCoursesForClasses() {
        try {
            console.log('🔄 Fetching courses for class creation...');
            const response = await fetch(`${API_BASE_URL}/classes/courses`);
            
            if (!response.ok) {
                // Fallback to all courses
                const fallbackResponse = await fetch(`${API_BASE_URL}/courses`);
                if (!fallbackResponse.ok) {
                    throw new Error('Failed to fetch courses for classes');
                }
                const fallbackData = await fallbackResponse.json();
                return fallbackData.courses || [];
            }
            
            const data = await response.json();
            console.log('✅ Courses for classes loaded:', data.courses?.length || 0);
            return data.courses || [];
            
        } catch (error) {
            console.error('❌ Error fetching courses for classes:', error);
            return [];
        }
    },

    // Get all ratings and feedback
    async getAllRatings() {
        try {
            console.log('🔄 Fetching all ratings...');
            const response = await fetch(`${API_BASE_URL}/principal/ratings`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to fetch ratings`);
            }
            
            const data = await response.json();
            console.log('✅ Ratings loaded:', data.ratings?.length || 0);
            return data.ratings || [];
            
        } catch (error) {
            console.error('❌ Error fetching ratings:', error);
            return [];
        }
    },

    // Add principal feedback to report
    async addFeedbackToReport(reportId, feedback) {
        try {
            console.log('🔄 Adding feedback to report:', { reportId, feedback });
            const response = await fetch(`${API_BASE_URL}/principal/feedback`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    report_id: reportId,
                    feedback: feedback
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to add feedback');
            }

            const result = await response.json();
            console.log('✅ Feedback added successfully');
            return result;
            
        } catch (error) {
            console.error('❌ Error adding feedback:', error);
            throw error;
        }
    },

    // Get monitoring data for all classes
    async getMonitoringData() {
        try {
            console.log('🔄 Fetching monitoring data...');
            const response = await fetch(`${API_BASE_URL}/principal/monitoring`);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: Failed to fetch monitoring data`);
            }
            
            const data = await response.json();
            console.log('✅ Monitoring data loaded:', data.monitoring?.length || 0);
            return data.monitoring || [];
            
        } catch (error) {
            console.error('❌ Error fetching monitoring data:', error);
            return [];
        }
    },

    // Debug function to test all endpoints
    async debugEndpoints() {
        try {
            console.log('🔍 Testing all principal endpoints...');
            
            const endpoints = [
                '/principal/dashboard-stats',
                '/principal/courses',
                '/principal/classes',
                '/principal/reports',
                '/principal/monitoring',
                '/principal/ratings',
                '/lecturers'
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

export default principalService;