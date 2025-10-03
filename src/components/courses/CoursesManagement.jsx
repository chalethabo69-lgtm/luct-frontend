// src/components/courses/CoursesManagement.js
import React, { useState, useEffect } from 'react';

const CoursesManagement = () => {
    const [courses, setCourses] = useState([]);
    const [lecturers, setLecturers] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showAssignForm, setShowAssignForm] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState({
        course_code: '',
        course_name: '',
        program_id: '',
        credits: '',
        semester: ''
    });
    const [assignmentData, setAssignmentData] = useState({
        course_id: '',
        lecturer_id: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            console.log('Loading courses and lecturers data...');
            
            const [coursesResponse, lecturersResponse] = await Promise.all([
                fetch('http://localhost:5000/api/courses'),
                fetch('http://localhost:5000/api/lecturers')
            ]);

            console.log('Courses response status:', coursesResponse.status);
            console.log('Lecturers response status:', lecturersResponse.status);

            if (!coursesResponse.ok) {
                const errorText = await coursesResponse.text();
                throw new Error(`Failed to fetch courses: ${coursesResponse.status} - ${errorText}`);
            }
            if (!lecturersResponse.ok) {
                const errorText = await lecturersResponse.text();
                throw new Error(`Failed to fetch lecturers: ${lecturersResponse.status} - ${errorText}`);
            }

            const coursesData = await coursesResponse.json();
            const lecturersData = await lecturersResponse.json();

            console.log('Courses data:', coursesData);
            console.log('Lecturers data:', lecturersData);

            setCourses(coursesData.courses || []);
            setLecturers(lecturersData.lecturers || []);
            
            setMessage(`✅ Loaded ${coursesData.courses?.length || 0} courses and ${lecturersData.lecturers?.length || 0} lecturers`);
        } catch (error) {
            console.error('Error loading data:', error);
            setMessage(`❌ Error loading data: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();
        try {
            console.log('Creating course with data:', formData);
            
            const response = await fetch('http://localhost:5000/api/courses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const responseData = await response.json();
            console.log('Create course response:', responseData);

            if (!response.ok) {
                throw new Error(responseData.message || `Failed to create course: ${response.status}`);
            }

            setMessage('✅ Course created successfully!');
            setShowCreateForm(false);
            setFormData({
                course_code: '',
                course_name: '',
                program_id: '',
                credits: '',
                semester: ''
            });
            await loadData();
        } catch (error) {
            console.error('Error creating course:', error);
            setMessage(`❌ Error creating course: ${error.message}`);
        }
    };

    const handleAssignLecturer = async (e) => {
        e.preventDefault();
        try {
            console.log('Assigning lecturer with data:', assignmentData);
            
            if (!assignmentData.course_id || !assignmentData.lecturer_id) {
                throw new Error('Please select both course and lecturer');
            }

            const response = await fetch('http://localhost:5000/api/courses/assign', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(assignmentData)
            });

            const responseData = await response.json();
            console.log('Assign lecturer response:', responseData);

            if (!response.ok) {
                throw new Error(responseData.message || `Failed to assign lecturer: ${response.status}`);
            }

            setMessage('✅ Lecturer assigned successfully!');
            setShowAssignForm(false);
            setAssignmentData({
                course_id: '',
                lecturer_id: ''
            });
            await loadData();
        } catch (error) {
            console.error('Error assigning lecturer:', error);
            setMessage(`❌ Error assigning lecturer: ${error.message}`);
        }
    };

    const handleRemoveAssignment = async (courseId) => {
        try {
            console.log('Removing assignment for course:', courseId);
            
            const response = await fetch('http://localhost:5000/api/courses/assign', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    course_id: courseId,
                    lecturer_id: null
                })
            });

            const responseData = await response.json();
            console.log('Remove assignment response:', responseData);

            if (!response.ok) {
                throw new Error(responseData.message || `Failed to remove assignment: ${response.status}`);
            }

            setMessage('✅ Lecturer assignment removed successfully!');
            await loadData();
        } catch (error) {
            console.error('Error removing assignment:', error);
            setMessage(`❌ Error removing assignment: ${error.message}`);
        }
    };

    // Test API endpoint function
    const testApiEndpoint = async () => {
        try {
            setMessage('Testing API endpoints...');
            
            // Test courses endpoint
            const coursesTest = await fetch('http://localhost:5000/api/courses');
            console.log('Courses endpoint test:', coursesTest.status, await coursesTest.json());
            
            // Test lecturers endpoint
            const lecturersTest = await fetch('http://localhost:5000/api/lecturers');
            console.log('Lecturers endpoint test:', lecturersTest.status, await lecturersTest.json());
            
            setMessage('✅ API endpoints are working');
        } catch (error) {
            setMessage(`❌ API test failed: ${error.message}`);
        }
    };

    if (loading) {
        return (
            <div className="container mt-4">
                <div className="d-flex justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
                <div className="text-center mt-3">
                    <button className="btn btn-sm btn-outline-info" onClick={testApiEndpoint}>
                        Test API Connection
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📚 Courses Management</h3>
                <div>
                    <button 
                        className="btn btn-info me-2"
                        onClick={testApiEndpoint}
                    >
                        Test API
                    </button>
                    <button 
                        className="btn btn-primary me-2"
                        onClick={() => setShowCreateForm(true)}
                    >
                        + Create Course
                    </button>
                    <button 
                        className="btn btn-success"
                        onClick={() => setShowAssignForm(true)}
                    >
                        👨‍🏫 Assign Lecturer
                    </button>
                </div>
            </div>

            {message && (
                <div className={`alert ${message.includes('✅') ? 'alert-success' : message.includes('Testing') ? 'alert-info' : 'alert-danger'}`}>
                    {message}
                </div>
            )}

            {/* Debug Info */}
            <div className="row mb-3">
                <div className="col-md-6">
                    <div className="card">
                        <div className="card-body">
                            <h6>Debug Information</h6>
                            <small>
                                Courses: {courses.length}<br/>
                                Lecturers: {lecturers.length}<br/>
                                API: http://localhost:5000
                            </small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Create Course Form */}
            {showCreateForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Create New Course</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleCreateCourse}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Course Code *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.course_code}
                                            onChange={(e) => setFormData({...formData, course_code: e.target.value})}
                                            required 
                                            placeholder="e.g., CS101"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Course Name *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.course_name}
                                            onChange={(e) => setFormData({...formData, course_name: e.target.value})}
                                            required 
                                            placeholder="e.g., Introduction to Programming"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Program ID</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            value={formData.program_id}
                                            onChange={(e) => setFormData({...formData, program_id: e.target.value})}
                                            placeholder="Program ID"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Credits</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            value={formData.credits}
                                            onChange={(e) => setFormData({...formData, credits: e.target.value})}
                                            placeholder="e.g., 3"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Semester</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            value={formData.semester}
                                            onChange={(e) => setFormData({...formData, semester: e.target.value})}
                                            placeholder="e.g., 1"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-success">
                                    Create Course
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary" 
                                    onClick={() => setShowCreateForm(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Lecturer Form */}
            {showAssignForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Assign Lecturer to Course</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleAssignLecturer}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Select Course *</label>
                                        <select 
                                            className="form-select" 
                                            value={assignmentData.course_id}
                                            onChange={(e) => setAssignmentData({...assignmentData, course_id: e.target.value})}
                                            required
                                        >
                                            <option value="">Choose a course...</option>
                                            {courses.map(course => (
                                                <option key={course.id} value={course.id}>
                                                    {course.course_code} - {course.course_name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Select Lecturer *</label>
                                        <select 
                                            className="form-select" 
                                            value={assignmentData.lecturer_id}
                                            onChange={(e) => setAssignmentData({...assignmentData, lecturer_id: e.target.value})}
                                            required
                                        >
                                            <option value="">Choose a lecturer...</option>
                                            {lecturers.map(lecturer => (
                                                <option key={lecturer.id} value={lecturer.id}>
                                                    {lecturer.first_name} {lecturer.last_name} - {lecturer.faculty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-success">
                                    Assign Lecturer
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary" 
                                    onClick={() => setShowAssignForm(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Courses List */}
            <div className="card">
                <div className="card-header">
                    <h5>All Courses ({courses.length})</h5>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Program</th>
                                    <th>Faculty</th>
                                    <th>Credits</th>
                                    <th>Semester</th>
                                    <th>Assigned Lecturer</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map(course => (
                                    <tr key={course.id}>
                                        <td><small>{course.id}</small></td>
                                        <td><strong>{course.course_code}</strong></td>
                                        <td>{course.course_name}</td>
                                        <td>{course.program_name || 'N/A'}</td>
                                        <td>{course.faculty_name || 'N/A'}</td>
                                        <td>{course.credits || 'N/A'}</td>
                                        <td>{course.semester || 'N/A'}</td>
                                        <td>
                                            {course.lecturer_first_name ? (
                                                <div>
                                                    <span className="badge bg-success">
                                                        {course.lecturer_first_name} {course.lecturer_last_name}
                                                    </span>
                                                    <br/>
                                                    <small className="text-muted">{course.lecturer_faculty}</small>
                                                </div>
                                            ) : (
                                                <span className="badge bg-warning">Not Assigned</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="btn-group btn-group-sm">
                                                {course.lecturer_first_name ? (
                                                    <button 
                                                        className="btn btn-outline-warning"
                                                        onClick={() => handleRemoveAssignment(course.id)}
                                                    >
                                                        Remove
                                                    </button>
                                                ) : (
                                                    <button 
                                                        className="btn btn-outline-primary"
                                                        onClick={() => {
                                                            setAssignmentData({
                                                                course_id: course.id,
                                                                lecturer_id: ''
                                                            });
                                                            setShowAssignForm(true);
                                                        }}
                                                    >
                                                        Assign
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {courses.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center py-4">
                                            <div className="alert alert-info">
                                                No courses found. Create your first course!
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Lecturers List */}
            <div className="card mt-4">
                <div className="card-header">
                    <h5>Available Lecturers ({lecturers.length})</h5>
                </div>
                <div className="card-body">
                    <div className="row">
                        {lecturers.map(lecturer => (
                            <div key={lecturer.id} className="col-md-4 mb-3">
                                <div className="card">
                                    <div className="card-body">
                                        <h6>{lecturer.first_name} {lecturer.last_name}</h6>
                                        <p className="mb-1">
                                            <small>Email: {lecturer.email}</small>
                                        </p>
                                        <p className="mb-0">
                                            <small>Faculty: {lecturer.faculty}</small>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {lecturers.length === 0 && (
                            <div className="col-12">
                                <div className="alert alert-warning text-center">
                                    No lecturers found in the system.
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoursesManagement;