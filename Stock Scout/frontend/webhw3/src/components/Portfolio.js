



import React, { useState, useEffect } from 'react';
import axios from '../utils/axios.js';
import {  Spinner, Alert } from 'react-bootstrap';
import PortfolioCard from './PortfolioCard';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';

const Portfolio = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [alertMessage, setAlertMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);
  const [error, setError] = useState('');
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [sellModalOpen, setSellModalOpen] = useState(false);

  useEffect(() => {
    fetchPortfolio();
  }, []);

  useEffect(() => {
   
 
   fetchWalletBalance();
   }, []);
    // Fetch user's wallet balance
    const fetchWalletBalance = async () => {
      try {
        const walletResponse = await axios.get('/api/wallet');
        setWalletBalance(walletResponse.data.balance);
      } catch (error) {
        console.error('Error fetching wallet balance:', error);
      }
    };

   const [walletBalance, setWalletBalance] = useState(0);

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get('/api/portfolio');
      setPortfolio(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    }
  };

  const handleTransactionSuccess = (message) => {
    const variant = message.includes('sold successfully') ? 'danger' : 'success';
    setAlertMessage({ message, variant });
    setTimeout(() => {
      setAlertMessage(null);
    }, 10000); // Close alert after 10 seconds
    fetchPortfolio(); // Fetch portfolio items again
    fetchWalletBalance(); // Fetch updated wallet balance
  };


  return (
    <div className="container my-4">
    <div className="portfolio-container">
      <h3>My Portfolio</h3>
      <h4>Money in Wallet: {walletBalance.toFixed(2)}</h4>
      
      {isLoading ? (
         <div className="text-center">
        <Spinner animation="border" role="status">
          <span className="sr-only">Loading...</span>
        </Spinner>
        </div>
      ) : portfolio.length === 0 ? (
        <div class="container alert alert-warning text-center d-flex justify-content-center align-items-center" role="alert">
      Currently you don't have any stock.
  </div>
      ) : (
        <div className="portfolio-items">
          {alertMessage && <Alert variant={alertMessage.variant} onClose={() => setAlertMessage(null)} dismissible>{alertMessage.message}</Alert>}
          {portfolio.map((stock) => (
            <PortfolioCard
              key={stock.symbol}
              stock={stock}
              walletBalance={walletBalance}
              onTransactionSuccess={handleTransactionSuccess}
             
            />
          ))}
        </div>
      )}
    
    </div>
    </div>
  );
};

export default Portfolio;



