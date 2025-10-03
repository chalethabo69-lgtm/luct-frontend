// src/components/dashboard/Dashboard.js
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { authService } from '../../services/authService';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const user = authService.getCurrentUser();
    const navigate = useNavigate();

    if (user?.role === 'student') {
        return <StudentDashboard />;
    }

    if (!user) {
        return (
            <Container className="mt-4">
                <div className="d-flex justify-content-center">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                </div>
            </Container>
        );
    }

    const getDashboardCards = () => {
        const commonCards = [
            {
                title: 'Profile',
                content: 'View and update your profile information',
                link: '/profile',
                variant: 'info',
                icon: '👤'
            }
        ];

        const roleBasedCards = {
             student: [
        {
            title: 'Student Dashboard',
            content: 'Access your complete student dashboard with rating and monitoring',
            link: '/student-dashboard', // Change this link
            variant: 'primary',
            icon: '🎓'
        },
        {
            title: 'Rate Lectures', 
            content: 'Provide ratings and feedback for lectures',
            link: '/rating',
            variant: 'success',
            icon: '⭐'
        },
        {
            title: 'Monitoring',
            content: 'Monitor lectures and view reports',
            link: '/monitoring', 
            variant: 'info',
            icon: '📊'
        }
    ],
            lecturer: [
    {
        title: 'Lecturer Dashboard',
        content: 'Access your classes, reports, and ratings',
        link: '/lecturer-dashboard',
        variant: 'primary',
        icon: '📊'
    },
    {
        title: 'My Classes',
        content: 'View assigned classes and schedules',
        link: '/lecturer-dashboard?module=classes',
        variant: 'success',
        icon: '🏫'
    },
    {
        title: 'Reports',
        content: 'Create and manage lecture reports',
        link: '/lecturer-dashboard?module=reports',
        variant: 'warning',
        icon: '📋'
    }
],
            principal_lecturer: [
                {
                    title: 'Courses',
                    content: 'View all courses & lectures under your stream',
                    link: '/courses',
                    variant: 'primary',
                    icon: '📚'
                },
                {
                    title: 'Reports',
                    content: 'View lecture reports & add feedback',
                    link: '/all-reports',
                    variant: 'success',
                    icon: '📋'
                },
                {
                    title: 'Monitoring',
                    content: 'Monitor classes and lectures',
                    link: '/monitoring',
                    variant: 'warning',
                    icon: '👁️'
                },
                {
                    title: 'Rating',
                    content: 'View and manage ratings',
                    link: '/rating',
                    variant: 'info',
                    icon: '⭐'
                },
                {
                    title: 'Classes',
                    content: 'Manage class assignments',
                    link: '/classes',
                    variant: 'dark',
                    icon: '🏫'
                }
            ],
            program_leader: [
                {
                    title: 'Courses',
                    content: 'Add and assign lectures modules',
                    link: '/pl-courses',
                    variant: 'primary',
                    icon: '📚'
                },
                {
                    title: 'Reports',
                    content: 'View reports from Principal Lecturers',
                    link: '/all-reports',
                    variant: 'success',
                    icon: '📋'
                },
                {
                    title: 'Monitoring',
                    content: 'Monitor system activities',
                    link: '/monitoring',
                    variant: 'warning',
                    icon: '👁️'
                },
                {
                    title: 'Classes',
                    content: 'Manage all classes',
                    link: '/classes',
                    variant: 'info',
                    icon: '🏫'
                },
                {
                    title: 'Lecturers',
                    content: 'Manage lecturer assignments',
                    link: '/lecturers',
                    variant: 'dark',
                    icon: '👨‍🏫'
                },
                {
                    title: 'Rating',
                    content: 'View and manage rating system',
                    link: '/rating',
                    variant: 'secondary',
                    icon: '⭐'
                }
            ],
            admin: [
                {
                    title: 'System Administration',
                    content: 'Complete system management',
                    link: '/admin',
                    variant: 'danger',
                    icon: '⚙️'
                },
                {
                    title: 'Users Management',
                    content: 'Manage all system users',
                    link: '/users',
                    variant: 'primary',
                    icon: '👥'
                }
            ]
        };

        return [...commonCards, ...(roleBasedCards[user.role] || [])];
    };

    const cards = getDashboardCards();

    // Get role display name
    const getRoleDisplayName = (role) => {
        const roleNames = {
            'student': 'Student',
            'lecturer': 'Lecturer',
            'principal_lecturer': 'Principal Lecturer',
            'program_leader': 'Program Leader',
            'admin': 'Administrator'
        };
        return roleNames[role] || role;
    };

    // Get welcome message based on role
    const getWelcomeMessage = () => {
        const messages = {
            'student': 'Access lecture monitoring and rating system',
            'lecturer': 'Manage your classes, reports, and monitor activities',
            'principal_lecturer': 'Oversee courses, reports, and class management',
            'program_leader': 'Manage program quality, lecturers, and system monitoring',
            'admin': 'System administration and user management'
        };
        return messages[user.role] || 'Welcome to your dashboard';
    };

    return (
        <Container className="mt-4">
            {/* Header Section */}
            <Row className="mb-4">
                <Col>
                    <div className="bg-light p-4 rounded">
                        <h2 className="mb-2">
                            Welcome back, {user.first_name} {user.last_name}! 👋
                        </h2>
                        <p className="text-muted mb-1">
                            <strong>Role:</strong> <span className="text-primary">{getRoleDisplayName(user.role)}</span> | 
                            <strong> Faculty:</strong> <span className="text-success">{user.faculty || 'Not assigned'}</span>
                        </p>
                        <p className="text-muted mb-0">{getWelcomeMessage()}</p>
                    </div>
                </Col>
            </Row>

            {/* Quick Stats Row */}
            <Row className="mb-4">
                <Col md={3} className="mb-3">
                    <div className="card text-white bg-primary">
                        <div className="card-body text-center p-3">
                            <h6 className="card-title mb-1">Available Modules</h6>
                            <h4 className="mb-0">{cards.length}</h4>
                            <small>Total Features</small>
                        </div>
                    </div>
                </Col>
                <Col md={9}>
                    <div className="card">
                        <div className="card-body">
                            <h6 className="card-title">Quick Actions</h6>
                            <div className="d-flex flex-wrap gap-2">
                                {cards.slice(0, 3).map((card, index) => (
                                    <Button
                                        key={index}
                                        variant={`outline-${card.variant}`}
                                        size="sm"
                                        onClick={() => navigate(card.link)}
                                        className="d-flex align-items-center"
                                    >
                                        <span className="me-1">{card.icon}</span>
                                        {card.title}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
            
            {/* Main Dashboard Cards */}
            <Row>
                {cards.map((card, index) => (
                    <Col key={index} md={6} lg={4} className="mb-4">
                        <Card className={`h-100 shadow-sm border-${card.variant}`}>
                            <Card.Body className="d-flex flex-column">
                                <div className="d-flex align-items-center mb-3">
                                    <span className="fs-3 me-3">{card.icon}</span>
                                    <Card.Title className={`text-${card.variant} mb-0`}>
                                        {card.title}
                                    </Card.Title>
                                </div>
                                <Card.Text className="flex-grow-1 text-muted">
                                    {card.content}
                                </Card.Text>
                                <Button 
                                    variant={card.variant}
                                    onClick={() => navigate(card.link)}
                                    className="mt-auto d-flex align-items-center justify-content-center"
                                >
                                    <span className="me-2">Access {card.title}</span>
                                    <span>→</span>
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Empty State */}
            {cards.length === 1 && (
                <Row>
                    <Col>
                        <div className="text-center py-5">
                            <div className="display-1 text-muted mb-3">📊</div>
                            <h4 className="text-muted">No modules available for your role</h4>
                            <p className="text-muted">Contact administrator to get access to system modules.</p>
                            <Button variant="primary" onClick={() => navigate('/profile')}>
                                Update Your Profile
                            </Button>
                        </div>
                    </Col>
                </Row>
            )}
        </Container>
    );
};

export default Dashboard;