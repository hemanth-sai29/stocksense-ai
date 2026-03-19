const express = require('express');
const router = express.Router();
const { generateNews, getMarketNews } = require('../services/newsService');

router.get('/market', (req, res) => {
  res.json(getMarketNews());
});

router.get('/:symbol', (req, res) => {
  const { category } = req.query;
  let news = generateNews(req.params.symbol);
  if (category) news = news.filter(n => n.category === category);
  res.json(news);
});

module.exports = router;
