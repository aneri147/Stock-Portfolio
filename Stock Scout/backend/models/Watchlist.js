const mongoose = require('mongoose');

const watchlistItemSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  curPrice: {
    type: Number,
    required: true,
  },
  diff: {
    type: Number,
    required: true,
  },
  diffPer: {
    type: Number,
    required: true,
  },
});

const WatchlistItem = mongoose.model('WatchlistItem', watchlistItemSchema);

module.exports = WatchlistItem;
