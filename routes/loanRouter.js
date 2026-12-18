const router = require('express').Router();
const {loanApplication,initializeRepayment,paymentWebhook}= require('../controllers/loanController');

const {validateLoanForm, validateRepaymentForm} = require('../middleware/loanFormValidation'); 

const { verifyKoraSignature } = require('../middleware/koraWebhookSignature');

router.post('/loanApplication', validateLoanForm, loanApplication);
router.post('/initializeRepayment', validateRepaymentForm, initializeRepayment);
router.post('/paymentWebhook', verifyKoraSignature, paymentWebhook);

module.exports = router;