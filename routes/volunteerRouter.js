const router = require('express').Router();
const { volunteerApplication } = require('../controllers/volunteerController');
const { validateVolunteerForm } = require('../middleware/volunteerValidation'); 

router.post('/apply', validateVolunteerForm, volunteerApplication);

module.exports = router;