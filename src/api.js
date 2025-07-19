import axios from 'axios';

// Global configuration
const site = 'http://localhost:2034';
const route = '/api/v1/admin/';
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1MWQ2NTA2MjhlMmIzMzMyZjc5NWZkZiIsImlhdCI6MTY5NzA4ODEzNywiZXhwIjoxNjk3MzQ3MzM3fQ.70i6dqYSBuD2rZRkJdSzO2rOt7uOzV0fZai3zYZqN4M';

// Create instance
const API = axios.create({
  baseURL: `${site}${route}`,
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
});

export default API;