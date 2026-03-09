require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./src/config/db');

const app = express();
const PORT = process.env.PORT || 5001;

// ── Connect to MongoDB ──
connectDB();

// ── Middleware ──
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// ── Health check route ──
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const userRoutes = require('./src/routes/userRoutes');
app.use('/api', userRoutes);

// ── Start server ──
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});