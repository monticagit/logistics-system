const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Import data and routes
const { getShipments, getTasks, getExceptions, getKPIs } = require('./data/mockData');

// API Routes
app.get('/api/shipments', (req, res) => {
  res.json(getShipments());
});

app.get('/api/tasks', (req, res) => {
  res.json(getTasks());
});

app.get('/api/exceptions', (req, res) => {
  res.json(getExceptions());
});

app.get('/api/kpis', (req, res) => {
  res.json(getKPIs());
});

app.get('/api/upcoming-shipments', (req, res) => {
  const shipments = getShipments();
  const upcoming = shipments.filter(s => 
    new Date(s.deliveryDate) >= new Date() && !s.exception
  ).slice(0, 20);
  res.json(upcoming);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
