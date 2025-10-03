// src/components/classes/ClassesManagement.js
import React, { useState, useEffect } from 'react';

const ClassesManagement = () => {
    const [classes, setClasses] = useState([]);
    const [lecturers, setLecturers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [formData, setFormData] = useState({
        class_code: '',
        class_name: '',
        course_id: '',
        lecturer_id: '',
        scheduled_time: '',
        scheduled_day: '',
        venue: '',
        total_registered_students: '',
        faculty: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [classesResponse, lecturersResponse, coursesResponse] = await Promise.all([
                fetch('http://localhost:5000/api/classes/all'),
                fetch('http://localhost:5000/api/lecturers'),
                fetch('http://localhost:5000/api/classes/courses')
            ]);

            if (!classesResponse.ok) throw new Error('Failed to fetch classes');
            if (!lecturersResponse.ok) throw new Error('Failed to fetch lecturers');
            if (!coursesResponse.ok) throw new Error('Failed to fetch courses');

            const classesData = await classesResponse.json();
            const lecturersData = await lecturersResponse.json();
            const coursesData = await coursesResponse.json();

            setClasses(classesData.classes || []);
            setLecturers(lecturersData.lecturers || []);
            setCourses(coursesData.courses || []);
        } catch (error) {
            console.error('Error loading data:', error);
            setMessage('Error loading data: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateClass = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/classes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create class');
            }

            setMessage('✅ Class created successfully!');
            setShowCreateForm(false);
            setFormData({
                class_code: '',
                class_name: '',
                course_id: '',
                lecturer_id: '',
                scheduled_time: '',
                scheduled_day: '',
                venue: '',
                total_registered_students: '',
                faculty: ''
            });
            await loadData(); // Reload classes
        } catch (error) {
            setMessage('❌ Error creating class: ' + error.message);
        }
    };

    const handleAssignLecturer = async (classId, lecturerId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/classes/${classId}/assign-lecturer`, {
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

            setMessage('✅ Lecturer assigned successfully!');
            await loadData(); // Reload classes
        } catch (error) {
            setMessage('❌ Error assigning lecturer: ' + error.message);
        }
    };

    const handleRemoveLecturer = async (classId) => {
        try {
            const response = await fetch(`http://localhost:5000/api/classes/${classId}/remove-lecturer`, {
                method: 'PUT'
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to remove lecturer');
            }

            setMessage('✅ Lecturer removed successfully!');
            await loadData(); // Reload classes
        } catch (error) {
            setMessage('❌ Error removing lecturer: ' + error.message);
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
            </div>
        );
    }

    return (
        <div className="container-fluid mt-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>🏫 Classes Management</h3>
                <button 
                    className="btn btn-primary"
                    onClick={() => setShowCreateForm(true)}
                >
                    + Create New Class
                </button>
            </div>

            {message && (
                <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
                    {message}
                </div>
            )}

            {/* Create Class Form */}
            {showCreateForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Create New Class</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleCreateClass}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Class Code *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.class_code}
                                            onChange={(e) => setFormData({...formData, class_code: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Class Name *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.class_name}
                                            onChange={(e) => setFormData({...formData, class_name: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Course</label>
                                        <select 
                                            className="form-select" 
                                            value={formData.course_id}
                                            onChange={(e) => setFormData({...formData, course_id: e.target.value})}
                                        >
                                            <option value="">Select a course</option>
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
                                        <label className="form-label">Lecturer</label>
                                        <select 
                                            className="form-select" 
                                            value={formData.lecturer_id}
                                            onChange={(e) => setFormData({...formData, lecturer_id: e.target.value})}
                                        >
                                            <option value="">Select a lecturer</option>
                                            {lecturers.map(lecturer => (
                                                <option key={lecturer.id} value={lecturer.id}>
                                                    {lecturer.first_name} {lecturer.last_name} - {lecturer.faculty}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Scheduled Day</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            placeholder="e.g., Monday, Wednesday"
                                            value={formData.scheduled_day}
                                            onChange={(e) => setFormData({...formData, scheduled_day: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Scheduled Time</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            placeholder="e.g., 09:00-11:00"
                                            value={formData.scheduled_time}
                                            onChange={(e) => setFormData({...formData, scheduled_time: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="mb-3">
                                        <label className="form-label">Venue</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.venue}
                                            onChange={(e) => setFormData({...formData, venue: e.target.value})}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Total Students</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            value={formData.total_registered_students}
                                            onChange={(e) => setFormData({...formData, total_registered_students: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Faculty</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.faculty}
                                            onChange={(e) => setFormData({...formData, faculty: e.target.value})}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-success">
                                    Create Class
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

            {/* Classes List */}
            <div className="card">
                <div className="card-header">
                    <h5>All Classes</h5>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Class Code</th>
                                    <th>Class Name</th>
                                    <th>Course</th>
                                    <th>Assigned Lecturer</th>
                                    <th>Schedule</th>
                                    <th>Venue</th>
                                    <th>Students</th>
                                    <th>Faculty</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classes.map(cls => (
                                    <tr key={cls.id}>
                                        <td><strong>{cls.class_code}</strong></td>
                                        <td>{cls.class_name}</td>
                                        <td>
                                            {cls.course_code ? (
                                                <span>{cls.course_code} - {cls.course_name}</span>
                                            ) : (
                                                <span className="text-muted">No Course</span>
                                            )}
                                        </td>
                                        <td>
                                            {cls.lecturer_first_name ? (
                                                <div>
                                                    <span className="badge bg-success">
                                                        {cls.lecturer_first_name} {cls.lecturer_last_name}
                                                    </span>
                                                    <br/>
                                                    <small className="text-muted">{cls.lecturer_faculty}</small>
                                                </div>
                                            ) : (
                                                <span className="badge bg-warning">Not Assigned</span>
                                            )}
                                        </td>
                                        <td>
                                            {cls.scheduled_day && (
                                                <div>
                                                    <small>{cls.scheduled_day}</small>
                                                    <br/>
                                                    <small>{cls.scheduled_time}</small>
                                                </div>
                                            )}
                                        </td>
                                        <td>{cls.venue || 'N/A'}</td>
                                        <td>{cls.total_registered_students || 'N/A'}</td>
                                        <td>{cls.faculty || 'N/A'}</td>
                                        <td>
                                            <div className="btn-group btn-group-sm">
                                                {!cls.lecturer_id ? (
                                                    <select 
                                                        className="form-select form-select-sm"
                                                        onChange={(e) => {
                                                            if (e.target.value) {
                                                                handleAssignLecturer(cls.id, e.target.value);
                                                            }
                                                        }}
                                                    >
                                                        <option value="">Assign Lecturer</option>
                                                        {lecturers.map(lecturer => (
                                                            <option key={lecturer.id} value={lecturer.id}>
                                                                {lecturer.first_name} {lecturer.last_name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <button 
                                                        className="btn btn-outline-warning"
                                                        onClick={() => handleRemoveLecturer(cls.id)}
                                                    >
                                                        Remove Lecturer
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {classes.length === 0 && (
                                    <tr>
                                        <td colSpan="9" className="text-center py-4">
                                            <div className="alert alert-info">
                                                No classes found. Create your first class!
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClassesManagement;