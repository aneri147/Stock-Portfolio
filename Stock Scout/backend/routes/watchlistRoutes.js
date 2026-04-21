const express = require('express');
const router = express.Router();
const watchlistController = require('../controller/watchlistController');

router.get('/', watchlistController.getWatchlist);
// POST request to add item to watchlist
router.post('/', watchlistController.addToWatchlist);

// DELETE request to remove item from watchlist
router.delete('/:symbol', watchlistController.removeFromWatchlist);


module.exports = router;
