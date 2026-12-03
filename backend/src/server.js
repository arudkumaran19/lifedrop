const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables before importing security config
dotenv.config();

const connectDB = require('./config/db');
require('./config/security'); // Validates production JWT_SECRET configuration at boot
const rateLimiter = require('./middleware/rateLimiter');
const sanitizeInput = require('./middleware/sanitizeMiddleware');

const app = express();
app.disable('x-powered-by');

// Security Headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  next();
});

// CORS Configuration
const allowedOrigins = [process.env.FRONTEND_URL, process.env.CLIENT_URL]
  .filter(Boolean)
  .flatMap((entry) => entry.split(','))
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true
  })
);

app.use(express.json({ limit: '100kb' }));
app.use(sanitizeInput);

// Connect to Database
connectDB();

// Domain Feature Routes
const authRoutes = require('./features/auth/authRoutes');
const adminRoutes = require('./features/admin/adminRoutes');
const analyticsRoutes = require('./features/analytics/analyticsRoutes');
const notificationRoutes = require('./features/notifications/notificationRoutes');
const donorRoutes = require('./features/donor-registration/donorRoutes');
const donorBrowseRoutes = require('./features/donor-browse/donorBrowseRoutes');
const requestRoutes = require('./features/blood-request/requestRoutes');
const activeRequestRoutes = require('./features/requests/activeRequestRoutes');

// Root & Health Endpoints
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    service: 'LifeDrop API',
    status: 'healthy',
    database: global.isMongoConnected ? 'connected' : 'in-memory-mode'
  });
});

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    status: 'healthy',
    database: global.isMongoConnected ? 'connected' : 'in-memory-mode',
    timestamp: new Date().toISOString()
  });
});

// Auth & Write Rate Limiters
const authLimiter = rateLimiter({ max: 60, windowMs: 15 * 60 * 1000 });
const writeLimiter = rateLimiter({ max: 40, windowMs: 15 * 60 * 1000 });

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/notifications', notificationRoutes);

app.post('/api/donors', writeLimiter);
app.use('/api/donors', donorRoutes);
app.use('/api/donors', donorBrowseRoutes);

app.post('/api/requests', writeLimiter);
app.use('/api/requests', requestRoutes);
app.use('/api/requests', activeRequestRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message === 'Origin not allowed by CORS' ? err.message : 'An unexpected server error occurred',
    ...(process.env.NODE_ENV === 'development' ? { error: err.message } : {})
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[LifeDrop Server]: Running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});
