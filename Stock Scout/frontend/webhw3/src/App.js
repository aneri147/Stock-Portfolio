

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes,Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.js';
import Search from './components/SearchBar/Search.js';
import Watchlist from './components/Watchlist';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import SearchPage from './components/SearchPage';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import './App.css'; // Import your custom styles if any
import axios from './utils/axios.js';



function App() {
  // State to store watchlist items
  const [walletBalance, setWalletBalance] = useState(null);

 

  return (
    <Router>
    
      <Navbar />
      <div className='container' style={{marginBottom:'80px'}}>
        <Routes>

        <Route
                  exact path="/"
                  element={<Navigate replace to="/search/home" />}
                />
          <Route exact path="/search/:ticker" element={<SearchPage  />} />
          <Route exact path="/watchlist" element={<Watchlist/>}/>
          <Route exact path="/portfolio" element={<Portfolio  />}/>
          <Route  exact path="/search/home" element={<Search />} />
        </Routes>
      </div>
      <Footer />
      </Router>
  );
}

export default App;
