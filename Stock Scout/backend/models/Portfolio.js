const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  stockSymbol: {
    type: String,
    required: true,
    uppercase: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    validate: {
      validator: function (value) {
        return value > 0;
      },
      message: props => `${props.value} is not a valid quantity. Must be greater than zero.`
    }
  },
  totalCost: {
    type: Number,
    required: true,
    min: [0, 'Total cost cannot be negative']
  },
  averageCostPerShare: {
    type: Number,
    required: true,
    min: [0, 'Average cost per share cannot be negative']
  },
  currentPrice: {
    type: Number,
    required: true,
    min: [0, 'Current price cannot be negative']
  },
  change: {
    type: Number,
    required: true
  },
  marketValue: {
    type: Number,
    required: true,
    min: [0, 'Market value cannot be negative']
  }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
