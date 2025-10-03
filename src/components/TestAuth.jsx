// src/components/TestAuth.js
import React, { useState } from 'react';
import { authService } from '../services/authService';

const TestAuth = () => {
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const testLogin = async () => {
        setLoading(true);
        setResult('Testing login...');
        
        try {
            const credentials = {
                username: 'testuser',
                password: 'test123'
            };
            
            const data = await authService.login(credentials);
            setResult(`✅ Login successful! User: ${data.user.first_name} ${data.user.last_name}`);
        } catch (error) {
            setResult(`❌ Login failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const testRegister = async () => {
        setLoading(true);
        setResult('Testing registration...');
        
        try {
            const userData = {
                username: 'testuser2',
                email: 'test2@test.com',
                password: 'test123',
                first_name: 'John',
                last_name: 'Doe',
                role: 'student',
                faculty: 'FICT'
            };
            
            const data = await authService.register(userData);
            setResult(`✅ Registration successful! User ID: ${data.user.id}`);
        } catch (error) {
            setResult(`❌ Registration failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const testBackend = async () => {
        setLoading(true);
        setResult('Testing backend connection...');
        
        try {
            const response = await fetch('http://localhost:5000/');
            const data = await response.json();
            setResult(`✅ Backend working: ${data.message}`);
        } catch (error) {
            setResult(`❌ Backend connection failed: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card">
                <div className="card-header">
                    <h4>Authentication Test</h4>
                </div>
                <div className="card-body">
                    <div className="mb-3">
                        <button className="btn btn-primary me-2" onClick={testBackend} disabled={loading}>
                            Test Backend
                        </button>
                        <button className="btn btn-success me-2" onClick={testLogin} disabled={loading}>
                            Test Login
                        </button>
                        <button className="btn btn-info" onClick={testRegister} disabled={loading}>
                            Test Register
                        </button>
                    </div>
                    
                    {loading && (
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    )}
                    
                    {result && (
                        <div className={`alert ${result.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
                            {result}
                        </div>
                    )}
                    
                    <div className="mt-3">
                        <h6>Current Authentication Status:</h6>
                        <p>Is Authenticated: {authService.isAuthenticated() ? 'Yes' : 'No'}</p>
                        <p>Current User: {authService.getCurrentUser() ? JSON.stringify(authService.getCurrentUser()) : 'None'}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestAuth;
