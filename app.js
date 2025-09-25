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

/app.get('/feedback-xml', (req, res) => {
  const fs = require('fs');
  const xmlbuilder = require('xmlbuilder');

  fs.readFile('feedbacks.jsonl', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Could not read feedback file');
    }

    const lines = data.trim().split('\n');
    const limit = 100; // Limit to last 100 feedback entries
    const recentLines = lines.slice(-limit);

    const root = xmlbuilder.create('feedbacks');

    recentLines.forEach(line => {
      try {
        const entry = JSON.parse(line);
        const feedbackNode = root.ele('feedback');
        feedbackNode.ele('wentWell', entry.wentWell);
        feedbackNode.ele('didntGoWell', entry.didntGoWell);
        feedbackNode.ele('suggestions', entry.suggestions);
        feedbackNode.ele('timestamp', entry.timestamp);
      } catch (e) {
        console.error('Error parsing line:', e);
      }
    });

    const xmlString = root.end({ pretty: true });
    res.header('Content-Type', 'application/xml');
    res.send(xmlString);
  });
});

