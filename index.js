import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import router from './routes/router.js';
import connectDB from './helper/db.js';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  process.env.ORIGIN,
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// Middleware to parse JSON
app.use(express.json());

// Sample route
app.use('/', router);
connectDB();

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});