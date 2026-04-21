
// src/components/Search.js
import React, { useState } from 'react';
import axios from '../../utils/axios.js';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faXmark } from '@fortawesome/free-solid-svg-icons';
//import './Search.css';
import { Spinner } from 'react-bootstrap';



function Search() {
  const [options, setOptions] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const navigate = useNavigate();

  const fetchSuggestions = async (value) => {
    setIsLoading(true); 
    if (value.length > 0 && !value.includes('.')) {
      try {
        const response = await axios.get(`/api/suggestions/${value}`);
        console.log("Suggest",response.data)
        setOptions(response.data.result); 
      } catch (error) {
        
        console.error('Error fetching suggestions:', error);
        setOptions([]);
      }
      finally {
        setIsLoading(false);
      }
    } else {
      setOptions([]);
    }
  };

  const handleInputChange = (event, newInputValue) => {
    setInputValue(newInputValue);
    fetchSuggestions(newInputValue);
  };

  const handleSearchClick = () => {
    if (inputValue.trim()) {
      navigate(`/search/${inputValue.trim()}`);
    }
  };

  const handleClearInput = () => {
    setInputValue('');
    setOptions([]);
  };

  
  return (
    

    
    <div className="container my-4">
  <h2 className="text-center mb-3" style={{ fontFamily: "Arial, sans-serif" }}>STOCK SEARCH</h2>
  <div className="row justify-content-center">
    <div className="col-lg-6 col-md-8 col-sm-10">
      
      <Autocomplete
        freeSolo
        id="stock-search"
        inputValue={inputValue}
        onInputChange={handleInputChange}
        loading={isLoading}
        loadingText={ <Spinner animation="border" variant="primary" />}
        options={options.filter(option => option.type === 'Common Stock' && !option.symbol.includes('.'))}
        getOptionLabel={option => `${option.symbol} | ${option.description}`}
        onChange={(event, newValue) => {
          if (newValue) {
            navigate(`/search/${newValue.symbol}`);
          }
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Enter stock ticker symbol"
            variant="outlined"
            
            InputProps={{
              ...params.InputProps,
              sx:{borderRadius:'50px',color:'#1d259a'},
              endAdornment: (
                <React.Fragment>
                  
                  <FontAwesomeIcon icon={faMagnifyingGlass} onClick={handleSearchClick} style={{ cursor: 'pointer'  ,marginRight: '10px' }} />
                  <FontAwesomeIcon icon={faXmark} onClick={handleClearInput} style={{ cursor: 'pointer'}} />
                </React.Fragment>
              ),
            }}
          />
        )}
      />
    </div>
  </div>
</div>
  )
}

export default Search;






