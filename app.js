const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from 'public' folder (your HTML pages)
app.use(express.static('public'));

// Feedback form submission handler
app.post('/submit-feedback', (req, res) => {
  const feedback = {
    wentWell: req.body.wentWell.trim(),
    didntGoWell: req.body.didntGoWell.trim(),
    suggestions: req.body.suggestions.trim(),
    timestamp: new Date().toISOString()
  };

  console.log('Received feedback:', feedback); // Logs feedback for troubleshooting

  // Attempt to save feedback to file
  fs.appendFile('feedbacks.jsonl', JSON.stringify(feedback) + '\n', (err) => {
    if (err) {
      console.error('File write error:', err);
      return res.status(500).send('Error saving feedback');
    }
    res.redirect('/thank-you.html'); // Redirect on success
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});

// ... existing app code for routes and middleware ...

// Add this XML export route here
app.get('/feedback-xml', (req, res) => {
  // ... XML export logic from Step 1 ...
});

// Start the server
app.listen(PORT, () => {
  console.log(`App is running on port ${PORT}`);
});

