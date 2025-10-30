const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// Create feedback table if it doesn't exist
const createTable = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS feedback (
      id SERIAL PRIMARY KEY,
      studentName VARCHAR(100) NOT NULL,
      courseCode VARCHAR(20) NOT NULL,
      comments TEXT NOT NULL,
      rating INTEGER CHECK (rating >= 1 AND rating <= 5) NOT NULL,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  
  try {
    await pool.query(queryText);
    console.log('Feedback table created or already exists');
  } catch (error) {
    console.error('Error creating table:', error);
  }
};

createTable();

module.exports = pool;