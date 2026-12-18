const router = require('express').Router();
const { partnerApplication } = require('../controllers/partnerController');
const { validatePartnerForm } = require('../middleware/partnerValidation'); 

router.post('/apply', validatePartnerForm, partnerApplication);

module.exports = router;