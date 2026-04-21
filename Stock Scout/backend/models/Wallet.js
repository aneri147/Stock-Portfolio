const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema({
  balance: { required: true, type: Number, default: 25000 }
});

module.exports = mongoose.model('Wallet', walletSchema);

const initializeWallet = async () => {
  try {
    const existingWallet = await mongoose.model('Wallet', walletSchema).findOne();
    if (!existingWallet) {
      const newWallet = new Wallet();
      await newWallet.save();
      console.log('Wallet initialized with $25,000 balance.');
    } else {
      console.log('Wallet already exists.');
    }
  } catch (error) {
    console.error('Error initializing wallet:', error);
  }
};

initializeWallet();