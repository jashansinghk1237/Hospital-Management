// backend/app.js
// Main server file for Hospital-Management
const connectDB = require("./config/db");


const express = require('express');
connectDB();
const path = require('path');
const fs = require('fs');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Ensure data folder exists (we store data as JSON files per project requirements)
const DATA_DIR = path.join(__dirname, '..', 'database', 'seed-data');
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Middlewares
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Routes - keep these modular in /backend/routes
// We'll register route files if they exist; otherwise skip gracefully.
const tryRegister = (routePath, mountPoint) => {
  try {
    const route = require(routePath);
    app.use(mountPoint, route);
  } catch (err) {
    // route file might not exist yet — that's fine while scaffolding
    console.warn(`Route not registered: ${routePath} — ${err.message}`);
  }
};

tryRegister('./routes/patients');    // mounted at /api/patients inside that file
tryRegister('./routes/pharmacy');    // mounted at /api/pharmacy
tryRegister('./routes/ambulance');   // mounted at /api/ambulance
tryRegister('./routes/index');       // generic router (health checks, version)

// Serve frontend build (if present)
const FRONTEND_BUILD = path.join(__dirname, '..', '..', 'frontend', 'build');
if (fs.existsSync(FRONTEND_BUILD)) {
  app.use(express.static(FRONTEND_BUILD));
  app.get('*', (req, res) => res.sendFile(path.join(FRONTEND_BUILD, 'index.html')));
} else {
  // Simple root response when frontend build not present
  app.get('/', (req, res) => {
    res.json({
      project: 'Hospital-Management',
      status: 'backend running',
      docs: 'Add a frontend build in /frontend/build to serve static files.'
    });
  });
}

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Generic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Hospital-Management backend listening on port ${PORT}`);
});

module.exports = app;
