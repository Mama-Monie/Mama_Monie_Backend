const router = require('express').Router();
const { volunteerApplication } = require('../controllers/volunteerController');

router.post('/apply', volunteerApplication);

module.exports = router;