const router = require('express').Router();
const { volunteerApplication } = require('../controllers/volunteerController');

router.post('/volunteerApplication', volunteerApplication);

module.exports = router;
