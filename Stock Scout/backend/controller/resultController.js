// controllers/resultController.js
const axios = require('axios');

const API_KEY = 'cmvhfv9r01qh7o93kvdgcmvhfv9r01qh7o93kve0';
const Poly_API_KEY='iZcIeZf90n3Y7C2akptbuIjPMp4fAfDV';

async function fetchData(url) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error('Error fetching data from API:', error);
        return null; 
    }
}

exports.getStockAllData = async (req, res) => {
    const { ticker } = req.params;
    console.log(ticker)
    const { from, to,fromDay, toDay, fromHour,toHour} = req.query;
    console.log("From",from)

    const urls = {
        companyProfile: `https://finnhub.io/api/v1/stock/profile2?symbol=${ticker}&token=${API_KEY}`,
        latestPrice: `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${API_KEY}`,
        companyNews: `https://finnhub.io/api/v1/company-news?symbol=${ticker}&from=${from}&to=${to}&token=${API_KEY}`,
        recommendationTrends: `https://finnhub.io/api/v1/stock/recommendation?symbol=${ticker}&token=${API_KEY}`,
        insiderSentiment: `https://finnhub.io/api/v1/stock/insider-sentiment?symbol=${ticker}&from=2022-01-01&token=${API_KEY}`,
        peers: `https://finnhub.io/api/v1/stock/peers?symbol=${ticker}&token=${API_KEY}`,
        earnings: `https://finnhub.io/api/v1/stock/earnings?symbol=${ticker}&token=${API_KEY}`,
        // daypolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${fromDay}/${toDay}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`,
        //hourpolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/hour/${fromHour}/${toHour}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`
        // hourpolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/hour/2024-03-22/2024-03-23?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`
        

        
    };

    try {
        const stockData = await Promise.all(Object.entries(urls).map(([key, url]) => fetchData(url).then(data => ({ [key]: data }))));
        const result = Object.assign({}, ...stockData);
        res.json(result);
    } catch (error) {
        res.status(500).send('Error fetching stock data');
    }
};

exports.getStockCurrentData = async (req, res) => {
    const { ticker } = req.params;
    
   

    const urls = {
        latestPrice: `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${API_KEY}`,
        
    };

    try {
        const stockData = await Promise.all(Object.entries(urls).map(([key, url]) => fetchData(url).then(data => ({ [key]: data }))));
        const result = Object.assign({}, ...stockData);
        res.json(result);
    } catch (error) {
        res.status(500).send('Error fetching stock data');
    }
};

exports.getSummaryChartAndInsightData = async (req, res) => {
    const { ticker } = req.params;
    const { fromDay, toDay} = req.query;
   

    const urls = {
        daypolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/day/${fromDay}/${toDay}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`,
        // daypolygon: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2022-03-23/2024-03-22?adjusted=true&sort=asc&apiKey=iZcIeZf90n3Y7C2akptbuIjPMp4fAfDV',
        // hourpolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/hour/${fromHour}/${toHour}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`
        // hourpolygon: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/hour/2024-03-21/2024-03-22?adjusted=true&sort=asc&apiKey=iZcIeZf90n3Y7C2akptbuIjPMp4fAfDV'
        
    };

    try {
        const stockData = await Promise.all(Object.entries(urls).map(([key, url]) => fetchData(url).then(data => ({ [key]: data }))));
        const result = Object.assign({}, ...stockData);
        console.log(result)
        res.json(result);
    } catch (error) {
        res.status(500).send('Error fetching stock data');
    }
};

exports.getSummaryChart = async (req, res) => {
    const { ticker } = req.params;
    const { fromHour, toHour} = req.query;
   

    const urls = {
        // daypolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/hour/${fromDay}/${toDay}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`,
        // daypolygon: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/day/2022-03-23/2024-03-22?adjusted=true&sort=asc&apiKey=iZcIeZf90n3Y7C2akptbuIjPMp4fAfDV',
        hourpolygon: `https://api.polygon.io/v2/aggs/ticker/${ticker}/range/1/hour/${fromHour}/${toHour}?adjusted=true&sort=asc&apiKey=${Poly_API_KEY}`
        // hourpolygon: 'https://api.polygon.io/v2/aggs/ticker/AAPL/range/1/hour/2024-03-21/2024-03-22?adjusted=true&sort=asc&apiKey=iZcIeZf90n3Y7C2akptbuIjPMp4fAfDV'
        
    };

    try {
        const stockData = await Promise.all(Object.entries(urls).map(([key, url]) => fetchData(url).then(data => ({ [key]: data }))));
        const result = Object.assign({}, ...stockData);
        console.log(result)
        res.json(result);
    } catch (error) {
        res.status(500).send('Error fetching stock data');
    }
};
