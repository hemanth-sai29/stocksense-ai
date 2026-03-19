const express = require('express');
const router = express.Router();
const stockService = require('../services/stockService');

router.get('/', (req, res) => {
  res.json(stockService.getAllStocks());
});

router.get('/search', (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  res.json(stockService.searchStocks(q));
});

router.get('/indices', (req, res) => {
  res.json(stockService.getIndices());
});

router.get('/sectors', (req, res) => {
  res.json(stockService.getSectors());
});

router.get('/gainers', (req, res) => {
  res.json(stockService.getTopGainers());
});

router.get('/losers', (req, res) => {
  res.json(stockService.getTopLosers());
});

router.get('/:symbol', (req, res) => {
  const stock = stockService.getStockBySymbol(req.params.symbol);
  if (!stock) return res.status(404).json({ message: 'Stock not found' });
  res.json(stock);
});

router.get('/:symbol/history', (req, res) => {
  const { period = '1Y' } = req.query;
  const history = stockService.getStockHistory(req.params.symbol, period);
  if (!history) return res.status(404).json({ message: 'Stock not found' });
  res.json(history);
});

router.get('/:symbol/fundamentals', (req, res) => {
  const fundamentals = stockService.getStockFundamentals(req.params.symbol);
  if (!fundamentals) return res.status(404).json({ message: 'Stock not found' });
  res.json(fundamentals);
});

router.get('/:symbol/classify', (req, res) => {
  const classification = stockService.classifyStock(req.params.symbol);
  if (!classification) return res.status(404).json({ message: 'Stock not found' });
  res.json(classification);
});

module.exports = router;
