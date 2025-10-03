// src/components/lecturer/LecturerDashboard.js
import React, { useState, useEffect } from 'react';
import { lecturerService } from '../../services/lecturerServices';
import { authService } from '../../services/authService';

const LecturerDashboard = () => {
    const [activeModule, setActiveModule] = useState('dashboard');
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const user = authService.getCurrentUser();

    useEffect(() => {
        loadDashboardStats();
    }, []);

    const modules = [
        { id: 'dashboard', name: 'Dashboard', icon: '📊' },
        { id: 'classes', name: 'My Classes', icon: '🏫' },
        { id: 'reports', name: 'Reports', icon: '📋' },
        { id: 'monitoring', name: 'Monitoring', icon: '👁️' },
        { id: 'ratings', name: 'Ratings', icon: '⭐' },
        { id: 'profile', name: 'Profile', icon: '👤' }
    ];

    const loadDashboardStats = async () => {
        try {
            setLoading(true);
            const [classes, reports, monitoring, ratings] = await Promise.all([
                lecturerService.getMyClasses(),
                lecturerService.getMyReports(),
                lecturerService.getMonitoringData(),
                lecturerService.getMyRatings()
            ]);

            setStats({
                totalClasses: classes.length,
                totalReports: reports.length,
                submittedReports: reports.filter(r => r.status === 'submitted').length,
                averageRating: monitoring.length > 0 ? 
                    (monitoring.reduce((sum, item) => sum + parseFloat(item.average_rating), 0) / monitoring.length).toFixed(1) : 0,
                totalRatings: ratings.length
            });
        } catch (error) {
            console.error('Error loading stats:', error);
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
                            <h5 className="mb-0">Lecturer Dashboard</h5>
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
                    {activeModule === 'classes' && <ClassesModule />}
                    {activeModule === 'reports' && <ReportsModule />}
                    {activeModule === 'monitoring' && <MonitoringModule />}
                    {activeModule === 'ratings' && <RatingsModule />}
                    {activeModule === 'profile' && <ProfileModule user={user} />}
                </div>
            </div>
        </div>
    );
};

// Dashboard Module
const DashboardModule = ({ stats }) => (
    <div>
        <h3>📊 Lecturer Dashboard</h3>
        <div className="row mt-4">
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-primary">
                    <div className="card-body text-center">
                        <h5>My Classes</h5>
                        <h2>{stats.totalClasses}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-success">
                    <div className="card-body text-center">
                        <h5>Reports</h5>
                        <h2>{stats.totalReports}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-info">
                    <div className="card-body text-center">
                        <h5>Submitted</h5>
                        <h2>{stats.submittedReports}</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-warning">
                    <div className="card-body text-center">
                        <h5>Avg Rating</h5>
                        <h2>{stats.averageRating}/5</h2>
                    </div>
                </div>
            </div>
            <div className="col-md-2 col-6 mb-3">
                <div className="card text-white bg-dark">
                    <div className="card-body text-center">
                        <h5>Total Ratings</h5>
                        <h2>{stats.totalRatings}</h2>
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
                            <li className="list-group-item">New ratings received for CS101</li>
                            <li className="list-group-item">Report submitted for MATH201</li>
                            <li className="list-group-item">Principal feedback received</li>
                            <li className="list-group-item">New class assigned - BUS301</li>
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
                            <button className="btn btn-primary">View My Classes</button>
                            <button className="btn btn-success">Create Report</button>
                            <button className="btn btn-info">Check Ratings</button>
                            <button className="btn btn-warning">Monitor Progress</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// Classes Module
const ClassesModule = () => {
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadClasses();
    }, []);

    const loadClasses = async () => {
        try {
            const data = await lecturerService.getMyClasses();
            setClasses(data);
        } catch (error) {
            console.error('Error loading classes:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading classes...</div>;

    return (
        <div>
            <h3>🏫 My Assigned Classes</h3>
            <div className="table-responsive mt-4">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Class Code</th>
                            <th>Class Name</th>
                            <th>Course</th>
                            <th>Total Reports</th>
                            <th>Average Rating</th>
                            <th>Total Ratings</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {classes.map(cls => (
                            <tr key={cls.id}>
                                <td><strong>{cls.class_code}</strong></td>
                                <td>{cls.class_name}</td>
                                <td>{cls.course_code} - {cls.course_name}</td>
                                <td>{cls.total_reports}</td>
                                <td>
                                    <span className="badge bg-warning">{parseFloat(cls.average_rating).toFixed(1)}/5</span>
                                </td>
                                <td>{cls.total_ratings}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-primary me-1">
                                        View Details
                                    </button>
                                    <button className="btn btn-sm btn-outline-success">
                                        Create Report
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {classes.length === 0 && (
                            <tr>
                                <td colSpan="7" className="text-center py-4">
                                    <div className="alert alert-info">
                                        No classes assigned to you yet. Please contact the Program Leader.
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

// Reports Module
const ReportsModule = () => {
    const [reports, setReports] = useState([]);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        class_id: '',
        week_of_reporting: '',
        date_of_lecture: '',
        actual_students_present: '',
        topic_taught: '',
        learning_outcomes: '',
        lecturers_recommendations: ''
    });
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        loadData();
        
        // Set default date and week
        const today = new Date().toISOString().split('T')[0];
        const currentWeek = getCurrentWeek();
        
        setFormData(prev => ({
            ...prev,
            date_of_lecture: today,
            week_of_reporting: currentWeek.toString()
        }));
    }, []);

    const loadData = async () => {
        try {
            const [reportsData, classesData] = await Promise.all([
                lecturerService.getMyReports(),
                lecturerService.getMyClasses()
            ]);
            setReports(reportsData);
            setClasses(classesData);
        } catch (error) {
            console.error('Error loading data:', error);
            setMessage('Error loading data: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setMessage('');

        try {
            await lecturerService.createReport(formData);
            setMessage('Report submitted successfully!');
            setShowCreateForm(false);
            setFormData({
                class_id: '',
                week_of_reporting: getCurrentWeek().toString(),
                date_of_lecture: new Date().toISOString().split('T')[0],
                actual_students_present: '',
                topic_taught: '',
                learning_outcomes: '',
                lecturers_recommendations: ''
            });
            await loadData(); // Reload reports
        } catch (error) {
            setMessage('Error: ' + error.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const getCurrentWeek = () => {
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 1);
        const diff = now - start;
        const oneWeek = 1000 * 60 * 60 * 24 * 7;
        return Math.floor(diff / oneWeek) + 1;
    };

    if (loading) return <div>Loading reports...</div>;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>📋 My Reports</h3>
                <button 
                    className="btn btn-primary"
                    onClick={() => setShowCreateForm(true)}
                >
                    + Create Report
                </button>
            </div>

            {/* Create Report Form */}
            {showCreateForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Create New Report</h5>
                    </div>
                    <div className="card-body">
                        {message && (
                            <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                                {message}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Class *</label>
                                        <select 
                                            className="form-select" 
                                            name="class_id" 
                                            value={formData.class_id} 
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select a class</option>
                                            {classes.map(cls => (
                                                <option key={cls.id} value={cls.id}>
                                                    {cls.class_name} - {cls.course_code}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="mb-3">
                                        <label className="form-label">Week *</label>
                                        <input 
                                            type="number" 
                                            className="form-control" 
                                            name="week_of_reporting" 
                                            value={formData.week_of_reporting} 
                                            onChange={handleChange} 
                                            min="1" 
                                            max="52" 
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="col-md-3">
                                    <div className="mb-3">
                                        <label className="form-label">Date *</label>
                                        <input 
                                            type="date" 
                                            className="form-control" 
                                            name="date_of_lecture" 
                                            value={formData.date_of_lecture} 
                                            onChange={handleChange} 
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Students Present *</label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    name="actual_students_present" 
                                    value={formData.actual_students_present} 
                                    onChange={handleChange} 
                                    min="0" 
                                    max="50" 
                                    required 
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Topic Taught *</label>
                                <textarea 
                                    className="form-control" 
                                    rows={3} 
                                    name="topic_taught" 
                                    value={formData.topic_taught} 
                                    onChange={handleChange} 
                                    required 
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Learning Outcomes *</label>
                                <textarea 
                                    className="form-control" 
                                    rows={3} 
                                    name="learning_outcomes" 
                                    value={formData.learning_outcomes} 
                                    onChange={handleChange} 
                                    required 
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Recommendations (Optional)</label>
                                <textarea 
                                    className="form-control" 
                                    rows={2} 
                                    name="lecturers_recommendations" 
                                    value={formData.lecturers_recommendations} 
                                    onChange={handleChange} 
                                />
                            </div>

                            <div className="d-flex gap-2">
                                <button 
                                    type="submit" 
                                    className="btn btn-success"
                                    disabled={submitting}
                                >
                                    {submitting ? 'Submitting...' : 'Submit Report'}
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

            {/* Reports List */}
            <div className="table-responsive">
                <table className="table table-striped">
                    <thead>
                        <tr>
                            <th>Week</th>
                            <th>Date</th>
                            <th>Class</th>
                            <th>Course</th>
                            <th>Students</th>
                            <th>Avg Rating</th>
                            <th>Status</th>
                            <th>Principal Feedback</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map(report => (
                            <tr key={report.id}>
                                <td>Week {report.week_of_reporting}</td>
                                <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                <td>{report.class_name}</td>
                                <td>{report.course_code}</td>
                                <td>{report.actual_students_present}</td>
                                <td>
                                    <span className="badge bg-warning">
                                        {parseFloat(report.average_rating).toFixed(1)}/5
                                    </span>
                                    <br/>
                                    <small>({report.total_ratings} ratings)</small>
                                </td>
                                <td>
                                    <span className={`badge ${
                                        report.status === 'submitted' ? 'bg-success' : 'bg-secondary'
                                    }`}>
                                        {report.status}
                                    </span>
                                </td>
                                <td>
                                    {report.has_principal_feedback ? (
                                        <span className="badge bg-info">Feedback Received</span>
                                    ) : (
                                        <span className="badge bg-secondary">Pending</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {reports.length === 0 && (
                            <tr>
                                <td colSpan="8" className="text-center py-4">
                                    <div className="alert alert-info">
                                        No reports found. Create your first report!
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

// Monitoring Module
const MonitoringModule = () => {
    const [monitoringData, setMonitoringData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMonitoringData();
    }, []);

    const loadMonitoringData = async () => {
        try {
            const data = await lecturerService.getMonitoringData();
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
            <h3>👁️ Class Monitoring</h3>
            
            <div className="row mt-4">
                {monitoringData.map(item => (
                    <div key={item.class_code} className="col-md-6 mb-3">
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{item.class_name}</h5>
                                <p className="card-text">
                                    <strong>Course:</strong> {item.course_code} - {item.course_name}<br/>
                                    <strong>Total Lectures:</strong> {item.total_lectures}<br/>
                                    <strong>Average Rating:</strong> 
                                    <span className={`badge ${
                                        parseFloat(item.average_rating) >= 4 ? 'bg-success' :
                                        parseFloat(item.average_rating) >= 3 ? 'bg-warning' : 'bg-danger'
                                    }`}>
                                        {parseFloat(item.average_rating).toFixed(1)}/5
                                    </span><br/>
                                    <strong>Total Ratings:</strong> {item.total_ratings}<br/>
                                    <strong>Last Lecture:</strong> {item.last_lecture_date ? 
                                        new Date(item.last_lecture_date).toLocaleDateString() : 'No lectures'}
                                </p>
                                <div className="progress mb-2">
                                    <div 
                                        className="progress-bar bg-success" 
                                        style={{width: `${(parseFloat(item.average_rating)/5)*100}%`}}
                                    ></div>
                                </div>
                                <button className="btn btn-sm btn-outline-primary">
                                    View Detailed Analytics
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {monitoringData.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info text-center">
                            No monitoring data available. Start by creating reports for your classes.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Ratings Module
const RatingsModule = () => {
    const [ratings, setRatings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRatings();
    }, []);

    const loadRatings = async () => {
        try {
            const data = await lecturerService.getMyRatings();
            setRatings(data);
        } catch (error) {
            console.error('Error loading ratings:', error);
        } finally {
            setLoading(false);
        }
    };

    const StarRating = ({ rating, readonly = true }) => {
        return (
            <div className="star-rating">
                {[1, 2, 3, 4, 5].map(star => (
                    <span
                        key={star}
                        className={`star ${star <= rating ? 'filled' : ''} ${readonly ? 'readonly' : ''}`}
                        style={{ 
                            color: star <= rating ? '#ffc107' : '#e4e5e9',
                            fontSize: '18px',
                            marginRight: '2px'
                        }}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    if (loading) return <div>Loading ratings...</div>;

    return (
        <div>
            <h3>⭐ Student Ratings & Feedback</h3>
            
            <div className="row mt-4">
                {ratings.map(rating => (
                    <div key={rating.report_id} className="col-md-6 mb-3">
                        <div className="card">
                            <div className="card-body">
                                <div className="d-flex justify-content-between align-items-start mb-2">
                                    <div>
                                        <h6 className="card-title mb-1">{rating.class_name}</h6>
                                        <p className="card-text mb-1">
                                            <small className="text-muted">
                                                {rating.course_code} • {new Date(rating.date_of_lecture).toLocaleDateString()}
                                            </small>
                                        </p>
                                    </div>
                                    <div className="text-end">
                                        <div className="text-warning fw-bold">{rating.rating}.0</div>
                                        <small className="text-muted">/5.0</small>
                                    </div>
                                </div>
                                
                                <StarRating rating={rating.rating} />
                                
                                {rating.student_feedback && (
                                    <div className="mt-2">
                                        <strong>Student Feedback:</strong>
                                        <p className="mb-1" style={{fontSize: '0.9em'}}>"{rating.student_feedback}"</p>
                                    </div>
                                )}
                                
                                {rating.principal_feedback && (
                                    <div className="mt-2">
                                        <strong>Principal Feedback:</strong>
                                        <p className="mb-1 text-info" style={{fontSize: '0.9em'}}>"{rating.principal_feedback}"</p>
                                    </div>
                                )}
                                
                                <div className="mt-2">
                                    <small className="text-muted">
                                        Rated on: {new Date(rating.rated_at).toLocaleDateString()}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
                {ratings.length === 0 && (
                    <div className="col-12">
                        <div className="alert alert-info text-center">
                            No ratings received yet. Students will rate your lectures after each class.
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Profile Module
const ProfileModule = ({ user }) => {
    return (
        <div>
            <h3>👤 My Profile</h3>
            <div className="card mt-4">
                <div className="card-body">
                    <div className="row">
                        <div className="col-md-6">
                            <h5>Personal Information</h5>
                            <table className="table table-borderless">
                                <tbody>
                                    <tr>
                                        <th>Name:</th>
                                        <td>{user?.first_name} {user?.last_name}</td>
                                    </tr>
                                    <tr>
                                        <th>Username:</th>
                                        <td>{user?.username}</td>
                                    </tr>
                                    <tr>
                                        <th>Email:</th>
                                        <td>{user?.email}</td>
                                    </tr>
                                    <tr>
                                        <th>Role:</th>
                                        <td>
                                            <span className="badge bg-primary">Lecturer</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <th>Faculty:</th>
                                        <td>
                                            <span className="badge bg-secondary">{user?.faculty}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="col-md-6">
                            <h5>Account Settings</h5>
                            <div className="d-grid gap-2">
                                <button className="btn btn-outline-primary">Update Profile</button>
                                <button className="btn btn-outline-secondary">Change Password</button>
                                <button className="btn btn-outline-info">Notification Settings</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LecturerDashboard;