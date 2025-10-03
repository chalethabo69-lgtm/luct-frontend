// src/components/users/UsersList.js
import React, { useState, useEffect } from 'react';

const UsersList = () => {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [roleFilter, setRoleFilter] = useState('all');
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        first_name: '',
        last_name: '',
        role: 'lecturer',
        faculty: ''
    });

    useEffect(() => {
        loadUsers();
    }, []);

    useEffect(() => {
        if (roleFilter === 'all') {
            setFilteredUsers(users);
        } else {
            setFilteredUsers(users.filter(user => user.role === roleFilter));
        }
    }, [users, roleFilter]);

    const loadUsers = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/users');
            if (!response.ok) throw new Error('Failed to fetch users');
            
            const data = await response.json();
            setUsers(data.users || []);
        } catch (error) {
            console.error('Error loading users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateUser = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create user');
            }

            setShowCreateForm(false);
            setFormData({
                username: '',
                email: '',
                password: '',
                first_name: '',
                last_name: '',
                role: 'lecturer',
                faculty: ''
            });
            await loadUsers(); // Reload users
        } catch (error) {
            console.error('Error creating user:', error);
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
                <h3>👥 Users Management</h3>
                <div>
                    <div className="btn-group me-3">
                        <button 
                            className={`btn ${roleFilter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setRoleFilter('all')}
                        >
                            All Users
                        </button>
                        <button 
                            className={`btn ${roleFilter === 'lecturer' ? 'btn-success' : 'btn-outline-success'}`}
                            onClick={() => setRoleFilter('lecturer')}
                        >
                            Lecturers
                        </button>
                        <button 
                            className={`btn ${roleFilter === 'student' ? 'btn-info' : 'btn-outline-info'}`}
                            onClick={() => setRoleFilter('student')}
                        >
                            Students
                        </button>
                    </div>
                    <button 
                        className="btn btn-primary"
                        onClick={() => setShowCreateForm(true)}
                    >
                        + Add User
                    </button>
                </div>
            </div>

            {/* Create User Form */}
            {showCreateForm && (
                <div className="card mb-4">
                    <div className="card-header">
                        <h5>Create New User</h5>
                    </div>
                    <div className="card-body">
                        <form onSubmit={handleCreateUser}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Username *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.username}
                                            onChange={(e) => setFormData({...formData, username: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Email *</label>
                                        <input 
                                            type="email" 
                                            className="form-control" 
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Password *</label>
                                        <input 
                                            type="password" 
                                            className="form-control" 
                                            value={formData.password}
                                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Role *</label>
                                        <select 
                                            className="form-select" 
                                            value={formData.role}
                                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                                            required
                                        >
                                            <option value="lecturer">Lecturer</option>
                                            <option value="student">Student</option>
                                            <option value="program_leader">Program Leader</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">First Name *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.first_name}
                                            onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="mb-3">
                                        <label className="form-label">Last Name *</label>
                                        <input 
                                            type="text" 
                                            className="form-control" 
                                            value={formData.last_name}
                                            onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                                            required 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Faculty</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={formData.faculty}
                                    onChange={(e) => setFormData({...formData, faculty: e.target.value})}
                                    placeholder="e.g., Computing, Business, Science"
                                />
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-success">
                                    Create User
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

            {/* Users List */}
            <div className="card">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Faculty</th>
                                    <th>Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map(user => (
                                    <tr key={user.id}>
                                        <td>
                                            <strong>{user.first_name} {user.last_name}</strong>
                                        </td>
                                        <td>{user.username}</td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className={`badge ${
                                                user.role === 'principal_lecturer' ? 'bg-primary' :
                                                user.role === 'program_leader' ? 'bg-info' :
                                                user.role === 'lecturer' ? 'bg-success' : 'bg-secondary'
                                            }`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td>{user.faculty || 'N/A'}</td>
                                        <td>{new Date(user.created_at).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                                {filteredUsers.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4">
                                            <div className="alert alert-info">
                                                No users found with the current filter.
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

export default UsersList;