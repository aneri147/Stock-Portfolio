

import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Grid from '@mui/material/Grid';





const InsightsTab = ({sentiment, earnings, recommendationTrends}) => {
    console.log("sentiment",sentiment)
    
  const actualData = earnings.map(data => [`${data.period} ${data.surprise}`, data.actual]);
  const estimateData = earnings.map(data => [`${data.period} ${data.surprise}`, data.estimate]);



const earningsChartOptions = {
    chart: {
      type: 'spline',
      backgroundColor: '#f8f8f8',
    },
    title: {
      text: 'Historical EPS Surprises'
    },
    xAxis: {
      type: 'category',
      labels: {
        useHTML: true, 
        formatter: function() {
            const labelParts = this.value.split(' ');
            const surpriseValue = parseFloat(labelParts[1]).toFixed(2);
            return `<div style="text-align: center;">${labelParts[0]}<br/><span >Surprise:</span> ${labelParts[1]}</div>`;;
        }
      }
    },
    yAxis: {
      title: {
        text: 'Quarterly EPS'
      }
    },
    tooltip: {
      pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y}</b><br/>',
      valueSuffix: ' ',
      shared: true,
      valueDecimals: 2,
    },
    plotOptions: {
      series: {
        label: {
          connectorAllowed: false
        },
        marker: {
          enabled: true,
          symbol: 'circle',
          radius: 3
        }
      }
    },
    series: [
      {
        name: 'Actual',
        data: actualData 
      },
      {
        name: 'Estimate',
        data: estimateData 
      }
    ],
    credits: {
      enabled: false
    },
    legend: {
      layout: 'horizontal',
      align: 'center',
      verticalAlign: 'bottom'
    }
  };
  

  console.log("recommendation",recommendationTrends)
  const categories = recommendationTrends.map(data => {
    const date = new Date(data.period); 
    const year = date.getFullYear(); 
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
    return `${year}-${month}`; 
  });
  
  const seriesData = [
    { name: 'Strong Buy', color: '#167b3d', data: recommendationTrends.map(data => data.strongBuy) },
    { name: 'Buy', color: '#20c05d', data: recommendationTrends.map(data => data.buy) },
    { name: 'Hold', color: '#c29620', data: recommendationTrends.map(data => data.hold) },
    { name: 'Sell', color: '#f66667', data: recommendationTrends.map(data => data.sell) },
    { name: 'Strong Sell', color: '#8c3838', data: recommendationTrends.map(data => data.strongSell) }
  ];

  const options = {
    chart: {
      type: 'column',
      backgroundColor: '#f8f8f8',
    },
    title: {
      text: 'Recommendation Trends'
    },
    xAxis: {
      categories: categories,
      
    },
    yAxis: {
      min: 0,
      title: {
        text: '# Analysts'
      },
    
    },

    legend: {
        align: 'center',
        verticalAlign: 'bottom',
        layout: 'horizontal'
      },
      credits: {
        enabled: false
      },
    
    tooltip: {
      headerFormat: '<b>{point.x}</b><br/>',
      pointFormat: '{series.name}: {point.y}<br/>Total: {point.stackTotal}'
    },
    plotOptions: {
      column: {
        stacking: 'normal',
        dataLabels: {
          enabled: true,
        
        }
      }
    },
    series: seriesData
  };



  
  

  const totalMSPR = sentiment.data.reduce((acc, curr) => acc + curr.mspr, 0);
  const positiveMSPR = sentiment.data.filter(item => item.mspr > 0).reduce((acc, curr) => acc + curr.mspr, 0);
  const negativeMSPR = sentiment.data.filter(item => item.mspr < 0).reduce((acc, curr) => acc + curr.mspr, 0);

  const totalChange = sentiment.data.reduce((acc, curr) => acc + curr.change, 0);
  const positiveChange = sentiment.data.filter(item => item.change > 0).reduce((acc, curr) => acc + curr.change, 0);
  const negativeChange = sentiment.data.filter(item => item.change < 0).reduce((acc, curr) => acc + curr.change, 0);

  return (
    <div style={{ marginTop: '1rem', textAlign: 'center', marginTop: '0px'}}>
     
      <h2>Insider Sentiments</h2>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12}>
          <div style={{display:'flex',justifyContent:'center'}}>
      <table style={{ width: '50%', textAlign: 'center', marginTop: '20px', marginBottom: '30px'}}>
        <thead>
          <tr>
          <th style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{sentiment.symbol}</th> 
          <th style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>MSPR</th>
          <th style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>Change</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>Total MSPR</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{totalMSPR.toFixed(2)}</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{totalChange.toFixed(2)}</td>
          </tr>
          <tr>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>Positive MSPR</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{positiveMSPR.toFixed(2)}</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{positiveChange.toFixed(2)}</td>
          </tr>
          <tr>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>Negative MSPR</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{negativeMSPR.toFixed(2)}</td>
            <td style={{ borderBottom: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>{negativeChange.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
      </div>
      </Grid>
      </Grid>

      {/* Charts container */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          {/* First Chart */}
          <HighchartsReact highcharts={Highcharts} options={options} />
        </Grid>
        <Grid item xs={12} md={6}>
          {/* Second Chart */}
          <HighchartsReact highcharts={Highcharts} options={earningsChartOptions} />
        </Grid>
      </Grid>
  

      
    </div>
  );
};





export default InsightsTab;
