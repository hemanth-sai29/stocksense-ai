const { stocks } = require('../data/mockStocks');

const opinions = {
  positive: [
    'Strong fundamentals, buying on every dip 🚀',
    'Management execution has been phenomenal this quarter',
    'Best stock in the sector, long term compounder 💎',
    'Undervalued at current levels, analysts raising targets',
    'Institutional buying increasing, smart money is accumulating',
    'Breakout confirmation on charts, momentum building',
    'Results beat expectations, growth story intact',
    'This one\'s a multibagger in the making',
    'Excellent quarterly numbers, margins expanding',
  ],
  negative: [
    'Overvalued at these levels, time to book profits 📉',
    'Management hasn\'t delivered on promises, losing confidence',
    'Competition intensifying, moat narrowing',
    'FIIs dumping this stock consistently',
    'Technical breakdown below key support levels',
    'Earnings miss expected, guidance disappointing',
    'Corporate governance issues concerning',
    'Too much debt, balance sheet stretched',
  ],
  neutral: [
    'Wait and watch approach, sitting on sidelines',
    'Consolidating at current levels, needs catalyst',
    'Mixed signals - good revenue but margins under pressure',
    'Sector rotation happening, be cautious',
    'Fair valued currently, no rush to buy or sell',
  ]
};

const platforms = ['Twitter/X', 'Reddit (r/IndianStreetBets)', 'Reddit (r/IndianStockMarket)', 'StockTwits', 'Moneycontrol Forums', 'TradingView'];

function getSentimentAnalysis(symbol) {
  const stock = stocks.find(s => s.symbol === symbol);
  if (!stock) return null;

  // Generate sentiment based on stock performance
  let positiveBase = 50;
  if (stock.changePercent > 1) positiveBase = 65;
  else if (stock.changePercent > 0) positiveBase = 55;
  else if (stock.changePercent < -1) positiveBase = 35;
  else if (stock.changePercent < 0) positiveBase = 42;

  // Adjust for fundamentals
  if (stock.roe > 20) positiveBase += 5;
  if (stock.debtToEquity < 0.3) positiveBase += 3;
  if (stock.pe > 50) positiveBase -= 5;

  const positive = Math.min(Math.max(positiveBase + Math.floor(Math.random() * 10 - 5), 15), 85);
  const negative = Math.min(Math.max(100 - positive - Math.floor(Math.random() * 20 + 5), 5), 50);
  const neutral = 100 - positive - negative;

  // Generate trending opinions
  const trendingPositive = opinions.positive.sort(() => Math.random() - 0.5).slice(0, 3).map((text, i) => ({
    id: `op-p-${i}`, text, sentiment: 'positive',
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    likes: Math.floor(Math.random() * 500) + 50,
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString()
  }));

  const trendingNegative = opinions.negative.sort(() => Math.random() - 0.5).slice(0, 2).map((text, i) => ({
    id: `op-n-${i}`, text, sentiment: 'negative',
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    likes: Math.floor(Math.random() * 300) + 20,
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString()
  }));

  const trendingNeutral = opinions.neutral.sort(() => Math.random() - 0.5).slice(0, 2).map((text, i) => ({
    id: `op-u-${i}`, text, sentiment: 'neutral',
    platform: platforms[Math.floor(Math.random() * platforms.length)],
    likes: Math.floor(Math.random() * 200) + 10,
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 2).toISOString()
  }));

  const totalMentions = Math.floor(Math.random() * 5000) + 500;

  return {
    symbol: stock.symbol,
    name: stock.name,
    sentiment: { positive, negative, neutral },
    totalMentions,
    overallSentiment: positive > 55 ? 'Bullish' : positive < 40 ? 'Bearish' : 'Mixed',
    trendingOpinions: [...trendingPositive, ...trendingNegative, ...trendingNeutral].sort((a, b) => b.likes - a.likes),
    platformBreakdown: platforms.slice(0, 4).map(p => ({
      platform: p,
      mentions: Math.floor(Math.random() * 1000) + 100,
      sentiment: positive > 55 ? 'Bullish' : positive < 40 ? 'Bearish' : 'Mixed'
    })),
    lastUpdated: new Date().toISOString()
  };
}

module.exports = { getSentimentAnalysis };
