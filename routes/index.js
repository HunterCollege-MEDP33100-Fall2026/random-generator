const fs = require('fs');
var express = require('express');
var router = express.Router();

router.get('/', function (req, res, next) {

  fs.readFile('./data/data.json', 'utf8', function (err, data) {

    if (err) {
      return next(err);
    }

    const quotes = JSON.parse(data);

    const randomIndex = Math.floor(Math.random() * quotes.length);

    const randomQuote = quotes[randomIndex];

    res.render('index', {
      quote: randomQuote.quote,
      color: randomQuote.color
    });

  });

});

module.exports = router;