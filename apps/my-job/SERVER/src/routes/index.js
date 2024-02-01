var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', async function(req, res, next) {
    res.render('index', {
        title: 'CanhChimLac.94@gmail.com'
    });
});

module.exports = router;
