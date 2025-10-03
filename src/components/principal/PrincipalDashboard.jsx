// src/components/principal/PrincipalDashboard.js
import React, { useState, useEffect } from 'react';
import { principalService } from '../../services/principalService';
import { authService } from '../../services/authService';

const PrincipalDashboard = () => {
    const [activeModule, setActiveModule] = useState('dashboard');
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const user = authService.getCurrentUser();

    useEffect(() => {
        loadDashboardStats();
    }, []);

    const modules = [
        { id: 'dashboard', name: 'Dashboard', icon: '📊' },
        { id: 'courses', name: 'Courses', icon: '📚' },
        { id: 'classes', name: 'Classes', icon: '🏫' },
        { id: 'reports', name: 'Reports', icon: '📋' },
        { id: 'monitoring', name: 'Monitoring', icon: '👁️' },
        { id: 'ratings', name: 'Ratings', icon: '⭐' }
    ];

    // In your PrincipalDashboard.js - update the loadDashboardStats function
const loadDashboardStats = async () => {
    try {
        setLoading(true);
        const [dashboardStats, courses, classes, reports, lecturers] = await Promise.all([
            principalService.getDashboardStats(),
            principalService.getAllCourses(),
            principalService.getAllClasses(),
            principalService.getAllReports(),
            principalService.getAllLecturers()
        ]);

        console.log('📊 Dashboard data loaded successfully:', {
            courses: courses.length,
            classes: classes.length,
            reports: reports.length,
            lecturers: lecturers.length
        });

        setStats({
            ...dashboardStats,
            totalCourses: courses.length,
            totalClasses: classes.length,
            totalReports: reports.length,
            totalLecturers: lecturers.length,
            assignedClasses: classes.filter(c => c.lecturer_id).length,
            unassignedClasses: classes.filter(c => !c.lecturer_id).length
        });
    } catch (error) {
        console.error('❌ Error loading dashboard stats:', error);
        // Set default stats to prevent UI crashes
        setStats({
            totalCourses: 0,
            totalClasses: 0,
            totalReports: 0,
            totalLecturers: 0,
            assignedClasses: 0,
            unassignedClasses: 0
        });
    } finally {
        setLoading(false);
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
            <div className="row">
                {/* Sidebar Navigation */}
                <div className="col-md-3">
                    <div className="card">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Principal Dashboard</h5>
                            <small className="opacity-75">{user?.faculty}</small>
                        </div>
                        <div className="card-body p-0">
                            <div className="list-group list-group-flush">
                                {modules.map(module => (
                                    <button
                                        key={module.id}
                                        className={`list-group-item list-group-item-action d-flex align-items-center ${
                                            activeModule === module.id ? 'active' : ''
                                        }`}
                                        onClick={() => setActiveModule(module.id)}
                                    >
                                        <span className="me-2">{module.icon}</span>
                                        {module.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="col-md-9">
                    {activeModule === 'dashboard' && <DashboardModule stats={stats} />}
                    {activeModule === 'courses' && <CoursesModule />}
                    {activeModule === 'classes' && <ClassesManagementModule />}
                    {activeModule === 'reports' && <ReportsModule />}
                    {activeModule === 'monitoring' && <MonitoringModule />}
                    {activeModule === 'ratings' && <RatingsModule />}
                </div>
            </div>
        </div>
    );
};

// Dashboard Module
const DashboardModule = ({ stats }) => (
    <div>
        <h3>📊 Principal Lecturer Dashboard</h3>
        <div className="row mt-4">
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-primary">
                    <div className="card-body text-center">
                        <h5>Total Courses</h5>
                        <h2>{stats.totalCourses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-success">
                    <div className="card-body text-center">
                        <h5>Total Classes</h5>
                        <h2>{stats.totalClasses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-info">
                    <div className="card-body text-center">
                        <h5>Assigned Classes</h5>
                        <h2>{stats.assignedClasses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-warning">
                    <div className="card-body text-center">
                        <h5>Unassigned Classes</h5>
                        <h2>{stats.unassignedClasses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-dark">
                    <div className="card-body text-center">
                        <h5>Total Lecturers</h5>
                        <h2>{stats.totalLecturers}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-secondary">
                    <div className="card-body text-center">
                        <h5>Total Reports</h5>
                        <h2>{stats.totalReports}</h2>
                    </div>
                </div>
            </div>
        </div>

        <div className="row mt-4">
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">
                        <h5>Recent Activities</h5>
                    </div>
                    <div className="card-body">
                        <ul className="list-group">
                            <li className="list-group-item">New class created - CS101</li>
                            <li className="list-group-item">Lecturer assigned to MATH201</li>
                            <li className="list-group-item">New report submitted by Dr. Smith</li>
                            <li className="list-group-item">Student ratings received for BUS301</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="col-md-6">
                <div className="card">
                    <div className="card-header">
                        <h5>Quick Actions</h5>
                    </div>
                    <div className="card-body">
                        <div className="d-grid gap-2">
                            <button className="btn btn-primary">Manage Classes</button>
                            <button className="btn btn-success">View Reports</button>
                            <button className="btn btn-info">Monitor Ratings</button>
                            <button className="btn btn-warning">Assign Lecturers</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Courses Module
const CoursesModule = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = async () => {
        try {
            const data = await principalService.getAllCourses();
            setCourses(data);
        } catch (error) {
            console.error('Error loading courses:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading courses...</div>;

    return (
        <div>
            <h3>📚 All Courses</h3>
            <div className="table-responsive mt-4">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Course Name</th>
                            <th>Program</th>
                            <th>Faculty</th>
                            <th>Credits</th>
                            <th>Semester</th>
                            <th>Assigned Lecturer</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => (
                            <tr key={course.id}>
                                <td><strong>{course.course_code}</strong></td>
                                <td>{course.course_name}</td>
                                <td>{course.program_name || 'N/A'}</td>
                                <td>{course.faculty_name || 'N/A'}</td>
                                <td>{course.credits || 'N/A'}</td>
                                <td>{course.semester || 'N/A'}</td>
                                <td>
                                    {course.lecturer_first_name ? (
                                        <span className="badge bg-success">
                                            {course.lecturer_first_name} {course.lecturer_last_name}
                                        </span>
                                    ) : (
                                        <span className="badge bg-warning">Not Assigned</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {courses.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center py-4">
                                    <div className="alert alert-info">
                                        No courses found in the system.
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Classes Management Module
const ClassesManagementModule = () => {
    const [classes, setClasses] = useState([]);
    const [lecturers, setLecturers] = useState([]);
    const [courses, setCourses] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [showAssignForm, setShowAssignForm] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null);
    const [loading, setLoading] = useState(true);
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
            const [classesData, lecturersData, coursesData] = await Promise.all([
                principalService.getAllClasses(),
                principalService.getAllLecturers(),
                principalService.getCoursesForClasses()
            ]);
            setClasses(classesData);
            setLecturers(lecturersData);
            setCourses(coursesData);
        } catch (error) {
            console.error('Error loading data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateClass = async (e) => {
        e.preventDefault();
        try {
            await principalService.createClass(formData);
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
            await loadData();
        } catch (error) {
            console.error('Error creating class:', error);
        }
    };

    const handleAssignLecturer = async (classId, lecturerId) => {
        try {
            await principalService.assignLecturerToClass(classId, lecturerId);
            await loadData();
            setShowAssignForm(false);
        } catch (error) {
            console.error('Error assigning lecturer:', error);
        }
    };

    const handleRemoveLecturer = async (classId) => {
        try {
            await principalService.removeLecturerFromClass(classId);
            await loadData();
        } catch (error) {
            console.error('Error removing lecturer:', error);
        }
    };

    if (loading) return <div>Loading classes...</div>;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>🏫 Classes Management</h3>
                <button 
                    className="btn btn-primary"
                    onClick={() => setShowCreateForm(true)}
                >
                    + Create New Class
                </button>
            </div>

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

            {/* Assign Lecturer Form */}
            {showAssignForm && selectedClass && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Assign Lecturer to {selectedClass.class_name}</h5>
                    </div>
                    <div className="card-body">
                        <div className="mb-3">
                            <label className="form-label">Select Lecturer</label>
                            <select 
                                className="form-select" 
                                id="lecturerSelect"
                            >
                                <option value="">Select a lecturer</option>
                                {lecturers.map(lecturer => (
                                    <option key={lecturer.id} value={lecturer.id}>
                                        {lecturer.first_name} {lecturer.last_name} - {lecturer.faculty}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="d-flex gap-2">
                            <button 
                                className="btn btn-success"
                                onClick={() => {
                                    const lecturerId = document.getElementById('lecturerSelect').value;
                                    if (lecturerId) {
                                        handleAssignLecturer(selectedClass.id, lecturerId);
                                    }
                                }}
                            >
                                Assign Lecturer
                            </button>
                            <button 
                                className="btn btn-secondary" 
                                onClick={() => setShowAssignForm(false)}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Classes List */}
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
                                <td>
                                    <div className="btn-group btn-group-sm">
                                        {!cls.lecturer_id ? (
                                            <button 
                                                className="btn btn-outline-primary"
                                                onClick={() => {
                                                    setSelectedClass(cls);
                                                    setShowAssignForm(true);
                                                }}
                                            >
                                                Assign Lecturer
                                            </button>
                                        ) : (
                                            <button 
                                                className="btn btn-outline-warning"
                                                onClick={() => handleRemoveLecturer(cls.id)}
                                            >
                                                Remove Lecturer
                                            </button>
                                        )}
                                        <button className="btn btn-outline-info">
                                            Edit
                                        </button>
                                        <button className="btn btn-outline-danger">
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {classes.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center py-4">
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
    );
};

// Reports Module with fallback handling
const ReportsModule = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedReport, setSelectedReport] = useState(null);
    const [feedback, setFeedback] = useState('');
    const [message, setMessage] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {
        try {
            // Try to get reports with feedback data
            const data = await principalService.getReportsWithFeedback();
            setReports(data);
        } catch (error) {
            console.error('Error loading reports:', error);
            // If that fails, try basic reports
            try {
                const basicData = await principalService.getAllReports();
                setReports(basicData);
                setMessage('⚠️ Using basic reports data. Some features may be limited.');
            } catch (fallbackError) {
                console.error('Error loading basic reports:', fallbackError);
                setMessage('❌ Error loading reports. Please try again later.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleAddFeedback = async (reportId) => {
        if (!feedback.trim()) {
            setMessage('Please enter feedback before submitting.');
            return;
        }
        
        setSubmitting(true);
        setMessage('');
        
        try {
            const result = await principalService.addFeedbackToReport(reportId, feedback);
            setMessage('✅ ' + result.message);
            setFeedback('');
            setSelectedReport(null);
            
            // Reload reports to show updated feedback
            setTimeout(() => {
                loadReports();
            }, 1000);
            
        } catch (error) {
            console.error('Error adding feedback:', error);
            setMessage('❌ Error submitting feedback: ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    // Check if report has existing feedback
    const hasFeedback = (report) => {
        return report.principal_feedback || report.has_principal_feedback;
    };

    // Get feedback text for display
    const getFeedbackText = (report) => {
        return report.principal_feedback || (hasFeedback(report) ? 'Feedback Given' : '');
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
        <div>
            <h3>📋 All Lecture Reports</h3>
            <p className="text-muted">View and provide feedback on lecture reports</p>
            
            {message && (
                <div className={`alert ${
                    message.includes('✅') ? 'alert-success' : 
                    message.includes('⚠️') ? 'alert-warning' : 
                    'alert-danger'
                } mt-3`}>
                    {message}
                </div>
            )}
            
            <div className="table-responsive mt-4">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Class</th>
                            <th>Course</th>
                            <th>Lecturer</th>
                            <th>Students</th>
                            <th>Rating</th>
                            <th>Topic</th>
                            <th>Feedback</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map(report => (
                            <tr key={report.id}>
                                <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                <td><strong>{report.class_name}</strong></td>
                                <td>{report.course_code}</td>
                                <td>
                                    {report.lecturer_first_name ? 
                                        `${report.lecturer_first_name} ${report.lecturer_last_name}` : 
                                        'Unknown Lecturer'
                                    }
                                </td>
                                <td>{report.actual_students_present}</td>
                                <td>
                                    {report.average_rating ? (
                                        <>
                                            <span className={`badge ${
                                                parseFloat(report.average_rating) >= 4 ? 'bg-success' :
                                                parseFloat(report.average_rating) >= 3 ? 'bg-warning' : 'bg-danger'
                                            }`}>
                                                {parseFloat(report.average_rating).toFixed(1)}/5
                                            </span>
                                            <br/>
                                            <small>({report.total_ratings || 0} ratings)</small>
                                        </>
                                    ) : (
                                        <span className="badge bg-secondary">No ratings</span>
                                    )}
                                </td>
                                <td>
                                    <small title={report.topic_taught}>
                                        {report.topic_taught?.substring(0, 30)}...
                                    </small>
                                </td>
                                <td>
                                    {hasFeedback(report) ? (
                                        <div>
                                            <span className="badge bg-info">Feedback Given</span>
                                            {getFeedbackText(report) && typeof getFeedbackText(report) === 'string' && (
                                                <br/>
                                            )}
                                            <small>{getFeedbackText(report)}</small>
                                        </div>
                                    ) : (
                                        <span className="badge bg-warning">Pending</span>
                                    )}
                                </td>
                                <td>
                                    <button 
                                        className="btn btn-sm btn-outline-info"
                                        onClick={() => {
                                            setSelectedReport(report);
                                            setFeedback(getFeedbackText(report) || '');
                                            setMessage('');
                                        }}
                                    >
                                        {hasFeedback(report) ? 'Edit Feedback' : 'Add Feedback'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {reports.length === 0 && (
                            <tr>
                                <td colSpan="9" className="text-center py-4">
                                    <div className="alert alert-info">
                                        No reports found in the system.
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Feedback Modal */}
            {selectedReport && (
                <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog modal-lg">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    {hasFeedback(selectedReport) ? 'Edit' : 'Add'} Feedback for {selectedReport.class_name}
                                </h5>
                                <button 
                                    type="button" 
                                    className="btn-close" 
                                    onClick={() => {
                                        setSelectedReport(null);
                                        setFeedback('');
                                        setMessage('');
                                    }}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <strong>Class:</strong> {selectedReport.class_name} ({selectedReport.class_code})
                                    </div>
                                    <div className="col-md-6">
                                        <strong>Course:</strong> {selectedReport.course_code} - {selectedReport.course_name}
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <strong>Lecturer:</strong> {selectedReport.lecturer_first_name} {selectedReport.lecturer_last_name}
                                    </div>
                                    <div className="col-md-6">
                                        <strong>Date:</strong> {new Date(selectedReport.date_of_lecture).toLocaleDateString()}
                                    </div>
                                </div>
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <strong>Students Present:</strong> {selectedReport.actual_students_present}
                                    </div>
                                    <div className="col-md-6">
                                        <strong>Average Rating:</strong> 
                                        {selectedReport.average_rating ? (
                                            <span className={`badge ms-1 ${
                                                parseFloat(selectedReport.average_rating) >= 4 ? 'bg-success' :
                                                parseFloat(selectedReport.average_rating) >= 3 ? 'bg-warning' : 'bg-danger'
                                            }`}>
                                                {parseFloat(selectedReport.average_rating).toFixed(1)}/5
                                            </span>
                                        ) : (
                                            <span className="badge bg-secondary ms-1">No ratings</span>
                                        )}
                                    </div>
                                </div>
                                
                                <div className="mb-3">
                                    <label className="form-label">
                                        <strong>Topic Taught:</strong>
                                    </label>
                                    <div className="border p-2 bg-light rounded">
                                        {selectedReport.topic_taught || 'No topic specified'}
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">
                                        <strong>Your Feedback for Program Leader *</strong>
                                    </label>
                                    <textarea 
                                        className="form-control" 
                                        rows="6"
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                        placeholder="Provide constructive feedback about this lecture report. This will be visible to the program leader..."
                                        required
                                    ></textarea>
                                    <div className="form-text">
                                        Provide feedback on teaching quality, student engagement, or any recommendations.
                                    </div>
                                </div>

                                {message && (
                                    <div className={`alert ${
                                        message.includes('✅') ? 'alert-success' : 
                                        message.includes('⚠️') ? 'alert-warning' : 
                                        'alert-danger'
                                    }`}>
                                        {message}
                                    </div>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button 
                                    type="button" 
                                    className="btn btn-primary"
                                    onClick={() => handleAddFeedback(selectedReport.id)}
                                    disabled={submitting || !feedback.trim()}
                                >
                                    {submitting ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                            Submitting...
                                        </>
                                    ) : (
                                        hasFeedback(selectedReport) ? 'Update Feedback' : 'Submit Feedback'
                                    )}
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary" 
                                    onClick={() => {
                                        setSelectedReport(null);
                                        setFeedback('');
                                        setMessage('');
                                    }}
                                    disabled={submitting}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
// Enhanced Monitoring Module
const MonitoringModule = () => {
    const [monitoringData, setMonitoringData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMonitoringData();
    }, []);

    const loadMonitoringData = async () => {
        try {
            const data = await principalService.getMonitoringData();
            setMonitoringData(data);
        } catch (error) {
            console.error('Error loading monitoring data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading monitoring data...</div>;

    return (
        <div>
            <h3>👁️ Class Performance Monitoring</h3>
            <p className="text-muted">Overview of all classes under your faculty with performance metrics</p>
            
            <div className="row mt-4">
                {monitoringData.map(item => (
                    <div key={item.class_code} className="col-md-6 mb-4">
                        <div className="card h-100">
                            <div className="card-header d-flex justify-content-between align-items-center">
                                <h5 className="card-title mb-0">{item.class_name}</h5>
                                <span className="badge bg-primary">{item.class_code}</span>
                            </div>
                            <div className="card-body">
                                <p className="card-text">
                                    <strong>Course:</strong> {item.course_code} - {item.course_name}<br/>
                                    <strong>Total Lectures Conducted:</strong> {item.total_lectures}<br/>
                                    <strong>Student Engagement:</strong> 
                                    <span className={`badge ms-1 ${
                                        parseFloat(item.average_rating) >= 4 ? 'bg-success' :
                                        parseFloat(item.average_rating) >= 3 ? 'bg-warning' : 'bg-danger'
                                    }`}>
                                        {parseFloat(item.average_rating).toFixed(1)}/5
                                    </span><br/>
                                    <strong>Total Student Ratings:</strong> {item.total_ratings}<br/>
                                    <strong>Last Lecture:</strong> {item.last_lecture_date ? 
                                        new Date(item.last_lecture_date).toLocaleDateString() : 'No lectures recorded'}
                                </p>
                                
                                <div className="mb-3">
                                    <div className="d-flex justify-content-between mb-1">
                                        <small>Student Satisfaction</small>
                                        <small>{parseFloat(item.average_rating).toFixed(1)}/5</small>
                                    </div>
                                    <div className="progress" style={{height: '10px'}}>
                                        <div 
                                            className={`progress-bar ${
                                                parseFloat(item.average_rating) >= 4 ? 'bg-success' :
                                                parseFloat(item.average_rating) >= 3 ? 'bg-warning' : 'bg-danger'
                                            }`} 
                                            style={{width: `${(parseFloat(item.average_rating)/5)*100}%`}}
                                        ></div>
                                    </div>
                                </div>
                                
                                <div className="mt-3">
                                    <button className="btn btn-sm btn-outline-primary me-2">
                                        View Detailed Report
                                    </button>
                                    <button className="btn btn-sm btn-outline-info">
                                        Contact Lecturer
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {monitoringData.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info text-center">
                            <h5>No monitoring data available</h5>
                            <p>Start by having lecturers create reports and students rate the lectures.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Enhanced Ratings Module
const RatingsModule = () => {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRatings();
    }, []);

    const loadRatings = async () => {
        try {
            // Use the lecturer ratings endpoint which includes all ratings
            const response = await fetch('http://localhost:5000/api/lecturer/ratings');
            if (!response.ok) throw new Error('Failed to fetch ratings');
            
            const data = await response.json();
            setRatings(data.ratings || []);
        } catch (error) {
            console.error('Error loading ratings:', error);
        } finally {
            setLoading(false);
        }
    };
    if (loading) return <div>Loading ratings...</div>;

    return (
        <div>
            <h3>⭐ Student Ratings & Feedback Analysis</h3>
            <p className="text-muted">Detailed student feedback and ratings for all lectures</p>
            
            {/* Filter Controls */}
            <div className="row mb-4">
                <div className="col-md-6">
                    <div className="btn-group" role="group">
                        <button 
                            type="button" 
                            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setFilter('all')}
                        >
                            All Ratings ({ratings.length})
                        </button>
                        <button 
                            type="button" 
                            className={`btn ${filter === 'high' ? 'btn-success' : 'btn-outline-success'}`}
                            onClick={() => setFilter('high')}
                        >
                            High Ratings (4+)
                        </button>
                        <button 
                            type="button" 
                            className={`btn ${filter === 'low' ? 'btn-danger' : 'btn-outline-danger'}`}
                            onClick={() => setFilter('low')}
                        >
                            Low Ratings (≤2)
                        </button>
                    </div>
                </div>
                <div className="col-md-6 text-end">
                    <div className="text-muted">
                        Average Rating: <strong>
                            {(ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(1)}/5.0
                        </strong>
                    </div>
                </div>
            </div>

            <div className="row">
                {filteredRatings.map(rating => (
                    <div key={`${rating.report_id}-${rating.rated_at}`} className="col-md-6 mb-3">
                        <div className="card h-100">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                    <div>
                                        <h6 className="card-title mb-1">{rating.class_name}</h6>
                                        <p className="card-text mb-1">
                                            <small className="text-muted">
                                                {rating.course_code} • {new Date(rating.date_of_lecture).toLocaleDateString()}
                                            </small>
                                        </p>
                                        <p className="card-text mb-0">
                                            <small>
                                                <strong>Lecturer:</strong> {rating.lecturer_first_name} {rating.lecturer_last_name}
                                            </small>
                                        </p>
                                    </div>
                                    <div className="text-end">
                                        <div className={`badge ${
                                            rating.rating >= 4 ? 'bg-success' :
                                            rating.rating >= 3 ? 'bg-warning' : 'bg-danger'
                                        }`}>
                                            {rating.rating}.0
                                        </div>
                                    </div>
                                </div>
                                
                                <StarRating rating={rating.rating} />
                                
                                {rating.student_feedback && (
                                    <div className="mt-3">
                                        <strong>Student Feedback:</strong>
                                        <div className="border-start border-3 border-info ps-3 mt-1">
                                            <p className="mb-1" style={{fontSize: '0.9em', fontStyle: 'italic'}}>
                                                "{rating.student_feedback}"
                                            </p>
                                        </div>
                                    </div>
                                )}
                                
                                {rating.principal_feedback && (
                                    <div className="mt-2">
                                        <strong>Your Feedback:</strong>
                                        <div className="border-start border-3 border-primary ps-3 mt-1">
                                            <p className="mb-1 text-primary" style={{fontSize: '0.9em'}}>
                                                "{rating.principal_feedback}"
                                            </p>
                                        </div>
                                    </div>
                                )}
                                
                                <div className="mt-3">
                                    <small className="text-muted">
                                        Rated on: {new Date(rating.rated_at).toLocaleDateString()}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                
                {filteredRatings.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info text-center">
                            <h5>No ratings found</h5>
                            <p>
                                {filter === 'all' 
                                    ? 'No student ratings available yet.' 
                                    : `No ${filter} ratings found with the current filter.`
                                }
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
export default PrincipalDashboard;