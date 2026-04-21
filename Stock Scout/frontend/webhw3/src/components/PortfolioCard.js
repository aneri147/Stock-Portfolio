import React,{useState} from 'react';
import { Card,Col, Row } from 'react-bootstrap';
// import Modal from '@mui/material/Modal';
import {Modal,Button} from 'react-bootstrap';
import Typography from '@mui/material/Typography';
import axios from '../utils/axios';
import {Link} from 'react-router-dom';

const PortfolioCard = ({ stock,walletBalance,onTransactionSuccess }) => {
    console.log("Card",stock)
    
    const [isLoading, setIsLoading] = useState(true);
    const [selectedStock, setSelectedStock] = useState(null);
    const [quantity, setQuantity] = useState('');
    const [totalPrice, setTotalPrice] = useState(0);
    const [error, setError] = useState('');
    const [buyModalOpen, setBuyModalOpen] = useState(false);
    const [sellModalOpen, setSellModalOpen] = useState(false);
    const [currentUpdatedPrice, setCurrentUpdatedPrice] = useState(stock.currentPrice); 
    const [currentChange, setCurrentChange]=useState(stock.change)


    console.log("curret update",currentUpdatedPrice);
    console.log("stock avera",stock.averageCostPerShare);
 

      
      const handleBuy = async () => {
        const response = await axios.get(`/api/stockAllData/stockCurrent/${stock.stockSymbol}`);
      console.log("Stock current data:", response.data);
      const walletResponse = await axios.get('/api/wallet');
      console.log("wallet response",walletResponse)
        // Calculate the total price of the stocks to be bought
        const totalPrice = parseInt(quantity) * response.data.latestPrice.c;
        let updatePrice=parseInt(quantity) * response.data.latestPrice.c;
      
        if (totalPrice > walletBalance) {
          setError('Not enough money in wallet!');
          return;
        }
      
        try {
          const portfolioResponse = await axios.get(`/api/portfolio/stock/${stock.stockSymbol}`);
          console.log('response',portfolioResponse)
          if (portfolioResponse.data.message === 'Portfolio item not found') {
            
          } else {
            const previousQuantity = portfolioResponse.data.quantity;
            const previousTotalCost = portfolioResponse.data.totalCost;
      
            const newQuantity = previousQuantity + parseInt(quantity);
            const newTotalCost = previousTotalCost + totalPrice;
      
            await axios.put(`/api/portfolio/${stock.stockSymbol}`, {
              quantity: newQuantity,
              totalCost: newTotalCost,
              averageCostPerShare: newTotalCost / newQuantity,
              change:  (newTotalCost / newQuantity) - response.data.latestPrice.c,
              currentPrice: response.data.latestPrice.c,
              marketValue: newQuantity * response.data.latestPrice.c
            });
          }
          console.log(updatePrice,walletBalance)
          const updatedBalance = walletBalance - updatePrice;
          console.log("updated blaance",updatedBalance)
          await axios.put(`/api/wallet/update`, { amount: updatedBalance });
      
          setQuantity('');
          setError('');
      
          handleBuyModalClose();
      
          onTransactionSuccess(`${stock.stockSymbol} bought successfully`);
          console.log('Stock bought successfully');
        } catch (error) {
          console.error('Error buying stock:', error);
          setError('Failed to buy stock');
        }
    };
    
    
      
    
    const handleSell = async () => {
      const response = await axios.get(`/api/stockAllData/stockCurrent/${stock.stockSymbol}`);
      // const walletResponse = await axios.get('/api/wallet');
      // console.log("wallet response",walletResponse)
      console.log("Stock current data:", response.data);
        const totalPrice = parseInt(quantity) * response.data.latestPrice.c;
        let updatePrice=parseInt(quantity) * response.data.latestPrice.c;
      
        const portfolioResponse = await axios.get(`/api/portfolio/stock/${stock.stockSymbol}`);
        if (portfolioResponse.data.message === 'Portfolio item not found' || portfolioResponse.data.quantity < parseInt(quantity)) {
          setError("You cannot sell the stocks that you don't have!");
          return;
        }
      
        try {
          const previousQuantity = portfolioResponse.data.quantity;
          const previousTotalCost = portfolioResponse.data.totalCost;
          const newQuantity = previousQuantity - parseInt(quantity);
          const newTotalCost = previousTotalCost - totalPrice;
      
          if (newQuantity === 0) {
            await axios.delete(`/api/portfolio/${stock.stockSymbol}`);
          } else {
            await axios.put(`/api/portfolio/${stock.stockSymbol}`, {
              quantity: newQuantity,
              totalCost: newTotalCost,
              averageCostPerShare: newTotalCost / newQuantity,
              change: (newTotalCost / newQuantity) - response.data.latestPrice.c ,
              currentPrice: response.data.latestPrice.c,
              marketValue: newQuantity * response.data.latestPrice.c,
            });
          }
          console.log(updatePrice)
          const updatedBalance = walletBalance + updatePrice;
          console.log("updated blaance",updatedBalance)
          await axios.put(`/api/wallet/update`, { amount: updatedBalance });
      
          setQuantity('');
          setError('');
      
          handleSellModalClose();
      
          onTransactionSuccess(`${stock.stockSymbol} sold successfully`);
          console.log('Stock sold successfully');
        } catch (error) {
          console.error('Error selling stock:', error);
          setError('Failed to sell stock');
        }
    };
    
    
    
    

      const handleBuyModalOpen = async (stock) => {
        try {
            setSelectedStock(stock);
            const response = await axios.get(`/api/stockAllData/stockCurrent/${stock.stockSymbol}`);
            console.log("Response",response)
            setCurrentUpdatedPrice(response.data.latestPrice.c);
            setCurrentChange(response.data.latestPrice.d)
            
            setBuyModalOpen(true);
        } catch (error) {
            console.error('Error fetching current price:', error);
        }
    };

    const handleSellModalOpen = async (stock) => {
        try {
            setSelectedStock(stock);
            const response = await axios.get(`/api/stockAllData/stockCurrent/${stock.stockSymbol}`);
            setCurrentUpdatedPrice(response.data.latestPrice.c);
            setCurrentChange(response.data.latestPrice.d)
            setSellModalOpen(true);
        } catch (error) {
            console.error('Error fetching current price:', error);
        }
    };
    
      const handleBuyModalClose = () => {
        setBuyModalOpen(false);
      };
    
      const handleSellModalClose = () => {
        setSellModalOpen(false);
      };
    
      const handleQuantityChangeSell = (event) => {
        setError('');

        const value = Number(event.target.value);
        setQuantity(value);

        const totalPrice = value * currentUpdatedPrice;
        setTotalPrice(totalPrice);
        if (stock.quantity < value) {
            setError("You cannot sell the stocks that you don't have!");
            return;
          }
      };

      const handleQuantityChange = (event) => {
        setError('');

        const value = Number(event.target.value);
        setQuantity(value);

        const totalPrice = value * currentUpdatedPrice;
        setTotalPrice(totalPrice);
        if (totalPrice > walletBalance) {
            setError('Not enough money in wallet!');
            return;
        }
      };
  return (
    
    <div className="portfolio-item mb-3">
     
      <Card className="portfolio-item">
      
        <Card.Header>{stock.stockSymbol}{" "}{stock.name}</Card.Header>
        <Link to={`/search/${stock.stockSymbol}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <Card.Body>

        <Row>

          <Col xs={12} className="d-md-none">
          <Row>
              <Col xs={6}>
                <p>Quantity:</p>
                <p>Avg Cost / Share:</p>
                <p>Total Cost:</p>
                <p>Change:</p>
                <p>Current Price:</p>
                
                <p>Market Value:</p>
              </Col>
              <Col xs={6}>
                <p>{stock.quantity}</p>
                <p>{stock.averageCostPerShare.toFixed(2)}</p>

                <p>{stock.totalCost.toFixed(2)}</p>
                <p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{currentUpdatedPrice < stock.averageCostPerShare ? '▼ ' : currentUpdatedPrice > stock.averageCostPerShare?'▲ ':''}{stock.change.toFixed(2)}</p>

                <p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{currentUpdatedPrice.toFixed(2)}</p>
<p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{stock.marketValue.toFixed(2)}</p>
              </Col>
             
            
             
                         </Row>
           
          </Col>
          
          <Col md={12} className="d-none d-md-block" >
            <Row>
              <Col md={3}>
                <p>Quantity:</p>
                <p>Avg Cost / Share:</p>
                <p>Total Cost:</p>
              </Col>
              <Col md={3}>
                <p>{stock.quantity}</p>
                <p>{stock.averageCostPerShare.toFixed(2)}</p>
                <p>{stock.totalCost.toFixed(2)}</p>
              </Col>
              <Col md={3}>
              <p>Change:</p>
                <p>Current Price:</p>
                
                <p>Market Value:</p>
              </Col>
              <Col md={3} >
              <p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{currentUpdatedPrice < stock.averageCostPerShare ? '▼' : currentUpdatedPrice > stock.averageCostPerShare?'▲':''}{stock.change.toFixed(2)}</p>

              <p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{currentUpdatedPrice.toFixed(2)}</p>
<p style={{ color: currentUpdatedPrice < stock.averageCostPerShare ? 'red' : currentUpdatedPrice > stock.averageCostPerShare ? 'green' : 'black' }}>{stock.marketValue.toFixed(2)}</p>
              </Col>
                         </Row>
          </Col>
        </Row>




          
        
      </Card.Body>
        
        </Link>
        <Card.Footer >
          <Button variant="primary"   className="mx-2" onClick={() => handleBuyModalOpen(stock)}>Buy</Button>
          <Button variant="danger" className="mx-2" onClick={() => handleSellModalOpen(stock)}>Sell</Button>
        </Card.Footer>
     
      </Card>
     
        
      <Modal show={buyModalOpen} onHide={handleBuyModalClose}>
  <Modal.Header closeButton>
    <Modal.Title>{stock.stockSymbol}</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>Current Price: {currentUpdatedPrice.toFixed(2)}</p>
    <p>Money in Wallet: ${walletBalance.toFixed(2)}</p>
    Quantity: <input type="number" value={quantity} onChange={handleQuantityChange}  />
    {error && <p style={{ color: 'red' }}>{error}</p>}
  </Modal.Body>
  <Modal.Footer style={{ justifyContent: 'space-between' }}>
    <p>Total Price: {totalPrice.toFixed(2)}</p>
    <Button variant="success" onClick={handleBuy} disabled={error || quantity < 1}>
      Buy
    </Button>
  </Modal.Footer>
</Modal>


      

      <Modal show={sellModalOpen} onHide={handleSellModalClose}>
        <Modal.Header closeButton>
        <Modal.Title> {stock.stockSymbol}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
         
          <p>Current Price: {currentUpdatedPrice.toFixed(2)}</p>
          <p>Money in Wallet: ${walletBalance.toFixed(2)}</p>
          Quantity: <input type="number" value={quantity} onChange={handleQuantityChangeSell}  />
         
          <p style={{ color: 'red' }}>{error}</p>
        </Modal.Body>
        <Modal.Footer style={{justifyContent: 'space-between'}}>
        <p>Total Price: {totalPrice.toFixed(2)}</p>
          <Button variant="danger" onClick={handleSell} disabled={error || quantity < 1}>
            Sell
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
   
  );
};

export default PortfolioCard;
