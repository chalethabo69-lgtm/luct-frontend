// src/App.js - UPDATE THE DASHBOARD ROUTE
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom'; 
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Components
import StudentDashboard from './components/student/StudentDashboard';
import LecturerDashboard from './components/lecturer/LecturerDashboard';
import PrincipalDashboard from './components/principal/PrincipalDashboard';
import Navigation from './components/common/Navigation';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard'; // Keep this for other roles
import AllReports from './components/reports/AllReports';
import UsersList from './components/users/UsersList';
import CoursesManagement from './components/courses/CoursesManagement';
import ClassesManagement from './components/classes/ClassesManagement';
import ProtectedRoute from './components/common/ProtectedRoute';
import { authService } from './services/authService';

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={
            authService.isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Login />
          } />
          
          <Route path="/register" element={
            authService.isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Register />
          } />
          
          {/* Protected routes - Role-based dashboard routing */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              {(() => {
                const user = authService.getCurrentUser();
                switch(user?.role) {
                  case 'student':
                    return <StudentDashboard />;
                  case 'lecturer':
                    return <LecturerDashboard />;
                  case 'principal_lecturer':
                    return <PrincipalDashboard />;
                  case 'program_leader':
                  case 'admin':
                    return <Dashboard />; // Keep basic dashboard for these roles
                  default:
                    return <Dashboard />;
                }
              })()}
            </ProtectedRoute>
          } />
          
          {/* Individual dashboard routes (for direct access) */}
          <Route path="/student-dashboard" element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/lecturer-dashboard" element={
            <ProtectedRoute requiredRole="lecturer">
              <LecturerDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/principal-dashboard" element={
            <ProtectedRoute requiredRole="principal_lecturer">
              <PrincipalDashboard />
            </ProtectedRoute>
          } />
          
          {/* Program Leader routes */}
          <Route path="/pl-courses" element={
            <ProtectedRoute requiredRole="program_leader">
              <CoursesManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/pl-reports" element={
            <ProtectedRoute requiredRole="program_leader">
              <AllReports />
            </ProtectedRoute>
          } />
          
          <Route path="/pl-classes" element={
            <ProtectedRoute requiredRole="program_leader">
              <ClassesManagement />
            </ProtectedRoute>
          } />
          
          <Route path="/lecturers" element={
            <ProtectedRoute requiredRole="program_leader">
              <UsersList />
            </ProtectedRoute>
          } />
          
          {/* Admin routes (accessible to both PRL and PL) */}
          <Route path="/all-reports" element={
            <ProtectedRoute requiredRole={['principal_lecturer', 'program_leader']}>
              <AllReports />
            </ProtectedRoute>
          } />
          
          <Route path="/users" element={
            <ProtectedRoute requiredRole={['principal_lecturer', 'program_leader']}>
              <UsersList />
            </ProtectedRoute>
          } />
          
          <Route path="/classes" element={
            <ProtectedRoute requiredRole={['principal_lecturer', 'program_leader']}>
              <ClassesManagement />
            </ProtectedRoute>
          } />
          
          {/* Default route */}
          <Route path="/" element={
            authService.isAuthenticated() ? 
            <Navigate to="/dashboard" replace /> : 
            <Navigate to="/login" replace />
          } />
          
          {/* 404 route */}
          <Route path="*" element={
            <div className="container mt-5">
              <div className="row">
                <div className="col-md-6 mx-auto text-center">
                  <div className="card">
                    <div className="card-body">
                      <h1>404</h1>
                      <p>Page not found</p>
                      <a href="/dashboard" className="btn btn-primary">Go to Dashboard</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;