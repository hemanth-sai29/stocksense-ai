const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());

// Connect to MongoDB (non-blocking)
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/stocks', require('./routes/stocks'));
app.use('/api/news', require('./routes/news'));
app.use('/api/sentiment', require('./routes/sentiment'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/watchlist', require('./routes/watchlist'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'StockSense AI API', timestamp: new Date().toISOString() });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// Only start the local server when NOT running as a Cloud Function
if (process.env.NODE_ENV !== 'production' && require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n🚀 StockSense AI Server running on port ${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api/stocks`);
    console.log(`📰 News: http://localhost:${PORT}/api/news/market`);
    console.log(`🧠 AI: http://localhost:${PORT}/api/ai/recommendation/RELIANCE\n`);
  });
}

module.exports = app;
