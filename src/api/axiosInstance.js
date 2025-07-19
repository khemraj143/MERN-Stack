import axios from 'axios';
import { BASE_URL, API_ROUTE, AUTH_TOKEN } from '../config/apiConfig';

const API = axios.create({
  baseURL: `${BASE_URL}${API_ROUTE}`,
  headers: {
    Authorization: `Bearer ${AUTH_TOKEN}`,
    'Content-Type': 'application/json',
  },
});

export default API;