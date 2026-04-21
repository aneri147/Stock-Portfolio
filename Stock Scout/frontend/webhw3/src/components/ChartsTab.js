

import React, { useEffect } from 'react';
import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';
import Indicators from 'highcharts/indicators/indicators';
import VolumeByPrice from 'highcharts/indicators/volume-by-price';
import DragPanes from 'highcharts/modules/drag-panes';
import Accessibility from 'highcharts/modules/accessibility';
import axios from '../utils/axios';

Indicators(Highcharts);
VolumeByPrice(Highcharts);
DragPanes(Highcharts);
Accessibility(Highcharts);

const ChartsTab = ({ticker}) => {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const currentDate = new Date();
        const from = new Date(currentDate);
        from.setFullYear(from.getFullYear() - 2); // 2 years back
        const to = currentDate;
        
        console.log("From", from.toISOString().split('T')[0]); // Log the from date
        console.log("To", to.toISOString().split('T')[0]); 
      
           
            const response = await axios.get(`/api/stockAllData/chartData/${ticker}?fromDay=${from.toISOString().split('T')[0]}&toDay=${to.toISOString().split('T')[0]}`);
            console.log("response",response)
         const responseData = response.data.daypolygon.results;
      

        const ohlc = [],
          volume = [],
          dataLength = responseData?.length,
          groupingUnits = [
            ['week', [1]],
            ['month', [1, 2, 3, 4, 6]]
          ];

          responseData.forEach(data => {
            ohlc.push([
              data.t, // the date
              data.o, // open
              data.h, // high
              data.l, // low
              data.c // close
            ]);
      
            volume.push([
              data.t, // the date
              data.v // the volume
            ]);
          });

        const options = {
          chart: {
            backgroundColor: '#f8f8f8',
          },
          rangeSelector: {
            selected: 1
          },
          title: {
            text: `${ticker} Historical `
          },
          subtitle: {
            text: 'With SMA and Volume by Price technical indicators'
          },
          yAxis: [
            {
              startOnTick: false,
              endOnTick: false,
              labels: {
                align: 'right',
                x: -3
              },
              title: {
                text: 'OHLC'
              },
              height: '70%',
              lineWidth: 2,
              resize: {
                enabled: true
              }
            },
            {
              labels: {
                align: 'right',
                x: -3
              },
              title: {
                text: 'Volume'
              },
              top: '75%',
              height: '25%',
              offset: 0,
              lineWidth: 2
            }
          ],
          tooltip: {
            split: true,
            valueDecimals: 2,
          },
          plotOptions: {
            series: {
              dataGrouping: {
                units: groupingUnits
              }
            }
          },
          series: [
            {
              type: 'candlestick',
              name: `${ticker}`,
              id: `${ticker}`,
              zIndex: 2,
              data: ohlc
            },
            {
              type: 'column',
              name: 'Volume',
              id: 'volume',
              data: volume,
              yAxis: 1
            },
            {
              type: 'vbp',
              linkedTo: `${ticker}`,
              params: {
                volumeSeriesID: 'volume'
              },
              dataLabels: {
                enabled: false
              },
              zoneLines: {
                enabled: false
              }
            },
            {
              type: 'sma',
              linkedTo: `${ticker}`,
              zIndex: 1,
              marker: {
                enabled: false
              }
              
            }
          ],
          tooltip: {
            split: true,
            valueDecimals: 2,
          },
        };

        Highcharts.stockChart('container', options);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return <div id="container" style={{ width: '100%', display: 'block', height: '600px'}}></div>;
};

export default ChartsTab;

