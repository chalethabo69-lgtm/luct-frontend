// src/services/courseService.js - Enhanced version
import api from './api';

export const courseService = {
    // Get all courses
    getAllCourses: async () => {
        try {
            const response = await api.get('/courses');
            return response;
        } catch (error) {
            console.error('Error in getAllCourses:', error);
            throw new Error('Failed to fetch courses: ' + error.message);
        }
    },

    // Get courses with details
    getCoursesWithDetails: async () => {
        try {
            const response = await api.get('/courses/details');
            return response;
        } catch (error) {
            console.error('Error in getCoursesWithDetails:', error);
            // Fallback to regular courses endpoint if details fails
            console.log('Falling back to basic courses endpoint');
            return await courseService.getAllCourses();
        }
    },

    // Get courses by program
    getCoursesByProgram: async (programId) => {
        try {
            const response = await api.get(`/courses/program/${programId}`);
            return response;
        } catch (error) {
            console.error('Error in getCoursesByProgram:', error);
            // Fallback: get all courses and filter client-side
            const allCourses = await courseService.getAllCourses();
            const filteredCourses = allCourses.courses?.filter(course => course.program_id == programId) || [];
            return { courses: filteredCourses };
        }
    },

    // Create new course
    createCourse: async (courseData) => {
        try {
            const response = await api.post('/courses', courseData);
            return response;
        } catch (error) {
            console.error('Error in createCourse:', error);
            throw new Error('Failed to create course: ' + error.message);
        }
    },

    getAllLecturers: async () => {
        try {
            const response = await api.get('/users/lecturers');
            return response;
        } catch (error) {
            console.error('Error in getAllLecturers:', error);
            throw new Error('Failed to fetch lecturers: ' + error.message);
        }
    },

    // Get lecturers by faculty
    getLecturersByFaculty: async (faculty) => {
        try {
            const response = await api.get(`/users/lecturers/faculty/${faculty}`);
            return response;
        } catch (error) {
            console.error('Error in getLecturersByFaculty:', error);
            throw new Error('Failed to fetch lecturers: ' + error.message);
        }
    },

    // Get course assignments
    getCourseAssignments: async () => {
        try {
            const response = await api.get('/courses/assignments');
            return response;
        } catch (error) {
            console.error('Error in getCourseAssignments:', error);
            throw new Error('Failed to fetch assignments: ' + error.message);
        }
    },

    // Assign lecturer to course
    assignLecturer: async (assignmentData) => {
        try {
            const response = await api.post('/courses/assign', assignmentData);
            return response;
        } catch (error) {
            console.error('Error in assignLecturer:', error);
            throw new Error('Failed to assign lecturer: ' + error.message);
        }
    },

    // Remove lecturer assignment
    removeAssignment: async (courseId) => {
        try {
            const response = await api.post('/courses/assign', {
                course_id: courseId,
                lecturer_id: null
            });
            return response;
        } catch (error) {
            console.error('Error in removeAssignment:', error);
            throw new Error('Failed to remove assignment: ' + error.message);
        }
    }
};
