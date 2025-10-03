// src/components/reports/AllReports.js
import React, { useState, useEffect } from 'react';

const AllReports = () => {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        loadReports();
    }, []);

    const loadReports = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/reports');
            if (!response.ok) throw new Error('Failed to fetch reports');
            
            const data = await response.json();
            setReports(data.reports || []);
        } catch (error) {
            console.error('Error loading reports:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredReports = reports.filter(report => {
        if (filter === 'submitted') return report.status === 'submitted';
        if (filter === 'draft') return report.status === 'draft';
        return true;
    });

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
                <h3>📋 All Lecture Reports</h3>
                <div className="btn-group">
                    <button 
                        className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => setFilter('all')}
                    >
                        All Reports
                    </button>
                    <button 
                        className={`btn ${filter === 'submitted' ? 'btn-success' : 'btn-outline-success'}`}
                        onClick={() => setFilter('submitted')}
                    >
                        Submitted
                    </button>
                    <button 
                        className={`btn ${filter === 'draft' ? 'btn-warning' : 'btn-outline-warning'}`}
                        onClick={() => setFilter('draft')}
                    >
                        Drafts
                    </button>
                </div>
            </div>

            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Class</th>
                                    <th>Course</th>
                                    <th>Lecturer</th>
                                    <th>Students Present</th>
                                    <th>Week</th>
                                    <th>Topic</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.map(report => (
                                    <tr key={report.id}>
                                        <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                        <td><strong>{report.class_name}</strong></td>
                                        <td>{report.course_code}</td>
                                        <td>{report.lecturer_first_name} {report.lecturer_last_name}</td>
                                        <td>{report.actual_students_present}</td>
                                        <td>Week {report.week_of_reporting}</td>
                                        <td>
                                            <small title={report.topic_taught}>
                                                {report.topic_taught?.substring(0, 50)}...
                                            </small>
                                        </td>
                                        <td>
                                            <span className={`badge ${
                                                report.status === 'submitted' ? 'bg-success' : 'bg-warning'
                                            }`}>
                                                {report.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {filteredReports.length === 0 && (
                                    <tr>
                                        <td colSpan="8" className="text-center py-4">
                                            <div className="alert alert-info">
                                                No reports found with the current filter.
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

export default AllReports;