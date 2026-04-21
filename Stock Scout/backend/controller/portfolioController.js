const Portfolio = require('../models/Portfolio');

exports.getPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.find();
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addPortfolioItem = async (req, res) => {
  try {
    const newItem = new Portfolio(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};



exports.updatePortfolioItem = async (req, res) => {
  try {
    const { ticker } = req.params; // Extract ticker from URL parameters
    const { quantity, totalCost, averageCost, currentPrice, change, marketValue } = req.body; // Destructure the body data

    // Ensure the ticker is uppercase as it seems your schema expects uppercase stock symbols
    const tickerUpperCase = ticker.toUpperCase();

    // Find the portfolio item by its stock symbol and update it
    const updatedItem = await Portfolio.findOneAndUpdate(
      { stockSymbol: tickerUpperCase }, // Correct filter object
      {
        // Set the new values that are already calculated
        $set: { // Use $set operator to specify fields to update
          quantity,
          totalCost,
          averageCost,
          currentPrice,
          change,
          marketValue
        }
      },
      { new: true } // Return the updated object
    );

    if (!updatedItem) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};




exports.getStockInPortfolio = async (req, res) => {
  try {
    const { ticker } = req.params;
    const portfolioItem = await Portfolio.findOne({ stockSymbol: ticker });
    if (!portfolioItem) {
      return res.json('Portfolio item not found');
    }
    res.json(portfolioItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.deletePortfolioItem = async (req, res) => {
  const ticker = req.params.ticker;
  try {
    const deletedItem = await Portfolio.findOneAndDelete({ stockSymbol: ticker });
    if (!deletedItem) {
      return res.status(404).json({ message: 'Portfolio item not found' });
    }
    res.json({ message: 'Portfolio item deleted', deletedItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server Error' });
  }
};