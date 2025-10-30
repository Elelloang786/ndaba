import React from 'react';
import axios from 'axios';

const FeedbackList = ({ feedbacks, onFeedbackDeleted }) => {
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await axios.delete(`http://localhost:5000/api/feedback/${id}`);
        if (onFeedbackDeleted) {
          onFeedbackDeleted(id);
        }
      } catch (error) {
        console.error('Error deleting feedback:', error);
        alert('Error deleting feedback. Please try again.');
      }
    }
  };

  const getRatingStars = (rating) => {
    return ''.repeat(rating);
  };

  if (feedbacks.length === 0) {
    return <div className="no-feedback">No feedback submitted yet.</div>;
  }

  return (
    <div className="feedback-list">
      {feedbacks.map(feedback => (
        <div key={feedback.id} className="feedback-card">
          <div className="feedback-header">
            <h3 className="course-code">{feedback.coursecode}</h3>
            <div className="rating">{getRatingStars(feedback.rating)}</div>
          </div>
          <p className="comments">{feedback.comments}</p>
          <div className="feedback-footer">
            <span className="student-name">By: {feedback.studentname}</span>
            <span className="feedback-date">
              {new Date(feedback.createdat).toLocaleDateString()}
            </span>
            <button 
              onClick={() => handleDelete(feedback.id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;