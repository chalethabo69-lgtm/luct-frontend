// Test component to verify backend connection
import React from 'react';

const TestReportCreation = () => {
    const testReportCreation = async () => {
        const testData = {
            class_id: 1,
            week_of_reporting: 10,
            date_of_lecture: '2024-03-25',
            actual_students_present: 25,
            topic_taught: 'React Components and State Management',
            learning_outcomes: 'Students should understand React component lifecycle and state management',
            lecturers_recommendations: 'More practical examples needed'
        };

        try {
            const response = await fetch('http://localhost:5000/api/reports', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('token')
                },
                body: JSON.stringify(testData)
            });

            const result = await response.json();
            console.log('Test result:', result);
            alert(result.message || 'Test completed');
        } catch (error) {
            console.error('Test error:', error);
            alert('Test failed: ' + error.message);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card">
                <div className="card-body">
                    <h5>Test Report Creation</h5>
                    <button className="btn btn-info" onClick={testReportCreation}>
                        Test Create Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestReportCreation;
