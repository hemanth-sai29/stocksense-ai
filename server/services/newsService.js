const { stocks } = require('../data/mockStocks');

const newsTemplates = {
  company: [
    { title: '{company} reports strong Q3 results, beats street estimates', sentiment: 'positive' },
    { title: '{company} announces strategic partnership with global tech firm', sentiment: 'positive' },
    { title: '{company} board approves dividend of ₹{dividend} per share', sentiment: 'positive' },
    { title: '{company} expands operations with new facility in Gujarat', sentiment: 'positive' },
    { title: '{company} launches innovative product line for Indian market', sentiment: 'positive' },
    { title: '{company} faces regulatory scrutiny over compliance issues', sentiment: 'negative' },
    { title: '{company} CFO resignation raises governance concerns', sentiment: 'negative' },
    { title: '{company} misses revenue target in latest quarter', sentiment: 'negative' },
    { title: '{company} warns of margin pressure amid rising input costs', sentiment: 'negative' },
    { title: '{company} plans to raise ₹5000 crore via QIP', sentiment: 'neutral' },
    { title: '{company} restructures business divisions for better efficiency', sentiment: 'neutral' },
    { title: 'Analysts upgrade {company} target price after management meet', sentiment: 'positive' },
    { title: '{company} stock sees unusual volume spike, traders alert', sentiment: 'neutral' },
  ],
  sector: [
    { title: '{sector} sector outperforms broader market on policy tailwinds', sentiment: 'positive' },
    { title: 'Government announces supportive measures for {sector} industry', sentiment: 'positive' },
    { title: '{sector} stocks rally as demand outlook improves', sentiment: 'positive' },
    { title: '{sector} sector faces headwinds from global slowdown', sentiment: 'negative' },
    { title: 'FIIs reduce exposure in {sector} stocks amid uncertainty', sentiment: 'negative' },
    { title: '{sector} companies report mixed quarterly performance', sentiment: 'neutral' },
    { title: 'Budget 2025: Impact on {sector} sector — key takeaways', sentiment: 'neutral' },
  ],
  market: [
    { title: 'Sensex jumps 400 points as global cues turn positive', sentiment: 'positive' },
    { title: 'Nifty hits fresh all-time high driven by banking stocks', sentiment: 'positive' },
    { title: 'RBI keeps repo rate unchanged at 6.5%, maintains neutral stance', sentiment: 'neutral' },
    { title: 'FII outflows continue for 5th consecutive month', sentiment: 'negative' },
    { title: 'India GDP growth beats estimates at 7.2% for Q3', sentiment: 'positive' },
    { title: 'Global markets tumble on US recession fears', sentiment: 'negative' },
    { title: 'Rupee strengthens against dollar on strong capital inflows', sentiment: 'positive' },
    { title: 'Market volatility index spikes amid geopolitical tensions', sentiment: 'negative' },
    { title: 'Mutual fund SIP inflows cross ₹20,000 crore in March', sentiment: 'positive' },
    { title: 'SEBI introduces new rules for derivative trading', sentiment: 'neutral' },
  ]
};

const sources = ['Economic Times', 'Moneycontrol', 'Livemint', 'Business Standard', 'NDTV Profit', 'Reuters', 'Bloomberg Quint'];

function generateNews(symbol) {
  const stock = stocks.find(s => s.symbol === symbol);
  if (!stock) return [];
  
  const news = [];
  const now = new Date();
  
  // Company news
  const companyNews = newsTemplates.company.sort(() => Math.random() - 0.5).slice(0, 5);
  companyNews.forEach((tmpl, i) => {
    const date = new Date(now); date.setHours(date.getHours() - i * 3 - Math.floor(Math.random() * 12));
    news.push({
      id: `news-${symbol}-c-${i}`,
      title: tmpl.title.replace('{company}', stock.name.split(' ')[0]).replace('{dividend}', stock.dividend),
      category: 'company', sentiment: tmpl.sentiment,
      source: sources[Math.floor(Math.random() * sources.length)],
      date: date.toISOString(),
      summary: `Latest update regarding ${stock.name} (${stock.symbol}) on ${stock.exchange}.`
    });
  });
  
  // Sector news
  const sectorNews = newsTemplates.sector.sort(() => Math.random() - 0.5).slice(0, 3);
  sectorNews.forEach((tmpl, i) => {
    const date = new Date(now); date.setHours(date.getHours() - i * 6 - Math.floor(Math.random() * 24));
    news.push({
      id: `news-${symbol}-s-${i}`,
      title: tmpl.title.replace('{sector}', stock.sector),
      category: 'sector', sentiment: tmpl.sentiment,
      source: sources[Math.floor(Math.random() * sources.length)],
      date: date.toISOString(),
      summary: `Sector-wide update for ${stock.sector} impacting ${stock.symbol}.`
    });
  });
  
  // Market news
  const marketNews = newsTemplates.market.sort(() => Math.random() - 0.5).slice(0, 4);
  marketNews.forEach((tmpl, i) => {
    const date = new Date(now); date.setHours(date.getHours() - i * 4 - Math.floor(Math.random() * 6));
    news.push({
      id: `news-${symbol}-m-${i}`,
      title: tmpl.title,
      category: 'market', sentiment: tmpl.sentiment,
      source: sources[Math.floor(Math.random() * sources.length)],
      date: date.toISOString(),
      summary: 'Broad market update affecting all listed stocks.'
    });
  });
  
  return news.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function getMarketNews() {
  const now = new Date();
  return newsTemplates.market.map((tmpl, i) => {
    const date = new Date(now); date.setHours(date.getHours() - i * 2);
    return {
      id: `market-${i}`,
      title: tmpl.title,
      category: 'market', sentiment: tmpl.sentiment,
      source: sources[Math.floor(Math.random() * sources.length)],
      date: date.toISOString(),
      summary: 'Broad market update.'
    };
  });
}

module.exports = { generateNews, getMarketNews };
