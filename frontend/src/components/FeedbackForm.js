import React, { useState } from 'react';
import axios from 'axios';

const FeedbackForm = ({ onFeedbackSubmitted }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    courseCode: '',
    comments: '',
    rating: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Student Name validation - no numbers allowed
    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    } else if (/\d/.test(formData.studentName)) {
      newErrors.studentName = 'Student name cannot contain numbers';
    } else if (formData.studentName.trim().length < 2) {
      newErrors.studentName = 'Student name must be at least 2 characters long';
    }

    // Course Code validation
    if (!formData.courseCode.trim()) {
      newErrors.courseCode = 'Course code is required';
    } else if (formData.courseCode.trim().length < 2) {
      newErrors.courseCode = 'Course code must be at least 2 characters long';
    }

    // Comments validation
    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required';
    } else if (formData.comments.trim().length < 10) {
      newErrors.comments = 'Comments must be at least 10 characters long';
    }

    // Rating validation
    if (!formData.rating) {
      newErrors.rating = 'Rating is required';
    } else if (formData.rating < 1 || formData.rating > 5) {
      newErrors.rating = 'Rating must be between 1 and 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Special validation for studentName field
    if (name === 'studentName') {
      // Allow only letters, spaces, and hyphens
      const lettersOnly = value.replace(/[^a-zA-Z\s-]/g, '');
      setFormData(prev => ({
        ...prev,
        [name]: lettersOnly
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post('http://localhost:5000/api/feedback', {
        ...formData,
        rating: parseInt(formData.rating)
      });

      // Reset form
      setFormData({
        studentName: '',
        courseCode: '',
        comments: '',
        rating: ''
      });
      setErrors({});

      // Notify parent component
      if (onFeedbackSubmitted) {
        onFeedbackSubmitted(response.data);
      }

      alert('Feedback submitted successfully!');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Error submitting feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <div className="form-group">
        <label htmlFor="studentName">Student Name *</label>
        <input
          type="text"
          id="studentName"
          name="studentName"
          value={formData.studentName}
          onChange={handleChange}
          className={errors.studentName ? 'error' : ''}
          placeholder="Enter your full name (letters only)"
        />
        {errors.studentName && <span className="error-message">{errors.studentName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="courseCode">Course Code *</label>
        <input
          type="text"
          id="courseCode"
          name="courseCode"
          value={formData.courseCode}
          onChange={handleChange}
          className={errors.courseCode ? 'error' : ''}
          placeholder="e.g., CS101, MATH202"
        />
        {errors.courseCode && <span className="error-message">{errors.courseCode}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="comments">Comments *</label>
        <textarea
          id="comments"
          name="comments"
          value={formData.comments}
          onChange={handleChange}
          rows="4"
          className={errors.comments ? 'error' : ''}
          placeholder="Enter your detailed feedback about the course (minimum 10 characters)"
        />
        {errors.comments && <span className="error-message">{errors.comments}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="rating">Rating (1-5) *</label>
        <select
          id="rating"
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          className={errors.rating ? 'error' : ''}
        >
          <option value="">Select Rating</option>
          <option value="1">1 - Poor</option>
          <option value="2">2 - Fair</option>
          <option value="3">3 - Good</option>
          <option value="4">4 - Very Good</option>
          <option value="5">5 - Excellent</option>
        </select>
        {errors.rating && <span className="error-message">{errors.rating}</span>}
      </div>

      <button type="submit" disabled={isSubmitting} className="submit-btn">
        {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
};

export default FeedbackForm;