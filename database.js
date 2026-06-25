import express from 'express';
import cors from 'cors';
import { config } from './config/constants.js';
import routes from './routes/index.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// CORS Configuration - Allow multiple localhost ports in development
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like curl requests or Postman)
    if (!origin) {
      return callback(null, true);
    }
    
    // In development, allow any localhost port
    if (config.nodeEnv === 'development' && origin.includes('localhost')) {
      return callback(null, true);
    }
    
    // In production, use the configured origin
    if (origin === config.corsOrigin) {
      return callback(null, true);
    }
    
    // Reject other origins
    callback(new Error('CORS not allowed'));
  },
  credentials: true,
};

// Middlewares
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// API Routes
app.use('/api', routes);

// 404 Handler
app.use(notFoundHandler);

// Error Handler
app.use(errorHandler);

export default app;
