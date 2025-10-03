// src/components/common/Navigation.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

const Navigation = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    if (!user) {
        return null; // Don't show navigation if user is not logged in
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/dashboard">
                    📊 LUCT Reporting System
                </Link>
                
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/dashboard">
                                Dashboard
                            </Link>
                        </li>
                        
                        {/* Role-based navigation */}
                        {user.role === 'principal_lecturer' && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/principal-dashboard">
                                        Principal Dashboard
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/classes">
                                        Manage Classes
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/all-reports">
                                        View Reports
                                    </Link>
                                </li>
                            </>
                        )}
                        
                        {user.role === 'lecturer' && (
                            <li className="nav-item">
                                <Link className="nav-link" to="/lecturer-dashboard">
                                    My Dashboard
                                </Link>
                            </li>
                        )}
                        
                      {user.role === 'student' && (
    <>
        <li className="nav-item">
            <Link className="nav-link" to="/dashboard">
                🎓 Student Dashboard
            </Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link" to="/monitoring">
                📊 Lecture Monitoring
            </Link>
        </li>
        <li className="nav-item">
            <Link className="nav-link" to="/rating">
                ⭐ Rate Lectures
            </Link>
        </li>
    </>
)}
                        
                        {user.role === 'program_leader' && (
                            <>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/pl-courses">
                                        Courses
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/pl-classes">
                                        Classes
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/pl-reports">
                                        Reports
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                    
                    <ul className="navbar-nav">
                        <li className="nav-item dropdown">
                            <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                👤 {user.first_name} {user.last_name}
                            </a>
                            <ul className="dropdown-menu">
                                <li>
                                    <span className="dropdown-item-text">
                                        <small>{user.role} • {user.faculty}</small>
                                    </span>
                                </li>
                                <li><hr className="dropdown-divider" /></li>
                                <li>
                                    <button className="dropdown-item" onClick={handleLogout}>
                                        🚪 Logout
                                    </button>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;