const router = require('express').Router();
const { posApplication } = require('../controllers/POSInquiry');

router.post('/posApplication', posApplication);

module.exports = router;
