require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cron = require('node-cron');
const bodyParser = require('body-parser');
const cors = require('cors');
const { runNetworkCheck } = require('./utils/network');
const assetRoutes = require('./routes/assets');
const requestRoutes = require('./routes/requests');
const dashboardRoutes = require('./routes/dashboard');

const app = express();
const port = process.env.SERVER_PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Make DB pool available to routes
app.use((req, res, next) => {
  req.db = pool;
  next();
});

// Routes
app.use('/assets', assetRoutes);
app.use('/requests', requestRoutes);
app.use('/dashboard', dashboardRoutes);

// Schedule network checks every 10 minutes
cron.schedule('*/10 * * * *', async () => {
  console.log('Running network check...');
  await runNetworkCheck(pool);
});

// Basic auth middleware (expand with JWT if needed)
const authenticate = (req, res, next) => {
  // Placeholder: Check role from headers or JWT
  next();
};

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
