const WatchlistItem = require('../models/Watchlist');

exports.getWatchlist = async (req, res) => {
  try {
    const watchlist = await WatchlistItem.find();
    res.json(watchlist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addToWatchlist = async (req, res) => {
  const { symbol, name, curPrice, diff, diffPer } = req.body; 
  
  try {
    const newItem = new WatchlistItem({
      symbol,
      name,
      curPrice,
      diff,
      diffPer,
    });

    await newItem.save();

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeFromWatchlist = async (req, res) => {
  const { symbol } = req.params; 
  
  try {
    await WatchlistItem.findOneAndDelete({ symbol });
    
    res.status(204).send(); 
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
