const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Watchlist = require('../models/Watchlist');
const { protect } = require('../middleware/auth');
const { memoryWatchlists } = require('../data/memoryStore');

// Helper to get watchlist based on DB state
const getWatchlistData = async (userId) => {
  if (mongoose.connection.readyState === 1) {
    let watchlist = await Watchlist.findOne({ userId });
    if (!watchlist) {
      watchlist = await Watchlist.create({ userId, stocks: [] });
    }
    return watchlist;
  } else {
    const idStr = userId.toString();
    if (!memoryWatchlists.has(idStr)) {
      memoryWatchlists.set(idStr, { userId: idStr, stocks: [] });
    }
    return memoryWatchlists.get(idStr);
  }
};

// Get user's watchlist
router.get('/', protect, async (req, res) => {
  try {
    const watchlist = await getWatchlistData(req.user._id);
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add stock to watchlist
router.post('/', protect, async (req, res) => {
  try {
    const { symbol } = req.body;
    if (!symbol) return res.status(400).json({ message: 'Symbol is required' });
    
    const upperSymbol = symbol.toUpperCase();
    const isDbConnected = mongoose.connection.readyState === 1;
    
    // Check if it already exists
    const watchlist = await getWatchlistData(req.user._id);
    const exists = watchlist.stocks.find(s => s.symbol === upperSymbol);
    if (exists) return res.status(400).json({ message: 'Stock already in watchlist' });
    
    if (isDbConnected) {
      watchlist.stocks.push({ symbol: upperSymbol });
      await watchlist.save();
    } else {
      watchlist.stocks.push({ symbol: upperSymbol, addedAt: new Date() });
    }
    
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Remove stock from watchlist
router.delete('/:symbol', protect, async (req, res) => {
  try {
    const upperSymbol = req.params.symbol.toUpperCase();
    const isDbConnected = mongoose.connection.readyState === 1;
    
    if (isDbConnected) {
      const watchlist = await Watchlist.findOne({ userId: req.user._id });
      if (!watchlist) return res.status(404).json({ message: 'Watchlist not found' });
      watchlist.stocks = watchlist.stocks.filter(s => s.symbol !== upperSymbol);
      await watchlist.save();
      res.json(watchlist);
    } else {
      const idStr = req.user._id.toString();
      if (!memoryWatchlists.has(idStr)) return res.status(404).json({ message: 'Watchlist not found' });
      
      const watchlist = memoryWatchlists.get(idStr);
      watchlist.stocks = watchlist.stocks.filter(s => s.symbol !== upperSymbol);
      res.json(watchlist);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
