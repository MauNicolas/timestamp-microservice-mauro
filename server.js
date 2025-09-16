// ============================================
//                  MAURO
//         Timestamp Microservice API
//            freeCodeCamp Project
// ============================================

// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Enable CORS (Cross-Origin Resource Sharing)
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Root endpoint - serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// 🚀 MAIN API ENDPOINT BY: MAURO
app.get('/api/:date?', (req, res) => {
  const dateParam = req.params.date;
  let date;

  try {
    if (!dateParam) {
      // Test 7 & 8: Empty date parameter should return current time
      date = new Date();
    } else {
      // Check if the parameter is a Unix timestamp (all digits)
      if (/^\d+$/.test(dateParam)) {
        // Test 4: Handle Unix timestamp in milliseconds
        date = new Date(parseInt(dateParam));
      } else {
        // Test 2, 3, 5: Handle date strings
        date = new Date(dateParam);
      }
    }

    // Test 6: Check if date is invalid
    if (date.toString() === 'Invalid Date') {
      return res.json({ error: 'Invalid Date' });
    }

    // Test 2, 3, 7, 8: Return valid response
    res.json({
      unix: date.getTime(),
      utc: date.toUTCString()
    });

  } catch (error) {
    // Handle any parsing errors
    res.json({ error: 'Invalid Date' });
  }
});

// Test API endpoint for debugging
app.get('/api/test', (req, res) => {
  res.json({
    message: "Timestamp API by MAURO is working!",
    endpoints: [
      "GET /api/:date? - Get timestamp for date",
      "GET /api/ - Get current timestamp", 
      "GET /api/1451001600000 - Unix timestamp example",
      "GET /api/2015-12-25 - Date string example"
    ]
  });
});

// Error handling middleware
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log('🚀 MAURO\'s Timestamp API is running on port ' + port);
  console.log('📡 Server: http://localhost:' + port);
  console.log('🧪 Test endpoints:');
  console.log('   Current time: /api/');
  console.log('   Unix timestamp: /api/1451001600000');
  console.log('   Date string: /api/2015-12-25');
  console.log('   Invalid date: /api/invalid-date');
});

module.exports = app;