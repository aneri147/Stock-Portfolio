




const express = require('express');
const mongoose = require('mongoose');
const portfolioRoutes = require('./routes/portfolioRoutes');
const walletRoutes = require('./routes/walletRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const suggestionRoutes = require('./routes/suggestionRoutes.js');
const stockRoutes = require('./routes/stockRoutes');
const cors = require('cors');
const Wallet = require('./models/Wallet.js');
const path = require('path');
const _dirname=path.dirname("");
const buildPath=path.join(_dirname,"../frontend/webhw3/build");



const app = express();
const PORT = 3001;
// Enable CORS for all routes
app.use(cors());

// MongoDB connection
const mongoURI = 'mongodb+srv://anerigau:G4v4DJNnfbziSgMy@cluster0.yeevp5r.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.use(express.json());

app.use('/api/portfolio', portfolioRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/suggestions', suggestionRoutes);
app.use('/api/stockAllData', stockRoutes);

const initWallet = async () => {
  try {
    let wallet = await Wallet.findOne(); 
    if (!wallet) {
      wallet = new Wallet({});
      await wallet.save();
      console.log("wallet initialized")
    }
  } catch (error) {
  }
};

initWallet();
app.use(express.static(buildPath));

app.get("/*", function(req, res){

  res.sendFile(
      path.join(__dirname, "../frontend/webhw3/build/index.html"),
      function (err) {
        if (err) {
          res.status(500).send(err);
        }
      }
    );

})
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
