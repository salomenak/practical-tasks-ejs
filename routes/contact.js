var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
    res.render('contact', {
        title: 'კონტაქტი',
        email: 'info@portfolio.ge',
        isAvailableForHire: true
    });
});

module.exports = router;