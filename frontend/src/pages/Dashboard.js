import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    averageRating: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/feedback');
      const feedbacks = response.data;
      
      // Calculate total number of students (unique student names)
      const uniqueStudents = new Set(feedbacks.map(feedback => 
        feedback.studentname.toLowerCase().trim()
      ));
      
      // Calculate average rating
      const totalRating = feedbacks.reduce((sum, feedback) => sum + feedback.rating, 0);
      const averageRating = feedbacks.length > 0 ? totalRating / feedbacks.length : 0;

      setStats({
        totalStudents: uniqueStudents.size,
        averageRating: averageRating
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-with-bg">
        <div className="dashboard-overlay">
          <h2>Feedback Dashboard</h2>
          <div className="loading">Loading dashboard data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-with-bg">
      <div className="dashboard-overlay">
        <h2>Feedback Dashboard</h2>
        
        <div className="stats-cards">
          <div className="stat-card">
            <div className="stat-icon"></div>
            <h3>Students Submitted</h3>
            <div className="stat-number">{stats.totalStudents}</div>
            <p className="stat-description">Total number of students who submitted feedback</p>
          </div>
          
          <div className="stat-card">
            <div className="stat-icon"></div>
            <h3>Average Rating</h3>
            <div className="stat-number">{stats.averageRating.toFixed(1)}</div>
            <div className="rating-stars">
              {''.repeat(Math.round(stats.averageRating))}
              {stats.averageRating === 0 && 'No ratings yet'}
            </div>
            <p className="stat-description">Average rating out of 5 stars</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;