// routes/stockRoutes.js
const express = require('express');
const resultController = require('../controller/resultController');
const router = express.Router();

router.get('/:ticker', resultController.getStockAllData);
router.get('/stockCurrent/:ticker', resultController.getStockCurrentData);
router.get('/chartData/:ticker', resultController.getSummaryChartAndInsightData);
router.get('/summaryChart/:ticker', resultController.getSummaryChart);

module.exports = router;
