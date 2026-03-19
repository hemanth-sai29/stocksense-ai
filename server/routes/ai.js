const express = require('express');
const router = express.Router();
const { getRecommendation } = require('../services/aiService');
const { getPrediction } = require('../services/predictionService');

router.get('/recommendation/:symbol', (req, res) => {
  const rec = getRecommendation(req.params.symbol);
  if (!rec) return res.status(404).json({ message: 'Stock not found' });
  res.json(rec);
});

router.get('/prediction/:symbol', (req, res) => {
  const pred = getPrediction(req.params.symbol);
  if (!pred) return res.status(404).json({ message: 'Stock not found' });
  res.json(pred);
});

module.exports = router;
