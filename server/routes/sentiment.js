const express = require('express');
const router = express.Router();
const { getSentimentAnalysis } = require('../services/sentimentService');

router.get('/:symbol', (req, res) => {
  const sentiment = getSentimentAnalysis(req.params.symbol);
  if (!sentiment) return res.status(404).json({ message: 'Stock not found' });
  res.json(sentiment);
});

module.exports = router;
