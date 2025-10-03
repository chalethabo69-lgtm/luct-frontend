// src/components/programLeader/ProgramLeaderDashboard.js
import React, { useState, useEffect } from 'react';
import { authService } from '../../services/authService';

const ProgramLeaderDashboard = () => {
    const [activeModule, setActiveModule] = useState('dashboard');
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const user = authService.getCurrentUser();

    // Set initial module based on URL parameters or user role
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const moduleParam = urlParams.get('module');
        
        if (moduleParam) {
            setActiveModule(moduleParam);
        } else {
            // Default module based on role
            setActiveModule(user?.role === 'lecturer' ? 'classes' : 'dashboard');
        }
        
        loadDashboardStats();
    }, [user]);

    // Filter modules based on user role
    const getFilteredModules = () => {
        const allModules = [
            { id: 'dashboard', name: 'Dashboard', icon: '📊', roles: ['program_leader', 'principal_lecturer'] },
            { id: 'courses', name: 'Courses', icon: '📚', roles: ['program_leader', 'principal_lecturer'] },
            { id: 'reports', name: 'Reports', icon: '📋', roles: ['program_leader', 'principal_lecturer', 'lecturer'] },
            { id: 'monitoring', name: 'Monitoring', icon: '👁️', roles: ['program_leader', 'principal_lecturer', 'lecturer'] },
            { id: 'classes', name: 'Classes', icon: '🏫', roles: ['program_leader', 'principal_lecturer', 'lecturer'] },
            { id: 'lecturers', name: 'Lecturers', icon: '👨‍🏫', roles: ['program_leader', 'principal_lecturer'] },
            { id: 'rating', name: 'Rating', icon: '⭐', roles: ['program_leader', 'principal_lecturer', 'lecturer'] }
        ];

        return allModules.filter(module => 
            module.roles.includes(user?.role)
        );
    };

    const loadDashboardStats = async () => {
        try {
            setLoading(true);
            // Simulate API call for stats
            setTimeout(() => {
                setStats({
                    totalCourses: 12,
                    assignedLecturers: 8,
                    pendingReports: 5,
                    totalClasses: 15,
                    averageRating: 4.2
                });
                setLoading(false);
            }, 1000);
        } catch (error) {
            console.error('Error loading stats:', error);
            setLoading(false);
        }
    };

    const modules = getFilteredModules();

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
                        <div className="card-header bg-success text-white">
                            <h5 className="mb-0">
                                {user?.role === 'lecturer' ? 'Lecturer Dashboard' : 
                                 user?.role === 'principal_lecturer' ? 'Principal Lecturer Dashboard' : 
                                 'Program Leader Dashboard'}
                            </h5>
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
                    {activeModule === 'dashboard' && <DashboardModule stats={stats} user={user} />}
                    {activeModule === 'courses' && <CoursesModule user={user} />}
                    {activeModule === 'reports' && <ReportsModule user={user} />}
                    {activeModule === 'monitoring' && <MonitoringModule user={user} />}
                    {activeModule === 'classes' && <ClassesModule user={user} />}
                    {activeModule === 'lecturers' && <LecturersModule user={user} />}
                    {activeModule === 'rating' && <RatingModule user={user} />}
                </div>
            </div>
        </div>
    );
};

