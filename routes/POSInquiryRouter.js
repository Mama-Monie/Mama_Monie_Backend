const router = require('express').Router();
const { posApplication } = require('../controllers/POSInquiry'); 
const { validatePosForm } = require('../middleware/posValidation'); 

router.post('/apply', validatePosForm, posApplication);

module.exports = router;