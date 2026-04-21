import React, { useState } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import XIcon from '@mui/icons-material/X';
import {Modal,Alert} from 'react-bootstrap'
import { faFacebookSquare } from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const TopNewsTab = ({ newsData }) => {
  console.log("NewsData", newsData);
  const formatDate = (timestamp) => {
    const milliseconds = timestamp * 1000;
    const date = new Date(milliseconds);
    const options = { month: 'long', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const topNews = [];
  let count = 0;

  for (let i = 0; i < newsData.length; i++) {
    const news = newsData[i];

    if (
      news.image && // Check if image exists
      news.image.trim() !== "" && // Check if image is not empty
      news.summary && // Check if summary exists
      news.summary.trim() !== ""
    ) {
      topNews.push(news);
      count++;

      if (count === 20) {
        break;
      }
    }
  }



  const [open, setOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  const handleOpen = (news) => {
    setSelectedNews(news);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const openInNewTab = (url) => {
    const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
    if (newWindow) newWindow.opener = null;
  };

  const shareOnTwitter = (title, url) => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
    openInNewTab(tweetUrl);
  };

  const shareOnFacebook = (url) => {
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    openInNewTab(facebookUrl);
  };

  return (
    <div className="row">
      {topNews.length === 0 ? (
        <Alert variant="info" style={{textAlign:'center'}}>No news to display</Alert>):(<>
      {topNews.slice(0, 20).map((news, index) => (
        <div key={index} className="col-md-6 mb-3">
          <div className="card " onClick={() => handleOpen(news)}>
            <div className="row g-0">
              <div className="col-md-4">
              <div style={{ maxHeight: '100px', minHeight: '100px',  borderRadius: '10px',overflow: 'hidden', padding:10 }}>
                <img src={news.image} alt={news.title} className="img-fluid" style={{  objectFit: 'cover'}}/>
                </div>
              </div>
              <div className="col-md-8">
                <div className="card-body">
                  <p >{news.headline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}</>)}


{selectedNews&&
 <Modal show={open} onHide={handleClose}  >
      <Modal.Header closeButton>
        <Modal.Title>
          <div>{selectedNews.source}</div>
          <div style={{color:'gray'}}><h6>{formatDate(selectedNews.datetime)}</h6></div>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Typography variant="body1" style={{ fontWeight: 'bold' }}>
          {selectedNews.summary}
        </Typography>
        <Typography variant="body1">
          For more details click{' '}
          <a href={selectedNews.url} target="_blank" rel="noopener noreferrer">
            here
          </a>
        </Typography>
        <div className='card' style={{padding:'20px'}}>
          <p>Share</p>
          <div style={{display:"flex",justifyContent:"left"}}>
          <IconButton onClick={() => shareOnTwitter(selectedNews.headline, selectedNews.url)}>
          <XIcon />
        </IconButton>
        <IconButton onClick={() => shareOnFacebook(selectedNews.url)}>
        <FontAwesomeIcon icon={faFacebookSquare} style={{color:"#1877F2"}} size="lg"/>
        </IconButton>
          </div>
          </div>
      </Modal.Body>
     
    </Modal>
}

    </div>
  );
};

export default TopNewsTab;
