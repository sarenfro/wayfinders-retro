const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const xmlbuilder = require('xmlbuilder');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));

// Serve static files from 'public' folder
app.use(express.static('public'));

// Handle feedback submission
app.post('/submit-feedback', (req, res) => {
  const feedback = {
    wentWell: req.body.wentWell.trim(),
    didntGoWell: req.body.didntGoWell.trim(),
    suggestions: req.body.suggestions.trim(),
    timestamp: new Date().toISOString()
  };

  console.log('Received feedback:', feedback);

  fs.appendFile('feedbacks.jsonl', JSON.stringify(feedback) + '\n', (err) => {
    if (err) {
      console.error('File write error:', err);
      return res.status(500).send('Error saving feedback');
    }
    res.redirect('/thank-you.html');
  });
});

// Export feedbacks as XML limited to last 100 entries
app.get('/feedback-xml', (req, res) => {
  fs.readFile('feedbacks.jsonl', 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading feedback file:', err);
      return res.status(500).send('Could not read feedback file');
    }

    const lines = data.trim().split('\n');
    const limit = 100;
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
      } catch(e) {
        console.error('JSON parse error:', e);
      }
    });

    const xmlString = root.end({ pretty: true });
    res.header('Content-Type', 'application/xml');
    res.send(xmlString);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
