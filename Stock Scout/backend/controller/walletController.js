const Wallet = require('../models/Wallet.js');

exports.getWallet = async (req, res) => {
  try {
    let wallet = await Wallet.findOne(); // Find the wallet
    if (!wallet) {
      wallet = new Wallet(); // If no wallet, create a new instance
      await wallet.save(); // Save the new wallet with default balance
    }
    res.json(wallet); // Return the wallet
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateWalletBalance = async (req, res) => {
  const { amount } = req.body; // Get the amount to update from the request body
  try {
    const wallet = await Wallet.findOne();
    if (!wallet) {
      return res.status(404).send('Wallet not found');
    }
    wallet.balance = amount; // Update the balance
    await wallet.save(); // Save the updated wallet
    res.json(wallet); // Return the updated wallet
  } catch (error) {
    res.status(500).send(error.message);
  }
};
