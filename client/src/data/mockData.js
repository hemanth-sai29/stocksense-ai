// Client-side mock data for when the backend API is unavailable (e.g. Firebase Hosting)
export const mockStocks = [
  {
    symbol: 'RELIANCE', name: 'Reliance Industries Ltd', exchange: 'NSE',
    sector: 'Energy', industry: 'Oil & Gas Refining',
    price: 2847.50, change: 32.15, changePercent: 1.14,
    marketCap: 1925000, capCategory: 'Large Cap',
    pe: 28.4, eps: 100.26, roe: 14.8, debtToEquity: 0.39,
    week52High: 3024.90, week52Low: 2220.30,
    volume: 12453200, avgVolume: 10200000, dividend: 10.00, dividendYield: 0.35,
    bookValue: 1145.20, priceToBook: 2.49, beta: 1.12, faceValue: 10,
    strengths: ['Diversified business portfolio', 'Strong cash flow generation', 'Market leader in telecom (Jio)'],
    weaknesses: ['High capex requirements', 'Commodity price dependence'],
    description: 'Reliance Industries is India\'s largest private sector company.'
  },
  {
    symbol: 'TCS', name: 'Tata Consultancy Services Ltd', exchange: 'NSE',
    sector: 'Information Technology', industry: 'IT Services & Consulting',
    price: 3956.80, change: -18.40, changePercent: -0.46,
    marketCap: 1440000, capCategory: 'Large Cap',
    pe: 32.1, eps: 123.27, roe: 48.6, debtToEquity: 0.05,
    week52High: 4256.00, week52Low: 3311.00,
    volume: 4521300, avgVolume: 3800000, dividend: 75.00, dividendYield: 1.90,
    bookValue: 278.50, priceToBook: 14.21, beta: 0.72, faceValue: 1,
    strengths: ['Industry-leading margins', 'Zero debt company', 'Strong brand & client base'],
    weaknesses: ['Attrition challenges', 'Currency fluctuation risks'],
    description: 'TCS is a global leader in IT services with operations in 150+ locations.'
  },
  {
    symbol: 'INFY', name: 'Infosys Ltd', exchange: 'NSE',
    sector: 'Information Technology', industry: 'IT Services & Consulting',
    price: 1823.45, change: 12.30, changePercent: 0.68,
    marketCap: 756000, capCategory: 'Large Cap',
    pe: 29.5, eps: 61.81, roe: 32.4, debtToEquity: 0.08,
    week52High: 1978.00, week52Low: 1358.00,
    volume: 8932100, avgVolume: 7500000, dividend: 34.00, dividendYield: 1.86,
    bookValue: 204.30, priceToBook: 8.93, beta: 0.85, faceValue: 5,
    strengths: ['Strong digital revenue growth', 'Healthy margins', 'Robust deal pipeline'],
    weaknesses: ['Key client concentration', 'Visa policy changes risk'],
    description: 'Infosys is a global leader in next-generation digital services and consulting.'
  },
  {
    symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', exchange: 'NSE',
    sector: 'Financial Services', industry: 'Private Banking',
    price: 1689.25, change: 8.90, changePercent: 0.53,
    marketCap: 1280000, capCategory: 'Large Cap',
    pe: 19.8, eps: 85.32, roe: 16.9, debtToEquity: 6.82,
    week52High: 1794.00, week52Low: 1363.55,
    volume: 9843200, avgVolume: 8200000, dividend: 19.50, dividendYield: 1.15,
    bookValue: 528.90, priceToBook: 3.19, beta: 0.95, faceValue: 1,
    strengths: ['Best-in-class asset quality', 'Strong retail franchise', 'Digital banking leader'],
    weaknesses: ['HDFC merger integration risks', 'Rising competition from fintechs'],
    description: 'HDFC Bank is India\'s largest private sector bank by assets.'
  },
  {
    symbol: 'ZOMATO', name: 'Zomato Ltd', exchange: 'NSE',
    sector: 'Internet', industry: 'Food Delivery & Quick Commerce',
    price: 245.60, change: 8.90, changePercent: 3.76,
    marketCap: 215000, capCategory: 'Large Cap',
    pe: 320.0, eps: 0.77, roe: 2.1, debtToEquity: 0.01,
    week52High: 304.70, week52Low: 121.50,
    volume: 25643200, avgVolume: 22000000, dividend: 0, dividendYield: 0,
    bookValue: 32.40, priceToBook: 7.58, beta: 1.65, faceValue: 1,
    strengths: ['Market leader in food delivery', 'Blinkit quick commerce growth', 'Turning profitable'],
    weaknesses: ['High valuation', 'Limited profitability track record'],
    description: 'Zomato is India\'s leading food delivery and quick commerce platform.'
  },
  {
    symbol: 'TATAMOTORS', name: 'Tata Motors Ltd', exchange: 'NSE',
    sector: 'Automobile', industry: 'Commercial & Passenger Vehicles',
    price: 945.30, change: 15.70, changePercent: 1.69,
    marketCap: 348000, capCategory: 'Large Cap',
    pe: 8.5, eps: 111.21, roe: 31.2, debtToEquity: 1.12,
    week52High: 1179.00, week52Low: 690.55,
    volume: 14320100, avgVolume: 12000000, dividend: 6.00, dividendYield: 0.63,
    bookValue: 398.30, priceToBook: 2.37, beta: 1.55, faceValue: 2,
    strengths: ['JLR luxury brand strength', 'EV leadership in India', 'CV market leader'],
    weaknesses: ['High debt levels', 'Cyclical business'],
    description: 'Tata Motors is a leading global automobile manufacturer.'
  },
  {
    symbol: 'WIPRO', name: 'Wipro Ltd', exchange: 'NSE',
    sector: 'Information Technology', industry: 'IT Services & Consulting',
    price: 478.90, change: -3.75, changePercent: -0.78,
    marketCap: 250000, capCategory: 'Large Cap',
    pe: 23.4, eps: 20.47, roe: 16.2, debtToEquity: 0.18,
    week52High: 542.00, week52Low: 380.20,
    volume: 6543200, avgVolume: 5200000, dividend: 6.00, dividendYield: 1.25,
    bookValue: 135.40, priceToBook: 3.54, beta: 0.92, faceValue: 2,
    strengths: ['Strong consulting capabilities', 'Growing cloud business'],
    weaknesses: ['Revenue growth slowdown', 'Margin pressure'],
    description: 'Wipro is a leading global IT, consulting, and business process services company.'
  },
  {
    symbol: 'SBIN', name: 'State Bank of India', exchange: 'NSE',
    sector: 'Financial Services', industry: 'Public Banking',
    price: 782.60, change: 5.45, changePercent: 0.70,
    marketCap: 698000, capCategory: 'Large Cap',
    pe: 10.2, eps: 76.73, roe: 20.5, debtToEquity: 12.45,
    week52High: 912.00, week52Low: 600.85,
    volume: 18432100, avgVolume: 15000000, dividend: 13.70, dividendYield: 1.75,
    bookValue: 410.20, priceToBook: 1.91, beta: 1.35, faceValue: 1,
    strengths: ['Largest bank network in India', 'Improving asset quality', 'Strong government backing'],
    weaknesses: ['Government ownership constraints', 'NPA legacy issues'],
    description: 'SBI is India\'s largest public sector bank.'
  },
  {
    symbol: 'ITC', name: 'ITC Ltd', exchange: 'NSE',
    sector: 'FMCG', industry: 'Cigarettes & Tobacco',
    price: 468.35, change: -2.10, changePercent: -0.45,
    marketCap: 585000, capCategory: 'Large Cap',
    pe: 27.8, eps: 16.85, roe: 28.9, debtToEquity: 0.01,
    week52High: 528.00, week52Low: 399.35,
    volume: 15230400, avgVolume: 12500000, dividend: 13.75, dividendYield: 2.94,
    bookValue: 62.80, priceToBook: 7.46, beta: 0.68, faceValue: 1,
    strengths: ['Virtually debt-free', 'High dividend yield', 'Strong FMCG brand portfolio'],
    weaknesses: ['Cigarette business ESG concerns', 'FMCG margins lower than peers'],
    description: 'ITC is a diversified conglomerate with businesses spanning FMCG, hotels, and more.'
  },
  {
    symbol: 'MARUTI', name: 'Maruti Suzuki India Ltd', exchange: 'NSE',
    sector: 'Automobile', industry: 'Passenger Vehicles',
    price: 12456.00, change: 145.80, changePercent: 1.18,
    marketCap: 390000, capCategory: 'Large Cap',
    pe: 30.2, eps: 412.45, roe: 18.4, debtToEquity: 0.02,
    week52High: 13680.00, week52Low: 9830.00,
    volume: 1234500, avgVolume: 1000000, dividend: 90.00, dividendYield: 0.72,
    bookValue: 2345.60, priceToBook: 5.31, beta: 0.92, faceValue: 5,
    strengths: ['Market leader in PV segment', 'Strong brand recall', 'Virtually debt-free'],
    weaknesses: ['Slow EV transition', 'Premium segment weak'],
    description: 'Maruti Suzuki is India\'s largest passenger car manufacturer.'
  }
];

