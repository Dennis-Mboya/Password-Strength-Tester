const express = require('express');
const path = require('path');
const rateLimit = require('express-rate-limit');

const passwordRouter = require('./routes/password');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic rate limiting - optional enhancement
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.use(express.json());
app.use(limiter);

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API routes
app.use('/check-password', passwordRouter);

// Fallback to index.html for any other route (optional for SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
