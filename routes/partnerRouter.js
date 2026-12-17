const router = require('express').Router();
const { partnerApplication } = require('../controllers/partnerController');

router.post('/partnerApplication', partnerApplication);

module.exports = router;
