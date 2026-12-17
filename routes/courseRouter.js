const router = require('express').Router();
const { courseApplication } = require('../controllers/courseController');

router.post('/apply', courseApplication);

module.exports = router;