export const mockIndices = {
  nifty50: { name: 'NIFTY 50', value: 23145.40, change: 128.50, changePercent: 0.56 },
  sensex: { name: 'SENSEX', value: 76532.80, change: 425.30, changePercent: 0.56 },
  niftyBank: { name: 'NIFTY Bank', value: 48976.20, change: 312.80, changePercent: 0.64 },
  niftyIT: { name: 'NIFTY IT', value: 38456.10, change: -145.20, changePercent: -0.38 },
  niftyPharma: { name: 'NIFTY Pharma', value: 19234.60, change: 87.40, changePercent: 0.46 }
};

export const mockSectors = [
  { name: 'Information Technology', change: -0.38, marketCap: 2844000 },
  { name: 'Financial Services', change: 0.64, marketCap: 3226000 },
  { name: 'Energy', change: 1.14, marketCap: 2052000 },
  { name: 'FMCG', change: -0.45, marketCap: 1232000 },
  { name: 'Automobile', change: 1.44, marketCap: 738000 },
  { name: 'Healthcare', change: 0.69, marketCap: 506000 },
  { name: 'Telecom', change: 1.48, marketCap: 920000 },
  { name: 'Internet', change: 3.76, marketCap: 215000 }
];

export const mockGainers = mockStocks.filter(s => s.changePercent > 0).sort((a, b) => b.changePercent - a.changePercent).slice(0, 5);
export const mockLosers = mockStocks.filter(s => s.changePercent < 0).sort((a, b) => a.changePercent - b.changePercent).slice(0, 5);

export const mockNews = [
  { id: 1, title: 'NIFTY 50 Gains 0.56% as IT and Banking Stocks Rally', source: 'Economic Times', time: '2h ago', sentiment: 'positive', url: '#' },
  { id: 2, title: 'TCS Reports Strong Q3 Results, Beats Estimates', source: 'Moneycontrol', time: '3h ago', sentiment: 'positive', url: '#' },
  { id: 3, title: 'Zomato Stock Up 3.76% After Strong Blinkit Growth Data', source: 'BusinessLine', time: '4h ago', sentiment: 'positive', url: '#' },
  { id: 4, title: 'RBI Keeps Repo Rate Unchanged at 6.5%, Markets React', source: 'Financial Express', time: '5h ago', sentiment: 'neutral', url: '#' },
  { id: 5, title: 'Wipro Under Pressure as Revenue Growth Slows in Q3', source: 'Mint', time: '6h ago', sentiment: 'negative', url: '#' }
];
