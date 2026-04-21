// controllers/suggestionController.js
const axios = require('axios');

exports.getSuggestions = async (req, res) => {
  const query = req.params.ticker;
  if (!query.includes('.')) {
    try {
        console.log("suggestion",query)
      const response = await axios.get(`https://finnhub.io/api/v1/search?q=${query}&token=cmvhfv9r01qh7o93kvdgcmvhfv9r01qh7o93kve0`);
     
      res.json(response.data);
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      res.status(500).send('Error fetching suggestions');
    }
  } else {
    res.json([]);
  }
};
