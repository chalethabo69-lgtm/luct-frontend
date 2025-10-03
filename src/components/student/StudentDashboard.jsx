// src/components/student/StudentDashboard.jsx
import React, { useState, useEffect } from 'react';
import { studentService } from '../../services/studentService';
import './StudentDashboard.css';

const StudentDashboard = () => {
    const [activeTab, setActiveTab] = useState('rate');
    const [lectures, setLectures] = useState([]);
    const [myRatings, setMyRatings] = useState([]);
    const [selectedLecture, setSelectedLecture] = useState(null);
    const [rating, setRating] = useState(0);
    const [comments, setComments] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [stats, setStats] = useState({});

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = async () => {
        try {
            setLoading(true);
            const [lecturesData, ratingsData, statsData] = await Promise.all([
                studentService.getAvailableLectures(),
                studentService.getMyRatings(),
                studentService.getDashboardStats()
            ]);
            
            setLectures(lecturesData);
            setMyRatings(ratingsData);
            setStats(statsData);
            
            console.log('📊 Dashboard data loaded:', {
                lectures: lecturesData.length,
                ratings: ratingsData.length,
                stats: statsData
            });
        } catch (error) {
            console.error('❌ Error loading dashboard:', error);
            setMessage('Error loading dashboard: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleRateLecture = async (e) => {
        e.preventDefault();
        
        if (!selectedLecture || rating === 0) {
            setMessage('Please select a lecture and provide a rating');
            return;
        }

        try {
            setLoading(true);
            setMessage('Submitting your rating...');
            
            await studentService.submitRating(selectedLecture.id, rating, comments);
            
            setMessage('✅ Rating submitted successfully!');
            setRating(0);
            setComments('');
            setSelectedLecture(null);
            
            // Reload data
            await loadDashboardData();
            
        } catch (error) {
            console.error('Error submitting rating:', error);
            setMessage('❌ Error: ' + error.message);
        } finally {
            setLoading(false);
        }
    };

    const StarRating = ({ rating, onRate, readonly = false, size = '20px' }) => {
        return (
            <div className="star-rating">
                {[1, 2, 3, 4, 5].map(star => (
                    <span
                        key={star}
                        className={`star ${star <= rating ? 'filled' : ''}`}
                        onClick={() => !readonly && onRate(star)}
                        style={{
                            cursor: readonly ? 'default' : 'pointer',
                            color: star <= rating ? '#ffc107' : '#e4e5e9',
                            fontSize: size,
                            marginRight: '2px'
                        }}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const getRatingDescription = (rating) => {
        const descriptions = {
            1: 'Poor',
            2: 'Fair',
            3: 'Good', 
            4: 'Very Good',
            5: 'Excellent'
        };
        return descriptions[rating] || 'Not rated';
    };

    if (loading && lectures.length === 0) {
        return (
            <div className="student-dashboard">
                <div className="loading-spinner">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="student-dashboard">
            {/* Header */}
            <div className="dashboard-header">
                <h1>Student Dashboard</h1>
                <p>Rate lectures and monitor your progress</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">📚</div>
                    <div className="stat-info">
                        <h3>{stats.totalLectures || 0}</h3>
                        <p>Total Lectures</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-info">
                        <h3>{stats.ratedLectures || 0}</h3>
                        <p>Lectures Rated</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                        <h3>{stats.averageRating || '0.0'}</h3>
                        <p>Your Avg Rating</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🎯</div>
                    <div className="stat-info">
                        <h3>{stats.completionRate || 0}%</h3>
                        <p>Completion Rate</p>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="dashboard-tabs">
                <button 
                    className={`tab-button ${activeTab === 'rate' ? 'active' : ''}`}
                    onClick={() => setActiveTab('rate')}
                >
                    📝 Rate Lectures
                </button>
                <button 
                    className={`tab-button ${activeTab === 'monitor' ? 'active' : ''}`}
                    onClick={() => setActiveTab('monitor')}
                >
                    📊 My Ratings
                </button>
                <button 
                    className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}
                    onClick={() => setActiveTab('progress')}
                >
                    📈 Progress
                </button>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
                {/* Rate Lectures Tab */}
                {activeTab === 'rate' && (
                    <div className="rate-lectures-tab">
                        <div className="row">
                            <div className="col-md-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>⭐ Rate a Lecture</h5>
                                    </div>
                                    <div className="card-body">
                                        <form onSubmit={handleRateLecture}>
                                            <div className="mb-3">
                                                <label className="form-label">Select Lecture</label>
                                                <select 
                                                    className="form-select"
                                                    value={selectedLecture?.id || ''}
                                                    onChange={(e) => {
                                                        const lectureId = e.target.value;
                                                        const lecture = lectures.find(l => l.id == lectureId);
                                                        setSelectedLecture(lecture || null);
                                                    }}
                                                >
                                                    <option value="">Choose a lecture to rate...</option>
                                                    {lectures
                                                        .filter(lecture => !myRatings.find(r => r.report_id == lecture.id))
                                                        .map(lecture => (
                                                        <option key={lecture.id} value={lecture.id}>
                                                            {lecture.course_code} - {new Date(lecture.date_of_lecture).toLocaleDateString()}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            {selectedLecture && (
                                                <>
                                                    <div className="lecture-details mb-3">
                                                        <h6>Lecture Details:</h6>
                                                        <p><strong>Course:</strong> {selectedLecture.course_name}</p>
                                                        <p><strong>Lecturer:</strong> {selectedLecture.lecturer_name}</p>
                                                        <p><strong>Date:</strong> {new Date(selectedLecture.date_of_lecture).toLocaleDateString()}</p>
                                                        <p><strong>Class:</strong> {selectedLecture.class_name}</p>
                                                    </div>

                                                    <div className="mb-3">
                                                        <label className="form-label">Your Rating</label>
                                                        <div className="text-center">
                                                            <StarRating 
                                                                rating={rating} 
                                                                onRate={setRating}
                                                                size="28px"
                                                            />
                                                            <div className="rating-description">
                                                                {getRatingDescription(rating)}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mb-3">
                                                        <label className="form-label">Comments (Optional)</label>
                                                        <textarea
                                                            className="form-control"
                                                            rows="3"
                                                            value={comments}
                                                            onChange={(e) => setComments(e.target.value)}
                                                            placeholder="Share your feedback..."
                                                        />
                                                    </div>

                                                    <button 
                                                        type="submit" 
                                                        className="btn btn-primary w-100"
                                                        disabled={loading || rating === 0}
                                                    >
                                                        {loading ? 'Submitting...' : 'Submit Rating'}
                                                    </button>
                                                </>
                                            )}
                                        </form>

                                        {message && (
                                            <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'} mt-3`}>
                                                {message}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>📋 Available Lectures</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="lectures-list">
                                            {lectures
                                                .filter(lecture => !myRatings.find(r => r.report_id == lecture.id))
                                                .map(lecture => (
                                                <div key={lecture.id} className="lecture-item">
                                                    <div className="lecture-info">
                                                        <strong>{lecture.course_code}</strong>
                                                        <span>{new Date(lecture.date_of_lecture).toLocaleDateString()}</span>
                                                    </div>
                                                    <div className="lecture-meta">
                                                        <small>{lecture.lecturer_name}</small>
                                                        <small>{lecture.class_name}</small>
                                                    </div>
                                                    <button
                                                        className="btn btn-sm btn-outline-primary"
                                                        onClick={() => setSelectedLecture(lecture)}
                                                    >
                                                        Rate Now
                                                    </button>
                                                </div>
                                            ))}
                                            
                                            {lectures.filter(l => !myRatings.find(r => r.report_id == l.id)).length === 0 && (
                                                <div className="text-center text-muted py-4">
                                                    <p>No lectures available for rating</p>
                                                    <small>All lectures have been rated or no lectures are scheduled.</small>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* My Ratings Tab */}
                {activeTab === 'monitor' && (
                    <div className="my-ratings-tab">
                        <div className="card">
                            <div className="card-header">
                                <h5>📊 Your Rating History</h5>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>Course</th>
                                                <th>Lecturer</th>
                                                <th>Your Rating</th>
                                                <th>Class Average</th>
                                                <th>Comments</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {myRatings.map(rating => (
                                                <tr key={rating.id}>
                                                    <td>{new Date(rating.date_of_lecture).toLocaleDateString()}</td>
                                                    <td>
                                                        <strong>{rating.course_code}</strong>
                                                        <br/>
                                                        <small>{rating.course_name}</small>
                                                    </td>
                                                    <td>{rating.lecturer_first_name} {rating.lecturer_last_name}</td>
                                                    <td>
                                                        <StarRating rating={rating.rating} readonly={true} />
                                                        <small className="d-block">{getRatingDescription(rating.rating)}</small>
                                                    </td>
                                                    <td>
                                                        <StarRating rating={Math.round(rating.average_rating || 0)} readonly={true} />
                                                        <small className="d-block">
                                                            {rating.average_rating ? rating.average_rating.toFixed(1) : '0.0'}/5.0
                                                        </small>
                                                    </td>
                                                    <td>
                                                        {rating.comments ? (
                                                            <small title={rating.comments}>
                                                                {rating.comments.length > 50 
                                                                    ? rating.comments.substring(0, 50) + '...' 
                                                                    : rating.comments
                                                                }
                                                            </small>
                                                        ) : (
                                                            <span className="text-muted">No comments</span>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                            
                                            {myRatings.length === 0 && (
                                                <tr>
                                                    <td colSpan="6" className="text-center py-4">
                                                        <div className="alert alert-info">
                                                            <strong>No ratings yet!</strong>
                                                            <p className="mb-0">Start rating lectures to see your history here.</p>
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
                )}

                {/* Progress Tab */}
                {activeTab === 'progress' && (
                    <div className="progress-tab">
                        <div className="row">
                            <div className="col-md-8">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>📈 Rating Progress</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="progress-chart">
                                            {/* Simple progress bars */}
                                            <div className="progress-item">
                                                <label>Lectures Rated</label>
                                                <div className="progress">
                                                    <div 
                                                        className="progress-bar" 
                                                        style={{ 
                                                            width: `${stats.completionRate || 0}%` 
                                                        }}
                                                    >
                                                        {stats.ratedLectures || 0}/{stats.totalLectures || 0}
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="progress-item">
                                                <label>Your Average Rating</label>
                                                <div className="rating-display">
                                                    <StarRating rating={Math.round(stats.averageRating || 0)} readonly={true} />
                                                    <span className="rating-value">
                                                        {stats.averageRating || '0.0'}/5.0
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="card">
                                    <div className="card-header">
                                        <h5>🎯 Quick Stats</h5>
                                    </div>
                                    <div className="card-body">
                                        <div className="stats-list">
                                            <div className="stat-item">
                                                <span className="stat-label">Total Ratings:</span>
                                                <span className="stat-value">{myRatings.length}</span>
                                            </div>
                                            <div className="stat-item">
                                                <span className="stat-label">5-Star Ratings:</span>
                                                <span className="stat-value">
                                                    {myRatings.filter(r => r.rating === 5).length}
                                                </span>
                                            </div>
                                            <div className="stat-item">
                                                <span className="stat-label">Last Rated:</span>
                                                <span className="stat-value">
                                                    {myRatings.length > 0 
                                                        ? new Date(myRatings[0].rated_at).toLocaleDateString()
                                                        : 'Never'
                                                    }
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;