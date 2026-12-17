const router = require('express').Router();
const { partnerApplication } = require('../controllers/partnerController');

router.post('/apply', partnerApplication);

module.exports = router;