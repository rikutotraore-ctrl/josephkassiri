import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg'; // Assuming using PostgreSQL
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// Example function with fixed SQL query and parameterization
async function fetchData(req: Request, res: Response): Promise<void> {
  const limit = req.query.limit ? Number(req.query.limit) : 10;
  
  try {
    const result = await pool.query('SELECT id, name, email FROM users ORDER BY created_at DESC LIMIT $1', [limit]);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Database query error:", error);
    res.status(500).json({ error: 'An error occurred while fetching data.' });
  }
}

// Auth middleware
function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.headers['authorization'];
  if (token) {
    // Validate token logic here
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

// Other functions and logic...

// Example error handling
app.get('/users', authenticate, fetchData);