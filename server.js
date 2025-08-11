const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { nanoid } = require('nanoid');
const config = require('./config');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
const MONGODB_URI = config.MONGODB_URI;
// Masked URI log (for debugging without exposing credentials)
const maskedUri = MONGODB_URI.replace(/:\/\/([^:]+):([^@]+)@/, '://$1:****@');
console.log(`Connecting to MongoDB at: ${maskedUri}`);

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000,
  dbName: 'urlshortener',
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => {
  console.error('⚠️  MongoDB connection error:', err.message);
  console.log('💡 The server will continue running, but database features will not work.');
  console.log('💡 To fix this, either:');
  console.log('   1. Install MongoDB locally, or');
  console.log('   2. Use MongoDB Atlas (free cloud service)');
  console.log('   3. Update config.js with your MongoDB connection string');
});

// URL Schema
const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
    trim: true
  },
  shortCode: {
    type: String,
    required: true,
    unique: true,
    default: () => nanoid(6)
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  visitCount: {
    type: Number,
    default: 0
  }
});

const Url = mongoose.model('Url', urlSchema);

// Routes

// Helper to check DB connection state
function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

// GET / - Show form to submit URL (React frontend will handle this)
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// GET /api/health - Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    server: 'Running',
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// POST /api/shorten - Accepts long URL and returns short code
app.post('/api/shorten', async (req, res) => {
  try {
    // Check if MongoDB is connected
    if (!isDatabaseConnected()) {
      return res.status(503).json({ 
        error: 'Database not available. Please check MongoDB connection.',
        details: 'The server is running but cannot connect to the database.'
      });
    }

    const { originalUrl } = req.body;
    
    if (!originalUrl) {
      return res.status(400).json({ error: 'Original URL is required' });
    }

    // Validate URL format using built-in URL constructor
    try {
      const urlObj = new URL(originalUrl);
      if (!['http:', 'https:'].includes(urlObj.protocol)) {
        return res.status(400).json({ error: 'Only HTTP and HTTPS protocols are supported' });
      }
    } catch (error) {
      return res.status(400).json({ error: 'Invalid URL format. Please enter a valid URL starting with http:// or https://' });
    }

    // Check if URL already exists
    let url = await Url.findOne({ originalUrl });
    
    if (url) {
      return res.json({
        originalUrl: url.originalUrl,
        shortUrl: `${req.protocol}://${req.get('host')}/${url.shortCode}`,
        shortCode: url.shortCode
      });
    }

    // Create new URL
    url = new Url({ originalUrl });
    await url.save();

    res.json({
      originalUrl: url.originalUrl,
      shortUrl: `${req.protocol}://${req.get('host')}/${url.shortCode}`,
      shortCode: url.shortCode
    });
  } catch (error) {
    console.error('Error shortening URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
 });

// GET /:shortcode - Redirects to original URL
app.get('/:shortcode', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ 
        error: 'Database not available. Please check MongoDB connection.'
      });
    }
    const { shortcode } = req.params;
    
    const url = await Url.findOne({ shortCode: shortcode });
    
    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    // Increment visit count
    url.visitCount += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/urls - Admin endpoint to list all shortened URLs
app.get('/api/urls', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ 
        error: 'Database not available. Please check MongoDB connection.'
      });
    }
    const urls = await Url.find({}).sort({ createdAt: -1 });
    res.json(urls);
  } catch (error) {
    console.error('Error fetching URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/stats/:shortcode - Get stats for a specific URL
app.get('/api/stats/:shortcode', async (req, res) => {
  try {
    if (!isDatabaseConnected()) {
      return res.status(503).json({ 
        error: 'Database not available. Please check MongoDB connection.'
      });
    }
    const { shortcode } = req.params;
    
    const url = await Url.findOne({ shortCode: shortcode });
    
    if (!url) {
      return res.status(404).json({ error: 'URL not found' });
    }

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      visitCount: url.visitCount,
      createdAt: url.createdAt
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = config.PORT;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});