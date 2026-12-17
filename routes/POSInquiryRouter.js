const router = require('express').Router();
const { posApplication } = require('../controllers/POSInquiry');

router.post('/apply', posApplication);

module.exports = router;