// src/components/SummaryTab.js
import React,{useEffect,useState} from 'react';
import { useNavigate } from 'react-router-dom';
import isMarketOpen from '../utils/isMarketOpen';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Grid from '@mui/material/Grid';
import axios from '../utils/axios';
const SummaryTab = ({ marketStatus,stockPrice, peers, profile }) => {
  const [chartData, setChartData] = useState(null);
  const formatDate = (date) => {
    if (!(date instanceof Date && !isNaN(date))) {
      throw new Error('Invalid date');
    }
    const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
      };

  useEffect(() => {
    const fetchHistoricalData = async () => {
      try {
        
        const currentDate = new Date();
        let from, to;
        if (marketStatus === 'Open') {
            const yesterday = new Date(currentDate);
            yesterday.setDate(yesterday.getDate() - 1);
            from = formatDate(yesterday);
            to = formatDate(currentDate);
          } else {
            const closingDate = new Date(stockPrice.t * 1000); // Convert epoch timestamp to milliseconds
            const dayBeforeClosing = new Date(closingDate);
            dayBeforeClosing.setDate(dayBeforeClosing.getDate() - 1);
            from = formatDate(dayBeforeClosing);
            to = formatDate(closingDate);
          }
          console.log("From",from)
          console.log("To",to)
  
        
        const response = await axios.get(`/api/stockAllData/summaryChart/${profile.ticker}?fromHour=${from}&toHour=${to}`);
        console.log("response",response)
        const responseData = response.data.hourpolygon.results;
  
        const filteredData = responseData.filter(data => {
          const dataDate = new Date(data.t);
          console.log("datadate",dataDate)
          const timeDifference = Math.abs(currentDate - dataDate) / (1000 * 60 * 60); // Difference in hours
        console.log("time differ",timeDifference)
          return marketStatus === 'Open' ? timeDifference <= 6 : true;
        });
        console.log("hour data",responseData);
        console.log("6 hour data",filteredData)
        let hourData;
        if(marketStatus=='Open'){
            hourData=responseData
        }
        else{
        hourData=filteredData
        }
  
        const chartData = hourData.map(data => ({
          x: new Date(data.t),
          y: data.c // Closing price
        }));
        console.log("chartData",chartData)
        setChartData(chartData);
      } catch (error) {
        console.error('Error fetching historical data:', error);
      }
    };
  
    fetchHistoricalData();
  }, [profile.ticker, marketStatus]);
  const navigate = useNavigate();
  
  
const options = {
  chart: {
    type: 'line',
    backgroundColor: '#f8f8f8'
  },
  title: {
    text: `${profile.ticker} Hourly Price Variation`,
    align: 'center',
    style: {
      color: '#333333', // Set the title color
      fontSize: '16px' // Set the title font size
    }
  },
  xAxis: {
    type: 'datetime',
    labels: {
      format: '{value:%H:%M}', // Format the dates on x-axis to show hours and minutes
    }
  },
  yAxis: {
    title: {
      text: '' // Remove the y-axis title
    },
    opposite: true // Position the y-axis on the right side
  },
  legend: {
    enabled: false // Disable the legend
  },
  series: [
    {
      data: chartData,
      name: 'Price',
      showInLegend: false, // Ensure the series name isn't shown in the legend
      marker: {
        enabled: false // Disable the points on the line graph
      },
      color: stockPrice.d > 0 ? 'green' : 'red' // Set line color based on stockPrice.d value
    }
  ],
  tooltip: {
    valueDecimals: 2 // Show tooltip values to two decimal places
  },
  credits: {
    enabled: true // Disable the Highcharts watermark
  }
};



  return (
    <Grid container spacing={2}>
      {/* Column 1 for text data */}
      <Grid item xs={12} md={6}>
        {/* <p>High Price: {stockPrice.h}</p>
        <p>Low Price: {stockPrice.l}</p>
        <p>Open Price: {stockPrice.o}</p>
        <p>Previous Close: {stockPrice.pc}</p> */}
        <p style={{paddingLeft: '50px', margin: 0 }}>High Price: {stockPrice.h.toFixed(2)}</p>
        <p style={{paddingLeft: '50px', margin: 0 }}>Low Price: {stockPrice.l.toFixed(2)}</p>
        <p style={{paddingLeft: '50px', margin: 0 }}>Open Price: {stockPrice.o.toFixed(2)}</p>
        <p style={{paddingLeft: '50px', margin: '0 0 20px 0' }}>Prev Close: {stockPrice.pc.toFixed(2)}</p>
        <h5 style={{ textDecoration: 'underline', marginBottom: '0.5rem' , textAlign: 'center'}}><u>About the Company</u></h5>
        <p style={{textAlign: 'center'}}>IPO Start Date: {profile.ipo}</p>
        <p style={{textAlign: 'center'}}>Industry: {profile.finnhubIndustry}</p>
        <p style={{textAlign: 'center'}}>Webpage: <a href={profile.weburl} target="_blank" rel="noopener noreferrer">{profile.weburl}</a></p>
        <p style={{textAlign: 'center'}}>Company peers:</p>
        <div style={{textAlign: 'center'}}>
          {peers && peers.length > 0 ? (<>
          {peers.filter(peer => !peer.includes('.')).map((peer, index) => (
            <span key={index} onClick={() => navigate(`/search/${peer}`)} 
            style={{
              cursor: 'pointer',
              color: 'blue', /* This sets the text color to blue */
              textDecoration: 'underline' /* This underlines the text */
            }}>
              {peer}{index < peers.length - 1 ? ', ' : ''}
            </span>
          ))}</>):(<>No company peers available</>)}
        </div>
      </Grid>

      {/* Column 2 for chart */}
      <Grid item xs={12} md={6} style={{ paddingLeft: 0, paddingRight: 0 }}>
      <HighchartsReact highcharts={Highcharts} options={options} />
      </Grid>
    </Grid>
  );
};


export default SummaryTab;
