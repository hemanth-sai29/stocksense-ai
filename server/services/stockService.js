const { stocks, generateHistoricalPrices, indices, sectors } = require('../data/mockStocks');

class StockService {
  getAllStocks() {
    return stocks.map(s => ({
      symbol: s.symbol, name: s.name, exchange: s.exchange,
      price: s.price, change: s.change, changePercent: s.changePercent,
      marketCap: s.marketCap, capCategory: s.capCategory, sector: s.sector
    }));
  }

  searchStocks(query) {
    const q = query.toLowerCase();
    return stocks
      .filter(s => s.symbol.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.sector.toLowerCase().includes(q))
      .map(s => ({
        symbol: s.symbol, name: s.name, exchange: s.exchange,
        price: s.price, change: s.change, changePercent: s.changePercent,
        marketCap: s.marketCap, capCategory: s.capCategory, sector: s.sector
      }));
  }

  getStockBySymbol(symbol) {
    return stocks.find(s => s.symbol.toUpperCase() === symbol.toUpperCase()) || null;
  }

  getStockHistory(symbol, period = '1Y') {
    const stock = this.getStockBySymbol(symbol);
    if (!stock) return null;
    const days = { '1W': 7, '1M': 30, '3M': 90, '6M': 180, '1Y': 365, '5Y': 1825 }[period] || 365;
    return generateHistoricalPrices(stock.price, days);
  }

  getStockFundamentals(symbol) {
    const stock = this.getStockBySymbol(symbol);
    if (!stock) return null;
    const years = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24'];
    return {
      symbol: stock.symbol, name: stock.name,
      pe: stock.pe, eps: stock.eps, roe: stock.roe, debtToEquity: stock.debtToEquity,
      bookValue: stock.bookValue, priceToBook: stock.priceToBook,
      dividend: stock.dividend, dividendYield: stock.dividendYield,
      revenue: years.map((y, i) => ({ year: y, value: stock.revenue[i] })),
      profit: years.map((y, i) => ({ year: y, value: stock.profit[i] })),
      revenueGrowth: stock.revenueGrowth,
      profitGrowth: stock.profitGrowth,
      assets: stock.assets, liabilities: stock.liabilities, equity: stock.equity,
      strengths: stock.strengths, weaknesses: stock.weaknesses
    };
  }

  getIndices() { return indices; }
  getSectors() { return sectors; }

  getTopGainers() {
    return [...stocks].sort((a, b) => b.changePercent - a.changePercent).slice(0, 5).map(s => ({
      symbol: s.symbol, name: s.name, price: s.price, change: s.change, changePercent: s.changePercent
    }));
  }

  getTopLosers() {
    return [...stocks].sort((a, b) => a.changePercent - b.changePercent).slice(0, 5).map(s => ({
      symbol: s.symbol, name: s.name, price: s.price, change: s.change, changePercent: s.changePercent
    }));
  }

  classifyStock(symbol) {
    const stock = this.getStockBySymbol(symbol);
    if (!stock) return null;
    let risk = 'Medium';
    if (stock.beta > 1.3 || stock.debtToEquity > 2) risk = 'High';
    else if (stock.beta < 0.7 && stock.debtToEquity < 0.3) risk = 'Low';
    return {
      symbol: stock.symbol, name: stock.name,
      capCategory: stock.capCategory, marketCap: stock.marketCap,
      beta: stock.beta, debtToEquity: stock.debtToEquity,
      risk, sector: stock.sector
    };
  }
}

module.exports = new StockService();
