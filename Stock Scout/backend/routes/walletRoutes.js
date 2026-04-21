const express = require('express');
const router = express.Router();
const walletController = require('../controller/walletController');

router.get('/', walletController.getWallet);
router.put('/update', walletController.updateWalletBalance);


module.exports = router;
