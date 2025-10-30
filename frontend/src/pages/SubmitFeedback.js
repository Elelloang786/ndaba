import React from 'react';
import FeedbackForm from '../components/FeedbackForm';

const SubmitFeedback = () => {
  const handleFeedbackSubmitted = (newFeedback) => {
    // Optional: You can add a success message or redirect
    console.log('New feedback submitted:', newFeedback);
  };

  return (
    <div className="submit-feedback-page">
      <h2>Submit Course Feedback</h2>
      <p className="page-description">
        Share your experience with the course. All fields are required.
      </p>
      <div className="form-container">
        <FeedbackForm onFeedbackSubmitted={handleFeedbackSubmitted} />
      </div>
    </div>
  );
};

export default SubmitFeedback;