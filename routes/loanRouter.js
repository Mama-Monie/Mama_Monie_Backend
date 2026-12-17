const router = require('express').Router();
const {loanApplication,initializeRepayment,paymentWebhook} = require('../controllers/loanController');

router.post('/apply', loanApplication);
router.post('/repay', initializeRepayment);
router.post('/webhook', paymentWebhook);

module.exports = router;