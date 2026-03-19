const { stocks, generateHistoricalPrices } = require('../data/mockStocks');

function getPrediction(symbol) {
  const stock = stocks.find(s => s.symbol.toUpperCase() === symbol.toUpperCase());
  if (!stock) return null;

  const history = generateHistoricalPrices(stock.price, 365);
  const prices = history.map(h => h.close);
  
  // Calculate moving averages
  const sma20 = calculateSMA(prices, 20);
  const sma50 = calculateSMA(prices, 50);
  const sma200 = calculateSMA(prices, 200);
  
  // Calculate RSI
  const rsi = calculateRSI(prices, 14);
  
  // Calculate MACD
  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  const macd = ema12 - ema26;
  
  // Momentum
  const momentum = ((stock.price - prices[prices.length - 30]) / prices[prices.length - 30]) * 100;
  
  // Short-term prediction (1-2 weeks)
  let shortTermTrend, shortTermOutlook;
  if (rsi > 70) {
    shortTermTrend = 'Bearish';
    shortTermOutlook = 'Overbought conditions suggest a potential pullback in the near term.';
  } else if (rsi < 30) {
    shortTermTrend = 'Bullish';
    shortTermOutlook = 'Oversold conditions indicate a potential bounce-back.';
  } else if (macd > 0 && momentum > 2) {
    shortTermTrend = 'Bullish';
    shortTermOutlook = 'Positive MACD and momentum support upward movement.';
  } else if (macd < 0 && momentum < -2) {
    shortTermTrend = 'Bearish';
    shortTermOutlook = 'Negative MACD and declining momentum signal downside.';
  } else {
    shortTermTrend = 'Sideways';
    shortTermOutlook = 'No clear directional signal. Stock likely to consolidate.';
  }
  
  // Long-term prediction (3-12 months)
  let longTermTrend, longTermOutlook;
  const avgGrowth = stock.revenueGrowth.reduce((a, b) => a + b, 0) / stock.revenueGrowth.length;
  
  if (stock.price > sma200 && avgGrowth > 10 && stock.roe > 15) {
    longTermTrend = 'Bullish';
    longTermOutlook = 'Trading above 200-DMA with strong fundamentals. Long-term uptrend intact.';
  } else if (stock.price < sma200 && avgGrowth < 5) {
    longTermTrend = 'Bearish';
    longTermOutlook = 'Trading below 200-DMA with weakening growth. Caution advised.';
  } else {
    longTermTrend = 'Neutral';
    longTermOutlook = 'Mixed signals. Fundamentals are okay but price action is indecisive.';
  }
  
  // Support and resistance
  const recentPrices = prices.slice(-60);
  const support = Math.min(...recentPrices) * 0.98;
  const resistance = Math.max(...recentPrices) * 1.02;
  
  // Price targets
  const bullTarget = stock.price * (1 + avgGrowth / 100);
  const bearTarget = stock.price * (1 - Math.abs(stock.changePercent * 3) / 100);
  
  return {
    symbol: stock.symbol,
    name: stock.name,
    currentPrice: stock.price,
    technicals: {
      sma20: +sma20.toFixed(2),
      sma50: +sma50.toFixed(2),
      sma200: +sma200.toFixed(2),
      rsi: +rsi.toFixed(1),
      macd: +macd.toFixed(2),
      momentum: +momentum.toFixed(2)
    },
    shortTerm: { trend: shortTermTrend, outlook: shortTermOutlook, period: '1-2 weeks' },
    longTerm: { trend: longTermTrend, outlook: longTermOutlook, period: '3-12 months' },
    levels: {
      support: +support.toFixed(2),
      resistance: +resistance.toFixed(2),
      bullTarget: +bullTarget.toFixed(2),
      bearTarget: +bearTarget.toFixed(2)
    },
    movingAverages: history.slice(-90).map((h, i, arr) => ({
      date: h.date,
      close: h.close,
      sma20: i >= 19 ? +(arr.slice(i - 19, i + 1).reduce((sum, x) => sum + x.close, 0) / 20).toFixed(2) : null,
      sma50: i >= 49 ? +(arr.slice(i - 49, i + 1).reduce((sum, x) => sum + x.close, 0) / 50).toFixed(2) : null,
    })),
    generatedAt: new Date().toISOString()
  };
}

function calculateSMA(prices, period) {
  if (prices.length < period) return prices[prices.length - 1];
  const slice = prices.slice(-period);
  return slice.reduce((sum, p) => sum + p, 0) / period;
}

function calculateEMA(prices, period) {
  if (prices.length < period) return prices[prices.length - 1];
  const k = 2 / (period + 1);
  let ema = prices.slice(0, period).reduce((sum, p) => sum + p, 0) / period;
  for (let i = period; i < prices.length; i++) {
    ema = prices[i] * k + ema * (1 - k);
  }
  return ema;
}

function calculateRSI(prices, period = 14) {
  if (prices.length < period + 1) return 50;
  let gains = 0, losses = 0;
  for (let i = prices.length - period; i < prices.length; i++) {
    const diff = prices[i] - prices[i - 1];
    if (diff > 0) gains += diff;
    else losses -= diff;
  }
  const avgGain = gains / period;
  const avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

module.exports = { getPrediction };