// Dashboard Module
const DashboardModule = ({ stats, user }) => (
    <div>
        <h3>📊 {user?.role === 'lecturer' ? 'My Dashboard' : 
                  user?.role === 'principal_lecturer' ? 'Principal Dashboard' : 
                  'Program Leader Dashboard'}</h3>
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
                        <h5>Assigned Lecturers</h5>
                        <h2>{stats.assignedLecturers}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-warning">
                    <div className="card-body text-center">
                        <h5>Pending Reports</h5>
                        <h2>{stats.pendingReports}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-info">
                    <div className="card-body text-center">
                        <h5>Total Classes</h5>
                        <h2>{stats.totalClasses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-dark">
                    <div className="card-body text-center">
                        <h5>Average Rating</h5>
                        <h2>{stats.averageRating}/5</h2>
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
                            <li className="list-group-item">New report submitted for CS101</li>
                            <li className="list-group-item">Lecturer assigned to MATH201</li>
                            <li className="list-group-item">New class created - BUS301</li>
                            <li className="list-group-item">Rating updated for Dr. Smith</li>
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
                            <button className="btn btn-primary">Add New Course</button>
                            <button className="btn btn-success">View Pending Reports</button>
                            <button className="btn btn-info">Monitor Classes</button>
                            <button className="btn btn-warning">Rate Lecturers</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Courses Module
const CoursesModule = ({ user }) => {
    const [courses, setCourses] = useState([]);
    const [showAddCourse, setShowAddCourse] = useState(false);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    useEffect(() => {
        // Simulate API call
        setCourses([
            { id: 1, code: 'CS101', name: 'Introduction to Programming', lecturer: 'Dr. Smith', status: 'Active' },
            { id: 2, code: 'MATH201', name: 'Advanced Mathematics', lecturer: 'Not Assigned', status: 'Pending' },
            { id: 3, code: 'BUS301', name: 'Business Management', lecturer: 'Prof. Johnson', status: 'Active' }
        ]);
    }, []);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📚 Courses Management</h3>
                {user?.role !== 'lecturer' && (
                    <button className="btn btn-primary" onClick={() => setShowAddCourse(true)}>
                        + Add Course
                    </button>
                )}
            </div>

            <div className="table-responsive">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Course Code</th>
                            <th>Course Name</th>
                            <th>Assigned Lecturer</th>
                            <th>Status</th>
                            {user?.role !== 'lecturer' && <th>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => (
                            <tr key={course.id}>
                                <td><strong>{course.code}</strong></td>
                                <td>{course.name}</td>
                                <td>
                                    <span className={course.lecturer === 'Not Assigned' ? 'text-warning' : 'text-success'}>
                                        {course.lecturer}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${course.status === 'Active' ? 'bg-success' : 'bg-warning'}`}>
                                        {course.status}
                                    </span>
                                </td>
                                {user?.role !== 'lecturer' && (
                                    <td>
                                        <button 
                                            className="btn btn-sm btn-outline-primary me-1"
                                            onClick={() => {
                                                setSelectedCourse(course);
                                                setShowAssignModal(true);
                                            }}
                                        >
                                            Assign Lecturer
                                        </button>
                                        <button className="btn btn-sm btn-outline-info me-1">
                                            View Modules
                                        </button>
                                        <button className="btn btn-sm btn-outline-danger">
                                            Delete
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Add Course Modal */}
            {showAddCourse && (
                <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Add New Course</h5>
                                <button type="button" className="btn-close" onClick={() => setShowAddCourse(false)}></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">Course Code</label>
                                        <input type="text" className="form-control" placeholder="e.g., CS101" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Course Name</label>
                                        <input type="text" className="form-control" placeholder="e.g., Introduction to Programming" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Description</label>
                                        <textarea className="form-control" rows="3"></textarea>
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAddCourse(false)}>
                                    Cancel
                                </button>
                                <button type="button" className="btn btn-primary">Add Course</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Assign Lecturer Modal */}
            {showAssignModal && selectedCourse && (
                <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Assign Lecturer to {selectedCourse.code}</h5>
                                <button type="button" className="btn-close" onClick={() => setShowAssignModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Select Lecturer</label>
                                    <select className="form-select">
                                        <option>Dr. John Smith</option>
                                        <option>Prof. Sarah Johnson</option>
                                        <option>Dr. Mike Brown</option>
                                        <option>Prof. Emily Davis</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowAssignModal(false)}>
                                    Cancel
                                </button>
                                <button type="button" className="btn btn-primary">Assign Lecturer</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Reports Module
const ReportsModule = ({ user }) => {
    const [reports, setReports] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);

    useEffect(() => {
        if (user?.role === 'lecturer') {
            // Load lecturer's own reports
            setReports([
                { id: 1, course: 'CS101', date: '2024-01-15', status: 'Submitted', students: 25 },
                { id: 2, course: 'MATH201', date: '2024-01-14', status: 'Draft', students: 30 }
            ]);
        } else {
            // Load all reports for program leaders/principal lecturers
            setReports([
                { id: 1, course: 'CS101', lecturer: 'Dr. Smith', date: '2024-01-15', status: 'Submitted' },
                { id: 2, course: 'MATH201', lecturer: 'Prof. Johnson', date: '2024-01-14', status: 'Pending Review' }
            ]);
        }
    }, [user]);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📋 {user?.role === 'lecturer' ? 'My Reports' : 'Lecture Reports'}</h3>
                {user?.role === 'lecturer' && (
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowCreateForm(true)}
                    >
                        + Create Report
                    </button>
                )}
            </div>

            {/* Create Report Form for Lecturers */}
            {showCreateForm && user?.role === 'lecturer' && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Create New Report</h5>
                    </div>
                    <div className="card-body">
                        <form>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Class</label>
                                        <select className="form-select">
                                            <option>CS101 - Introduction to Programming</option>
                                            <option>MATH201 - Advanced Mathematics</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Date</label>
                                        <input type="date" className="form-control" />
                                    </div>
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Topic Taught</label>
                                <textarea className="form-control" rows="3"></textarea>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="button" className="btn btn-primary">Save Draft</button>
                                <button type="button" className="btn btn-success">Submit Report</button>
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

            {/* Reports Table */}
            <div className="table-responsive">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            {user?.role !== 'lecturer' && <th>Lecturer</th>}
                            <th>Course</th>
                            <th>Date</th>
                            <th>Status</th>
                            {user?.role === 'lecturer' && <th>Students</th>}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map(report => (
                            <tr key={report.id}>
                                {user?.role !== 'lecturer' && <td>{report.lecturer}</td>}
                                <td><strong>{report.course}</strong></td>
                                <td>{report.date}</td>
                                <td>
                                    <span className={`badge ${
                                        report.status === 'Submitted' ? 'bg-success' : 
                                        report.status === 'Pending Review' ? 'bg-warning' : 'bg-secondary'
                                    }`}>
                                        {report.status}
                                    </span>
                                </td>
                                {user?.role === 'lecturer' && <td>{report.students}</td>}
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-1">
                                        View
                                    </button>
                                    {user?.role === 'lecturer' && report.status === 'Draft' && (
                                        <button className="btn btn-sm btn-outline-success me-1">
                                            Submit
                                        </button>
                                    )}
                                    {user?.role !== 'lecturer' && (
                                        <button className="btn btn-sm btn-outline-warning">
                                            Review
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Monitoring Module
const MonitoringModule = ({ user }) => {
    const [monitoringData, setMonitoringData] = useState([]);

    useEffect(() => {
        // Simulate API call
        setMonitoringData([
            { id: 1, class: 'CS101-LEC1', lecturer: 'Dr. Smith', attendance: '85%', progress: 'Good' },
            { id: 2, class: 'MATH201-LAB1', lecturer: 'Prof. Johnson', attendance: '92%', progress: 'Excellent' },
            { id: 3, class: 'BUS301-SEM1', lecturer: 'Dr. Brown', attendance: '78%', progress: 'Needs Attention' }
        ]);
    }, []);

    return (
        <div>
            <h3>👁️ Class Monitoring</h3>
            
            <div className="row mt-4">
                {monitoringData.map(item => (
                    <div key={item.id} className="col-md-4 mb-3">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{item.class}</h5>
                                <p className="card-text">
                                    <strong>Lecturer:</strong> {item.lecturer}<br/>
                                    <strong>Attendance:</strong> 
                                    <span className={item.attendance > '80%' ? 'text-success' : 'text-warning'}>
                                        {item.attendance}
                                    </span><br/>
                                    <strong>Progress:</strong> 
                                    <span className={`badge ${
                                        item.progress === 'Excellent' ? 'bg-success' : 
                                        item.progress === 'Good' ? 'bg-info' : 'bg-warning'
                                    }`}>
                                        {item.progress}
                                    </span>
                                </p>
                                <button className="btn btn-sm btn-outline-primary">View Details</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card mt-4">
                <div className="card-header">
                    <h5>Real-time Monitoring Dashboard</h5>
                </div>
                <div className="card-body">
                    <div className="row text-center">
                        <div className="col-md-3">
                            <div className="border rounded p-3">
                                <h4>12</h4>
                                <p>Active Classes</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="border rounded p-3">
                                <h4>87%</h4>
                                <p>Average Attendance</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="border rounded p-3">
                                <h4>3</h4>
                                <p>Need Attention</p>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="border rounded p-3">
                                <h4>15</h4>
                                <p>Total Reports</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Classes Module
const ClassesModule = ({ user }) => {
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        // Simulate API call
        if (user?.role === 'lecturer') {
            // Lecturer's assigned classes
            setClasses([
                { id: 1, code: 'CS101-LEC1', course: 'Introduction to Programming', schedule: 'Mon 10:00 AM', students: 25 },
                { id: 2, code: 'MATH201-LAB1', course: 'Advanced Mathematics', schedule: 'Tue 2:00 PM', students: 30 }
            ]);
        } else {
            // All classes for program leaders/principal lecturers
            setClasses([
                { id: 1, code: 'CS101-LEC1', course: 'Introduction to Programming', lecturer: 'Dr. Smith', schedule: 'Mon 10:00 AM' },
                { id: 2, code: 'MATH201-LAB1', course: 'Advanced Mathematics', lecturer: 'Prof. Johnson', schedule: 'Tue 2:00 PM' },
                { id: 3, code: 'BUS301-SEM1', course: 'Business Management', lecturer: 'Dr. Brown', schedule: 'Wed 11:00 AM' }
            ]);
        }
    }, [user]);

    return (
        <div>
            <h3>🏫 {user?.role === 'lecturer' ? 'My Classes' : 'Classes Management'}</h3>
            
            <div className="table-responsive mt-4">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Class Code</th>
                            <th>Course</th>
                            {user?.role !== 'lecturer' && <th>Lecturer</th>}
                            <th>Schedule</th>
                            {user?.role === 'lecturer' && <th>Students</th>}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classes.map(cls => (
                            <tr key={cls.id}>
                                <td><strong>{cls.code}</strong></td>
                                <td>{cls.course}</td>
                                {user?.role !== 'lecturer' && <td>{cls.lecturer}</td>}
                                <td>{cls.schedule}</td>
                                {user?.role === 'lecturer' && <td>{cls.students}</td>}
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-1">
                                        View Details
                                    </button>
                                    {user?.role !== 'lecturer' && (
                                        <button className="btn btn-sm btn-outline-info me-1">
                                            Edit Schedule
                                        </button>
                                    )}
                                    <button className="btn btn-sm btn-outline-warning">
                                        Monitor
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Lecturers Module
const LecturersModule = ({ user }) => {
    const [lecturers, setLecturers] = useState([]);

    useEffect(() => {
        // Simulate API call
        setLecturers([
            { id: 1, name: 'Dr. John Smith', email: 'john.smith@university.edu', faculty: 'FICT', courses: 3, rating: 4.5 },
            { id: 2, name: 'Prof. Sarah Johnson', email: 'sarah.johnson@university.edu', faculty: 'FOB', courses: 2, rating: 4.2 },
            { id: 3, name: 'Dr. Mike Brown', email: 'mike.brown@university.edu', faculty: 'FENG', courses: 4, rating: 4.8 }
        ]);
    }, []);

    return (
        <div>
            <h3>👨‍🏫 Lecturers Management</h3>
            
            <div className="table-responsive mt-4">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Faculty</th>
                            <th>Courses</th>
                            <th>Rating</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lecturers.map(lecturer => (
                            <tr key={lecturer.id}>
                                <td><strong>{lecturer.name}</strong></td>
                                <td>{lecturer.email}</td>
                                <td>
                                    <span className="badge bg-secondary">{lecturer.faculty}</span>
                                </td>
                                <td>{lecturer.courses}</td>
                                <td>
                                    <span className="badge bg-warning">{lecturer.rating}/5</span>
                                </td>
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-1">
                                        View Profile
                                    </button>
                                    <button className="btn btn-sm btn-outline-success me-1">
                                        Assign Course
                                    </button>
                                    <button className="btn btn-sm btn-outline-info">
                                        Performance
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Rating Module
const RatingModule = ({ user }) => {
    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        // Simulate API call
        if (user?.role === 'lecturer') {
            // Lecturer's own ratings
            setRatings([
                { id: 1, course: 'CS101', rating: 4.5, students: 45, date: '2024-01-15' },
                { id: 2, course: 'MATH201', rating: 4.2, students: 38, date: '2024-01-14' }
            ]);
        } else {
            // All ratings for program leaders/principal lecturers
            setRatings([
                { id: 1, lecturer: 'Dr. John Smith', course: 'CS101', rating: 4.5, students: 45, date: '2024-01-15' },
                { id: 2, lecturer: 'Prof. Sarah Johnson', course: 'MATH201', rating: 4.2, students: 38, date: '2024-01-14' },
                { id: 3, lecturer: 'Dr. Mike Brown', course: 'BUS301', rating: 4.8, students: 52, date: '2024-01-13' }
            ]);
        }
    }, [user]);

    return (
        <div>
            <h3>⭐ {user?.role === 'lecturer' ? 'My Ratings' : 'Lecturer Ratings & Performance'}</h3>
            
            <div className="row mt-4">
                {ratings.map(item => (
                    <div key={item.id} className="col-md-6 mb-3">
                        <div className="card">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div>
                                        <h5 className="card-title">
                                            {user?.role === 'lecturer' ? item.course : item.lecturer}
                                        </h5>
                                        <p className="card-text">
                                            {user?.role !== 'lecturer' && (
                                                <>
                                                    <strong>Course:</strong> {item.course}<br/>
                                                </>
                                            )}
                                            <strong>Students:</strong> {item.students}<br/>
                                            <strong>Last Rated:</strong> {item.date}
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <div className="display-6 text-warning">{item.rating}</div>
                                        <div className="text-muted">/5.0</div>
                                    </div>
                                </div>
                                <div className="mt-3">
                                    <div className="progress mb-2">
                                        <div className="progress-bar bg-warning" style={{width: `${(item.rating/5)*100}%`}}></div>
                                    </div>
                                    <button className="btn btn-sm btn-outline-primary me-1">
                                        View Details
                                    </button>
                                    {user?.role !== 'lecturer' && (
                                        <button className="btn btn-sm btn-outline-success">
                                            Update Rating
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card mt-4">
                <div className="card-header">
                    <h5>Rating Statistics</h5>
                </div>
                <div className="card-body">
                    <div className="row text-center">
                        <div className="col-md-4">
                            <h3>4.5</h3>
                            <p>Average Rating</p>
                        </div>
                        <div className="col-md-4">
                            <h3>12</h3>
                            <p>Rated Lecturers</p>
                        </div>
                        <div className="col-md-4">
                            <h3>135</h3>
                            <p>Total Ratings</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProgramLeaderDashboard;