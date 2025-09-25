const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('public'));

app.post('/submit-feedback', (req, res) => {
  const feedback = {
    wentWell: req.body.wentWell.trim(),
    didntGoWell: req.body.didntGoWell.trim(),
    suggestions: req.body.suggestions.trim(),
    timestamp: new Date().toISOString()
  };
  
  fs.appendFile('feedbacks.jsonl', JSON.stringify(feedback) + '\n', err => {
    if (err) {
      console.error('Error saving feedback:', err);
      return res.status(500).send('Internal Server Error');
    }
    res.redirect('/thank-you.html');
  });
});

app.listen(PORT, () => {
  console.log(`App listening at http://localhost:${PORT}`);
});

