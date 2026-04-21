


import React from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Link } from 'react-router-dom';

function WatchlistCard({ item, onRemove }) {
  const handleRemoveItem = (symbol) => {
    onRemove(symbol);
  };

  return (
    <div key={item._id} className="card mb-3">
      {/* <div className="card-header d-flex justify-content-start">
        
      </div> */}
      <Link to={`/search/${item.symbol}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="card-body">
        <CloseIcon onClick={() => handleRemoveItem(item.symbol)} className="close-icon" style={{height: '15px', marginBottom: '10px'}} />
        <div className="row" style={{ display: 'flex', alignItems: 'center' }}>
  <div className="col-md-6" style={{ flex: 1 }}>
    <p style={{ margin: 0 }}>{item.symbol}</p>
    <p style={{ margin: 0 }}>{item.name}</p>
  </div>
  <div className="col-md-6" style={{ flex: 1, textAlign: 'right', color: item.diff < 0 ? 'red' : 'green' }}>
    <p style={{ margin: 0 }}>{item.curPrice.toFixed(2)}</p>
    <p style={{ margin: 0 }}>
      {item.diff < 0 ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-down-fill" viewBox="0 0 16 16">
          <path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-up-fill" viewBox="0 0 16 16">
          <path d="m7.247 4.86-4.796 5.481c-.566.647-.106 1.659.753 1.659h9.592a1 1 0 0 0 .753-1.659l-4.796-5.48a1 1 0 0 0-1.506 0z" />
        </svg>
      )}
     {item.diff.toFixed(2)} ({item.diffPer.toFixed(2)}%)
    </p>
  </div>
</div>
</div>

      </Link>
    </div>
  );
}

export default WatchlistCard;

