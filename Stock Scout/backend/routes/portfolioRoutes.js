const express = require('express');
const router = express.Router();
const portfolioController = require('../controller/portfolioController');

router.get('/', portfolioController.getPortfolio);
router.post('/', portfolioController.addPortfolioItem); 
router.put('/:ticker', portfolioController.updatePortfolioItem); 
router.get('/stock/:ticker', portfolioController.getStockInPortfolio);
router.delete('/:ticker', portfolioController.deletePortfolioItem);

module.exports = router;
