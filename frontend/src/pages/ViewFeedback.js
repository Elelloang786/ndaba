import React, { useState, useEffect } from 'react';
import FeedbackList from '../components/FeedbackList';
import axios from 'axios';

const ViewFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    courseCode: '',
    rating: ''
  });

  const fetchFeedbacks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/feedback');
      setFeedbacks(response.data);
    } catch (error) {
      console.error('Error fetching feedbacks:', error);
      alert('Error loading feedbacks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilter(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const filteredFeedbacks = feedbacks.filter(feedback => {
    const matchesCourse = filter.courseCode ? 
      feedback.coursecode.toLowerCase().includes(filter.courseCode.toLowerCase()) : true;
    const matchesRating = filter.rating ? 
      feedback.rating === parseInt(filter.rating) : true;
    
    return matchesCourse && matchesRating;
  });

  const handleFeedbackDeleted = (deletedId) => {
    setFeedbacks(prev => prev.filter(feedback => feedback.id !== deletedId));
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  if (loading) {
    return <div className="loading">Loading feedbacks...</div>;
  }

  return (
    <div className="view-feedback-page">
      <h2>View All Feedback</h2>
      
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="courseCode">Filter by Course Code:</label>
          <input
            type="text"
            id="courseCode"
            name="courseCode"
            value={filter.courseCode}
            onChange={handleFilterChange}
            placeholder="Enter course code..."
          />
        </div>
        
        <div className="filter-group">
          <label htmlFor="rating">Filter by Rating:</label>
          <select
            id="rating"
            name="rating"
            value={filter.rating}
            onChange={handleFilterChange}
          >
            <option value="">All Ratings</option>
            <option value="1">1 Star</option>
            <option value="2">2 Stars</option>
            <option value="3">3 Stars</option>
            <option value="4">4 Stars</option>
            <option value="5">5 Stars</option>
          </select>
        </div>
      </div>

      <div className="feedback-count">
        Showing {filteredFeedbacks.length} of {feedbacks.length} feedback entries
      </div>

      <FeedbackList 
        feedbacks={filteredFeedbacks} 
        onFeedbackDeleted={handleFeedbackDeleted}
      />
    </div>
  );
};

export default ViewFeedback;