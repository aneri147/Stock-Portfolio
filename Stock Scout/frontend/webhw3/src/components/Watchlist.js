

import React, { useState, useEffect } from 'react';
import axios from '../utils/axios';
import WatchlistCard from './WatchlistCard';
import { Spinner,Alert } from 'react-bootstrap';

function Watchlist() {
  const [watchlistItems, setWatchlistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Function to fetch watchlist items
  const fetchWatchlistItems = async () => {
    try {
      const response = await axios.get('/api/watchlist');
      console.log("watchlist",response.data)
      setWatchlistItems(response.data);
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching watchlist items:', error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWatchlistItems();
  }, []);

  const handleRemoveFromWatchlist = async (symbol) => {
    try {
      await axios.delete(`/api/watchlist/${symbol}`);
      fetchWatchlistItems();
    } catch (error) {
      console.error('Error removing item from watchlist:', error);
    }
  };

  return (
    <div className="container my-4">
      <h2 style={{ textAlign: 'relative', margin: '20px 0' ,paddingLeft: '0px'}}>My Watchlist</h2>
      {isLoading ? (
        <div className="text-center">
        <Spinner animation="border" role="status">
          <span className="sr-only">Loading...</span>
        </Spinner>
        </div>
      ) : (<>
        {watchlistItems.length === 0 ? ( // Show message if no items in the watchlist
        <Alert variant="warning" style={{ textAlign: 'center' }}>
          Currently you don't have any stock in your watchlist.
        </Alert>):(
        <div className="row">
          {watchlistItems.map((item) => (
            <WatchlistCard
              key={item._id}
              item={item}
              onRemove={handleRemoveFromWatchlist}
            />
          ))}
        </div>
        )}</>
      )}
    </div>
  );
}

export default Watchlist;

