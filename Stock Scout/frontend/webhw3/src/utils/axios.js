// src/api/axios.js
import axios from 'axios';

const instance = axios.create({
  // baseURL: 'http://localhost:3001'
  baseURL: 'http://54.165.228.135'
});

export default instance;
