const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Initialize Express app
const app = express();

// Connect to MongoDB Atlas
connectDB();

// Middlewares
app.use(cors());
app.use(express.json()); // Body parser

// Mount routes
app.use('/tasks', require('./routes/tasks'));

// Root route (for health check / description of the API)
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the Task Manager REST API!',
    docs: 'Endpoints available: GET /tasks, POST /tasks, PUT /tasks/:id, DELETE /tasks/:id'
  });
});

// 404 Route handler for undefined paths
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    error: `Not Found - ${req.originalUrl}`
  });
});

// Set port and start server
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`Error: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});
