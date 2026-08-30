import express from 'express';
import router from './routes/router.js';
import connectDB from './helper/db.js';
import cors from 'cors';


const app = express();
const PORT = 3000;

app.use(cors({
  origin: 'http://localhost:5173', // your Vite dev server
  credentials: true, // only needed if you switch to cookies later
}));


// Middleware to parse JSON
app.use(express.json());

// Sample route
app.use('/', router);
connectDB()

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
