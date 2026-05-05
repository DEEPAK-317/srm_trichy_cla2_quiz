const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Root endpoint so the browser doesn't show "Cannot GET /"
app.get('/', (req, res) => {
  res.send(`
    <h1>Quiz Backend API is Running!</h1>
    <p>Endpoints:</p>
    <ul>
      <li>API Endpoint to fetch results: <a href="/results">GET /results</a></li>
      <li>API Endpoint to save results: POST /save-result</li>
      <li>API Endpoint to register: POST /register</li>
      <li>API Endpoint to login: POST /login</li>
    </ul>
    <p>Please open your <b>frontend HTML file</b> directly in your browser.</p>
  `);
});

// Initialize PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.connect((err, client, release) => {
  if (err) console.error('Error acquiring client', err.stack);
  else { console.log('Successfully connected to Neon PostgreSQL database.'); release(); }
});

// POST /register -> register a student
app.post('/register', async (req, res) => {
  const { reg, name, cls, dob, email, pw } = req.body;
  if (!reg || !name || !pw) return res.status(400).json({ error: 'Missing required fields' });

  try {
    const query = `
      INSERT INTO students (reg, name, cls, dob, email, pw)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING reg, name, cls;
    `;
    const values = [reg, name, cls, dob, email, pw];
    const result = await pool.query(query, values);
    res.status(201).json({ message: 'Registered successfully', student: result.rows[0] });
  } catch (error) {
    if (error.code === '23505') { // unique violation
      return res.status(409).json({ error: 'Registration number already exists' });
    }
    res.status(500).json({ error: 'Failed to register' });
  }
});

// POST /login -> student login
app.post('/login', async (req, res) => {
  const { reg, pw } = req.body;
  if (!reg || !pw) return res.status(400).json({ error: 'Missing required fields' });

  try {
    const query = `SELECT reg, name, cls, dob, email FROM students WHERE reg = $1 AND pw = $2;`;
    const result = await pool.query(query, [reg, pw]);
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid registration number or password' });
    }
    
    // Check if already taken the quiz
    const resultQuery = `SELECT id FROM results WHERE reg = $1;`;
    const checkTaken = await pool.query(resultQuery, [reg]);
    if (checkTaken.rows.length > 0) {
      return res.status(403).json({ error: 'You have already completed this assessment. Multiple attempts are not allowed.' });
    }
    
    res.status(200).json({ message: 'Login successful', student: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to login' });
  }
});

// POST /save-result -> store quiz results
app.post('/save-result', async (req, res) => {
  const { name, reg, className, correct, percentage, grade, answers } = req.body;
  
  if (!name || !reg) {
    return res.status(400).json({ error: 'Name and registration number are required' });
  }

  try {
    const query = `
      INSERT INTO results (name, reg, class, correct, percentage, grade, answers)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *;
    `;
    const values = [name, reg, className, correct, percentage, grade, JSON.stringify(answers)];
    
    const result = await pool.query(query, values);
    res.status(201).json({ message: 'Result saved successfully', data: result.rows[0] });
  } catch (error) {
    console.error('Error saving result:', error);
    res.status(500).json({ error: 'Failed to save result' });
  }
});

// GET /results -> fetch all results for admin dashboard
app.get('/results', async (req, res) => {
  try {
    const query = `SELECT * FROM results ORDER BY created_at DESC;`;
    const result = await pool.query(query);
    res.status(200).json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch results' });
  }
});

// DELETE /clear-data -> delete all results and students
app.delete('/clear-data', async (req, res) => {
  try {
    await pool.query(`DELETE FROM results;`);
    await pool.query(`DELETE FROM students;`);
    res.status(200).json({ message: 'All data cleared successfully' });
  } catch (error) {
    console.error('Error clearing data:', error);
    res.status(500).json({ error: 'Failed to clear data' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

module.exports = app;
