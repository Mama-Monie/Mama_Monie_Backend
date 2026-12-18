const router = require('express').Router();
const { courseApplication } = require('../controllers/courseController');
const { validateCourseForm } = require('../middleware/courseFormValidation'); 

router.post('/courseApplication', validateCourseForm, courseApplication);

module.exports = router;