const { stocks } = require('../data/mockStocks');
const { getSentimentAnalysis } = require('./sentimentService');

function getRecommendation(symbol) {
  const stock = stocks.find(s => s.symbol.toUpperCase() === symbol.toUpperCase());
  if (!stock) return null;

  const sentiment = getSentimentAnalysis(symbol);
  
  // Score fundamentals (0-100)
  let fundamentalScore = 50;
  
  // ROE scoring
  if (stock.roe > 25) fundamentalScore += 15;
  else if (stock.roe > 15) fundamentalScore += 8;
  else if (stock.roe < 10) fundamentalScore -= 10;
  
  // Debt scoring
  if (stock.debtToEquity < 0.1) fundamentalScore += 12;
  else if (stock.debtToEquity < 0.5) fundamentalScore += 6;
  else if (stock.debtToEquity > 2) fundamentalScore -= 12;
  else if (stock.debtToEquity > 1) fundamentalScore -= 6;
  
  // PE scoring
  if (stock.pe < 15) fundamentalScore += 10;
  else if (stock.pe < 25) fundamentalScore += 5;
  else if (stock.pe > 60) fundamentalScore -= 10;
  else if (stock.pe > 40) fundamentalScore -= 5;
  
  // Growth scoring
  const avgRevenueGrowth = stock.revenueGrowth.reduce((a, b) => a + b, 0) / stock.revenueGrowth.length;
  const avgProfitGrowth = stock.profitGrowth.filter(g => g > 0).reduce((a, b) => a + b, 0) / stock.profitGrowth.filter(g => g > 0).length || 0;
  
  if (avgRevenueGrowth > 15) fundamentalScore += 10;
  else if (avgRevenueGrowth > 8) fundamentalScore += 5;
  else if (avgRevenueGrowth < 3) fundamentalScore -= 8;
  
  if (avgProfitGrowth > 20) fundamentalScore += 8;
  else if (avgProfitGrowth > 10) fundamentalScore += 4;
  
  // Dividend scoring
  if (stock.dividendYield > 2) fundamentalScore += 5;
  
  // Sentiment score (0-100)
  const sentimentScore = sentiment.sentiment.positive;
  
  // Price trend score (0-100)
  let trendScore = 50;
  if (stock.changePercent > 2) trendScore = 75;
  else if (stock.changePercent > 0) trendScore = 60;
  else if (stock.changePercent < -2) trendScore = 25;
  else if (stock.changePercent < 0) trendScore = 40;
  
  // 52-week position
  const range52W = stock.week52High - stock.week52Low;
  const position52W = (stock.price - stock.week52Low) / range52W;
  if (position52W < 0.3) trendScore += 10; // near 52W low - potential value
  else if (position52W > 0.9) trendScore -= 10; // near 52W high - overbought
  
  // Composite score (weighted)
  const compositeScore = Math.round(fundamentalScore * 0.45 + sentimentScore * 0.25 + trendScore * 0.30);
  const confidence = Math.min(Math.max(compositeScore, 15), 92);
  
  // Determine recommendation
  let recommendation, horizon, reasoning = [];
  
  if (compositeScore >= 72) {
    recommendation = 'Strong Buy';
    horizon = 'Long-term (1-3 years)';
    reasoning.push('Strong fundamentals with healthy growth trajectory');
    if (stock.roe > 20) reasoning.push(`High ROE of ${stock.roe}% indicates efficient capital utilization`);
    if (stock.debtToEquity < 0.3) reasoning.push('Low debt levels provide safety margin');
    if (avgRevenueGrowth > 10) reasoning.push(`Consistent revenue growth averaging ${avgRevenueGrowth.toFixed(1)}%`);
    if (sentiment.sentiment.positive > 55) reasoning.push('Positive market sentiment supports upside');
  } else if (compositeScore >= 60) {
    recommendation = 'Buy';
    horizon = 'Mid-term (6-12 months)';
    reasoning.push('Good fundamental profile with room for growth');
    if (stock.roe > 15) reasoning.push(`Decent ROE of ${stock.roe}%`);
    if (avgProfitGrowth > 10) reasoning.push('Healthy profit growth trend');
    if (position52W < 0.5) reasoning.push('Trading below mid-range of 52-week band');
  } else if (compositeScore >= 45) {
    recommendation = 'Hold';
    horizon = 'Monitor closely';
    reasoning.push('Mixed signals - fundamentals are average, await clarity');
    if (stock.pe > 40) reasoning.push(`Valuation (P/E ${stock.pe}x) appears stretched`);
    reasoning.push('Market sentiment is neutral, wait for a clear trend');
  } else if (compositeScore >= 30) {
    recommendation = 'Avoid';
    horizon = 'Wait for better entry';
    reasoning.push('Weak fundamental or sentiment indicators');
    if (stock.debtToEquity > 1) reasoning.push(`High debt-to-equity ratio of ${stock.debtToEquity}`);
    if (avgRevenueGrowth < 5) reasoning.push('Revenue growth has been sluggish');
    if (sentiment.sentiment.negative > 40) reasoning.push('Negative sentiment dominates on social media');
  } else {
    recommendation = 'Sell';
    horizon = 'Exit position';
    reasoning.push('Deteriorating fundamentals and negative outlook');
    reasoning.push('Better opportunities available in the market');
  }

  return {
    symbol: stock.symbol,
    name: stock.name,
    price: stock.price,
    recommendation,
    horizon,
    confidence,
    compositeScore,
    breakdown: {
      fundamental: { score: Math.min(fundamentalScore, 100), weight: '45%' },
      sentiment: { score: sentimentScore, weight: '25%' },
      trend: { score: Math.min(trendScore, 100), weight: '30%' }
    },
    reasoning,
    keyMetrics: {
      pe: stock.pe, roe: stock.roe, debtToEquity: stock.debtToEquity,
      revenueGrowth: avgRevenueGrowth.toFixed(1) + '%',
      profitGrowth: avgProfitGrowth.toFixed(1) + '%',
      dividendYield: stock.dividendYield + '%'
    },
    disclaimer: 'This is AI-generated analysis based on historical data and should not be considered as financial advice. Always conduct your own research and consult a certified financial advisor before making investment decisions.',
    generatedAt: new Date().toISOString()
  };
}

module.exports = { getRecommendation };
