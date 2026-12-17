const router = require('express').Router();
const { courseApplication } = require('../controllers/courseController');

router.post('/courseApplication', courseApplication);

module.exports = router;
