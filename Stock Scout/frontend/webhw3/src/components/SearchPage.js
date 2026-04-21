import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../utils/axios';
import { Box, Tabs, Tab, IconButton } from '@mui/material';
import SummaryTab from './SummaryTab';
import TopNewsTab from './TopNewsTab';
import ChartsTab from './ChartsTab';
import InsightsTab from './InsightsTab';
import { Button, Modal, Form,Alert,Spinner } from 'react-bootstrap';
import Search from './SearchBar/Search.js';
import isMarketOpen from '../utils/isMarketOpen.js';







function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <div>{children}</div>
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}


function SearchPage() {
  const {ticker} = useParams(); // Extracting ticker from the URL
  const [stockData, setStockData] = useState(null);
  const [marketStatus, setMarketStatus] = useState("");
  const [tabValue, setTabValue] = useState(0);
  const [inWatchlist, setInWatchlist] = useState(null);
  const [stockCurrent,setStockCurrent]=useState(null);
  const [inPortfolio, setInPortfolio] = useState(false);
  const [showSellModal, setShowSellModal] = useState(false); // State to control modal visibility
  const [showBuyModal, setShowBuyModal] = useState(false); // State to control modal visibility
  const [quantity, setQuantity] = useState("");
  const [total, setTotal] = useState(0);
  const [walletBalance, setWalletBalance] = useState(null);
  const [portfolioItem, setPortfolioItem] = useState(null);
  const [buyError,setBuyError]=useState('');
  const [sellError,setSellError]=useState('');
  const [alertWatchlist, setAlertWatchlist] = useState(""); 
  const [alertPortfolio, setAlertPortfolio] = useState("");
  const [currentTime,setCurrentTime]=useState("");
  


  useEffect(() => {
    const fetchWalletBalance = async () => {
      try {
        const response = await axios.get('/api/wallet');
        console.log("wallet",response.data);
        setWalletBalance(response.data.balance);
      } catch (error) {
        console.error('Error fetching wallet items:', error);
      }
    };

    fetchWalletBalance();
  }, []);

  
  const handleChangeTab = (event, newValue) => {
    setTabValue(newValue);
  };
  const [watchlistItems, setWatchlistItems] = useState([]);

  useEffect(() => {
   

    fetchWatchlistItems();
  }, [ticker,inWatchlist]);
  const fetchWatchlistItems = async () => {
    try {
      const response = await axios.get('/api/watchlist');
      console.log("watchlist",response.data);
      setWatchlistItems(response.data);
      if (response.data.some(item => item.symbol === ticker)) {
        setInWatchlist(true);
      } else {
        setInWatchlist(false);
      }
    } catch (error) {
      console.error('Error fetching watchlist items:', error);
    }
  };

  useEffect(() => {
   

    fetchPortfolioItem();
  }, [ticker]);
  const fetchPortfolioItem = async () => {
    try {
      const response = await axios.get(`/api/portfolio/stock/${ticker}`);
      console.log("portresponse",response.data)
      if (response.data !== 'Portfolio item not found') {
        setPortfolioItem(response.data)
        setInPortfolio(true); // If item is found in portfolio, set inPortfolio to true
      } else {
        setInPortfolio(false); // If item is not found in portfolio, set inPortfolio to false
      }
    } catch (error) {
      console.error('Error checking portfolio:', error);
    }
  };
  const getFormattedDate = (date) => {
    return date.toISOString().split('T')[0]; 
  };
useEffect(()=>{
  

  const toDate = new Date();
  const fromDateTwoYears = new Date(new Date().setFullYear(new Date().getFullYear() - 2));
  const fromHourOneDayBack = new Date(new Date().setDate(new Date().getDate() - 1));
  const fromOneWeekBack = new Date(new Date().setDate(new Date().getDate() - 7));


  const fetchData = async () => {
    const toDateStr = getFormattedDate(toDate);
    const fromDateTwoYearsStr = getFormattedDate(fromDateTwoYears);
    const fromHourOneDayBackStr = getFormattedDate(fromHourOneDayBack);
    const fromOneWeekBackStr = getFormattedDate(fromOneWeekBack);

    try {
      const response = await axios.get(`/api/stockAllData/${ticker.toUpperCase()}?from=${fromOneWeekBackStr}&to=${toDateStr}`);
      console.log("Stock data:", response.data);
      setStockData(response.data);
      setStockCurrent(response.data.latestPrice)
      setMarketStatus(isMarketOpen(response.data.latestPrice.t));
   
    } catch (error) {
      console.error('Error fetching stock data:', error);
    }
  };

  fetchData();

},[ticker])

useEffect(() => {
  const fetchCurrentPrice = async () => {

    try {
      console.log("market open and fetching current price every 15 sec");
      // if(marketStatus=="Open"){
      const response = await axios.get(`/api/stockAllData/stockCurrent/${ticker}`);
      console.log("Stock current data:", response.data);
      setStockCurrent(response.data.latestPrice);
      console.log(new Date(response.data.latestPrice).toLocaleString());
      printCurrentTime()
      setMarketStatus(isMarketOpen(response.data.latestPrice.t));
      // }

      // else{
        // console.log("market closed")
      // }
    } catch (error) {
      console.error('Error fetching stock data:', error);
    }
  };

  fetchCurrentPrice();


  const intervalId = setInterval(fetchCurrentPrice, 15000); 

  return () => {
    clearInterval(intervalId); 
  };
}, []);; 

function printCurrentTime() {
  let date
  
   date = new Date();
  
 
  const humanReadable = date.toLocaleString(); 
  const reqdate=convertDateToISO(humanReadable);
  setCurrentTime(reqdate)
}
  function convertUnixToHumanReadable(unixTimestamp) {
    let date
    if(unixTimestamp){
       date = new Date(unixTimestamp*1000);
    }
    else{
     date = new Date();
    }
   
    const humanReadable = date.toLocaleString(); 
    const reqdate=convertDateToISO(humanReadable);
    return reqdate;
  }
  function convertDateToISO(dateString) {
    const parts = dateString.split(', '); 
    const dateParts = parts[0].split('/'); 
    const time = parts[1]; 
    const isoDate = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]} ${time}`; 
    return isoDate;
}
  const hasStocks = false;

  const handleToggleWatchlist = async () => {
    console.log("toggle watchlist")
    if (inWatchlist) {
      try {
        await axios.delete(`/api/watchlist/${stockData.companyProfile.ticker}`); 
        setInWatchlist(false); 
        setAlertWatchlist(`${ticker.toUpperCase()} removed from watchlist!`)
        setTimeout(() => {
          setAlertWatchlist(null);
        }, 5000);
        
      } catch (error) {
        console.error('Error removing item from watchlist:', error);
      }
    } else {
      try {
        const newItem = {
          symbol: stockData.companyProfile.ticker,
          name: stockData.companyProfile.name,
          curPrice: stockCurrent.c,
          diff: stockCurrent.d,
          diffPer: stockCurrent.dp
        };
        await axios.post('/api/watchlist', newItem);
        setInWatchlist(true); // Update state to reflect addition to watchlist
        setAlertWatchlist(`${ticker.toUpperCase()} added to watchlist!`)
        setTimeout(() => {
          setAlertWatchlist(null);
        }, 5000);
      } catch (error) {
        console.error('Error adding item to watchlist:', error);
      }
    }
  };

  const handleSellModalClose = () => setShowSellModal(false);
  const handleBuyModalClose = () => setShowBuyModal(false);
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleBuy = async() => {
    console.log("Current buy stock",stockCurrent)
  

    
    try {
      // Retrieve the existing portfolio item for the ticker
      // const { data: portfolioItem } = await axios.get(`/api/portfolio/stock/${ticker}`);
      const wall = await axios.get('/api/wallet');
      console.log("wallet",wall.data);
      setWalletBalance(wall.data.balance);
      console.log("Ticker buy",stockData.companyProfile.ticker)
      console.log("Ticker buy",ticker)
      const response = await axios.get(`/api/portfolio/stock/${stockData.companyProfile.ticker}`);
      console.log("portresponse",response.data)
        let portfolioItem=response.data;

      
      // Check if the stock is already in the portfolio
      let newQuantity = parseInt(quantity);
      let newTotalCost = stockCurrent.c * parseInt(quantity);
      let updatebalance=stockCurrent.c * parseInt(quantity);

     
  console.log("Message",response.data)
      if (response.data == 'Portfolio item not found') {
        
        const newItem = {
          name: stockData.companyProfile.name,
          stockSymbol: ticker,
          quantity: newQuantity,
          totalCost: newTotalCost,
          averageCostPerShare: newTotalCost / newQuantity,
          currentPrice: stockCurrent.c,
          change: 0, // Since it's a new purchase, there's no change yet
          marketValue: stockCurrent.c * newQuantity
        };
  
        await axios.post(`/api/portfolio`, newItem);

        
      } else {
       
        newQuantity = newQuantity + parseInt(portfolioItem.quantity);
        newTotalCost = newTotalCost +  portfolioItem.totalCost;
  
        const updatedItem = {
          quantity: newQuantity,
          totalCost: newTotalCost,
          averageCostPerShare: newTotalCost / newQuantity,
          currentPrice: stockCurrent.c,
          change: (newTotalCost / newQuantity) - stockCurrent.c,
          marketValue: stockCurrent.c * newQuantity
        };
  
        await axios.put(`/api/portfolio/${ticker}`, updatedItem);
      }
  
      // Update the wallet balance after the purchase
      const newWalletBalance = wall.data.balance - updatebalance;
      await axios.put(`/api/wallet/update`, { amount: newWalletBalance });
  
      // Close the modal and reset state
      setQuantity('');
      setTotal(0);
      setShowBuyModal(false);
      setSuccessMessage(`${ticker.toUpperCase()} bought successfully!`);
    setShowSuccessAlert(true); // Show success alert
    setAlertPortfolio(`${ticker.toUpperCase()} bought successfully!`)
    setBuyError('')

    fetchPortfolioItem();
    setTimeout(() => {
      setAlertPortfolio(null);
    }, 5000);
  
    } catch (error) {
      console.error('Error during stock purchase:', error.response.data.message);
    }
   
  };

  const handleSell = async () => {
    console.log("Current sell stock",stockCurrent)
    try {
        const wall = await axios.get('/api/wallet');
        setWalletBalance(wall.data.balance);
        const response = await axios.get(`/api/portfolio/stock/${ticker}`);
        let portfolioItem = response.data;


        // Ensure we have the stock in the portfolio and sufficient quantity to sell
        if (portfolioItem !== 'Portfolio item not found' && parseInt(quantity) <= portfolioItem.quantity) {
            let newQuantity = parseInt(portfolioItem.quantity)- parseInt(quantity);
            console.log("new quantity",newQuantity)
            console.log("curremt sell stock",stockCurrent)
            let sellTotalCost = stockCurrent.c * parseInt(quantity);
            let updatebalance=stockCurrent.c * parseInt(quantity)

            console.log(newQuantity,sellTotalCost)
            if (newQuantity > 0) {
                const updatedItem = {
                    quantity: newQuantity,
                    totalCost: portfolioItem.totalCost - sellTotalCost,
                    averageCostPerShare: (sellTotalCost) / newQuantity,
                    currentPrice: stockCurrent.c,
                    change: ((portfolioItem.totalCost - sellTotalCost) / newQuantity) - stockCurrent.c,
                    marketValue: stockCurrent.c * newQuantity
                };

                await axios.put(`/api/portfolio/${ticker}`, updatedItem);
            } else {
                await axios.delete(`/api/portfolio/${ticker}`);
            }

            const newWalletBalance = walletBalance + updatebalance;
            await axios.put(`/api/wallet/update`, { amount: newWalletBalance });

            setQuantity('');
            setTotal(0);
            setShowSellModal(false);
            setSuccessMessage(`${ticker.toUpperCase()} sold successfully!`);
            setAlertPortfolio(`${ticker.toUpperCase()} sold successfully!`);
            setShowSuccessAlert(true);
            fetchPortfolioItem();
            setSellError('')
            setTimeout(() => {
              setAlertPortfolio(null);
            }, 5000);
        } else {
            console.error('Error during stock sale: Insufficient quantity or stock not found');
        }
    } catch (error) {
        console.error('Error during stock sale:', error.response ? error.response.data.message : error.message);
    }
};


  const handleQuantityChange = (e) => {
    setBuyError('');
    setSellError('');
    const qty = Number(e.target.value);
    setQuantity(qty);
    setTotal(qty *stockCurrent.c);
    if (qty *stockCurrent.c > walletBalance) {
      setBuyError('Not enough money in wallet!');
      
    }
    if (portfolioItem?.quantity < qty) {
      setSellError('Not enough money in wallet!');
      return;
    }

  };
  console.log("Alert watchlist",alertWatchlist)
  return (
    <div className="container my-4">
   
    <Search />
    <div className="row justify-content-center">

      


     
      {stockData ? (
          <div className="container">
             {alertWatchlist && <Alert variant={alertWatchlist.includes("removed") ? "danger" : "success"}  onClose={() => setAlertWatchlist(null)} dismissible>{alertWatchlist}</Alert>}
      {alertPortfolio && <Alert variant={alertPortfolio.includes("sold") ? "danger" : "success"}  onClose={() => setAlertPortfolio(null)} dismissible>{alertPortfolio}</Alert>}
          <div className="row align-items-center my-3">
            {/* Stock Symbol, Company Name, Exchange, Buy/Sell Buttons */}
            <div className="col-4 text-center">
              <div style={{display:'flex',justifyContent:'center'}}>
              <h3 style={{ marginRight: '10px' }}>{stockData.companyProfile.ticker}</h3>
              <p className="lead">{stockData.companyProfile.companyName}</p>
              
              <IconButton onClick={handleToggleWatchlist}  aria-label="add to watchlist" className={inWatchlist ? 'text-warning' : null}>
              {inWatchlist ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star-fill" viewBox="0 0 16 16">
                <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-star" viewBox="0 0 16 16">
                <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />
              </svg>
            )}
    </IconButton>
    </div>
              <h2>{stockData.companyProfile.companyName}</h2>
              <p>{stockData.companyProfile.exchange}</p>
              <div style={{display:"flex",justifyContent:'center'}}>
              <button className="btn btn-primary me-2"onClick={() => setShowBuyModal(true)}>Buy</button>
              {inPortfolio && <button className="btn btn-danger"onClick={() => setShowSellModal(true)}>Sell</button>}
              </div>
              <Modal show={showSellModal} onHide={handleSellModalClose}>
  <Modal.Header closeButton>
    <Modal.Title>{ticker}</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>Current Price: {stockCurrent.c}</p>
    <p>Money in Wallet: ${walletBalance.toFixed(2)}</p>
    Quantity:<input type="number" value={quantity} onChange={handleQuantityChange}  />
    <p style={{ color: 'red' }}>{sellError}</p>
  </Modal.Body>
  <Modal.Footer style={{ justifyContent: 'space-between' }}>
    <p>Total Price: {total.toFixed(2)}</p>
    <Button variant="danger" onClick={handleSell} disabled={quantity > portfolioItem?.quantity || quantity <= 0}>
      Sell
    </Button>
  </Modal.Footer>
</Modal>

             
           
   
      <Modal show={showBuyModal} onHide={handleBuyModalClose}>
        <Modal.Header closeButton>
          <Modal.Title> {ticker}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         
          <p>Current Price: {stockCurrent.c}</p>
          <p>Money in Wallet: ${walletBalance.toFixed(2)}</p>
          Quantity: <input type="number" value={quantity} onChange={handleQuantityChange}  />
        
          <p style={{ color: 'red' }}>{buyError}</p>
        </Modal.Body>
        <Modal.Footer style={{justifyContent: 'space-between'}}> 
        <p>Total Price: {total.toFixed(2)}</p>
          <Button variant="success" onClick={handleBuy} disabled={total > walletBalance || quantity <= 0}>
            Buy
          </Button>
        </Modal.Footer>
      </Modal>
    
     
            </div>
     {/* Company Logo and Market Status */}
    
<div className="col-4 text-center" style={{
  // display: 'flex', 
  // alignItems: 'center', // Vertically centers the image and text in the flex container
  // justifyContent: 'center', // Horizontally centers the items in the container, remove if not needed
}}>
  <img 
    src={stockData.companyProfile.logo} 
    alt="Company Logo" 
    className='img-fluid'
    style={{ maxWidth: '50%' , maxHeight: '50%'}} // Set width and margin-right, adjust as needed
  />
 
</div>
        
    
{/* <div style={{
  display: 'flex', 
  alignItems: 'center', // This will vertically align the flex items (your image and text)
  justifyContent: 'center' // This will horizontally align the flex items
}}>
  <img 
    src={stockData.companyProfile.logo} 
    alt="Company Logo" 
    style={{ maxWidth: '100px', marginRight: '10px', height: '100px' }} // Adjust max-width as necessary
  />
  <p style={{
    margin: 0, // Remove default margin
    lineHeight: '1.5' // Adjust line-height to align with the height of the image
  }} 
  className={`market-status ${marketStatus === 'Open' ? 'text-success' : 'text-danger'}`}>
    Market {marketStatus}
  </p>
</div> */}


            {/* Last Price, Change, etc. */}
            <div className="col-4 text-center">
              <h3 className={stockCurrent.d.toFixed(2) > 0 ? 'text-success' : 'text-danger'}>{stockCurrent.c.toFixed(2)}</h3>
              <p className={stockCurrent.d.toFixed(2) > 0 ? 'text-success' : 'text-danger'}>
                {stockCurrent.d.toFixed(2) > 0 ? '▲' : '▼'} {stockCurrent.d.toFixed(2)} ({stockCurrent.dp.toFixed(2)}%)
              </p>
              <p>{currentTime}</p>
            </div>
            <p 
    className={`market-status ${marketStatus === 'Open' ? 'text-success' : 'text-danger'}`}
    style={{
      marginTop: '10px',
      textAlign:'center'
      // margin: 0, // Removes default margin
      // display: 'inline-block', // Ensures that the line-height is applied
      // verticalAlign: 'middle', // Aligns the text in the middle relative to the image
    }}>
    {marketStatus === 'Open' ? "Market Open":`Market Closed on ${convertUnixToHumanReadable(stockData.latestPrice.t)}`}
  </p>
            </div>
    
           
          
          
          <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 0, borderColor: 'divider', width: '100%',flexGrow:1 }} className="customTabs">
  {/* <Tabs
    value={tabValue}
    onChange={handleChangeTab}
    aria-label="stock detail tabs"
    variant="standard"
    TabIndicatorProps={{ style: { background: 'blue' } }} // Example of styling the indicator
  >
    <Tab label="Summary" {...a11yProps(0)} className="customTab" />
    <Tab label="Top News" {...a11yProps(1)} className="customTab" />
    <Tab label="Charts" {...a11yProps(2)} className="customTab" />
    <Tab label="Insights" {...a11yProps(3)} className="customTab" />
  </Tabs> */}

<Tabs
  value={tabValue}
  onChange={handleChangeTab}
  aria-label="stock detail tabs"
  variant="scrollable" // This will make each tab take up equal space
  scrollButtons = "auto"
  allowScrollButtonsMobile
  TabIndicatorProps={{ style: { background: 'blue' } }}
  style={{ justifyContent: 'space-between' }} // This spreads out the tabs evenly across the container
>
{/* < Tab icon={<ArrowBackIos />} onClick={() => handleChangeTab(tabValue - 1)} disabled={tabValue === 0} /> */}
  <Tab label="Summary" {...a11yProps(0)} sx={{ minWidth: 'fit-content', margin: '0', textTransform: 'capitalize',flex:1}} className="customTab " />
  <Tab label="Top News" {...a11yProps(1)} sx={{ minWidth: 'fit-content', margin: '0', textTransform: 'capitalize' ,flex:1}} className="customTab" />
  <Tab label="Charts" {...a11yProps(2)} sx={{ minWidth: 'fit-content', margin: '0', textTransform: 'capitalize' ,flex:1}} className="customTab" />
  <Tab label="Insights" {...a11yProps(3)} sx={{ minWidth: 'fit-content', margin: '0', textTransform: 'capitalize' ,flex:1}} className="customTab" />
  {/* <Tab icon={<ArrowForwardIos />} onClick={() => handleChangeTab(tabValue + 1)} disabled={tabValue === 3} /> */}
</Tabs>



      
      <TabPanel value={tabValue} index={0}>
        <SummaryTab marketStatus={marketStatus} stockPrice={stockCurrent} peers={stockData.peers} profile={stockData.companyProfile} />
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <TopNewsTab newsData={stockData?.companyNews} />
      </TabPanel>
      <TabPanel value={tabValue} index={2}>
        <ChartsTab ticker={ticker} />
      </TabPanel>
      <TabPanel value={tabValue} index={3}>
        <InsightsTab sentiment={stockData.insiderSentiment} earnings={stockData.earnings} recommendationTrends={stockData.recommendationTrends} />
      </TabPanel>
      </Box>
      </Box>
        </div>
       
      ) : (
        <div className="text-center">
        <Spinner animation="border" role="status">
          <span className="sr-only">Loading...</span>
        </Spinner>
        </div>
      )}
    </div>
    </div>
    
        
  );
}

export default SearchPage;

