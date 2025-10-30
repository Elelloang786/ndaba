const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes

// GET all feedback
app.get('/api/feedback', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM feedback ORDER BY createdAt DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST new feedback
app.post('/api/feedback', async (req, res) => {
  const { studentName, courseCode, comments, rating } = req.body;

  // Validation
  if (!studentName || !courseCode || !comments || !rating) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO feedback (studentName, courseCode, comments, rating) VALUES ($1, $2, $3, $4) RETURNING *',
      [studentName, courseCode, comments, rating]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE feedback
app.delete('/api/feedback/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM feedback WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Feedback not found' });
    }
    
    res.json({ message: 'Feedback deleted successfully', deletedFeedback: result.rows[0] });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Dashboard stats
app.get('/api/dashboard', async (req, res) => {
  try {
    const totalFeedback = await pool.query('SELECT COUNT(*) FROM feedback');
    const averageRating = await pool.query('SELECT AVG(rating) FROM feedback');
    const courseStats = await pool.query(`
      SELECT courseCode, COUNT(*) as count, AVG(rating) as avgRating 
      FROM feedback 
      GROUP BY courseCode
    `);

    res.json({
      totalFeedback: parseInt(totalFeedback.rows[0].count),
      averageRating: parseFloat(averageRating.rows[0].avg) || 0,
      courseStats: courseStats.rows
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});