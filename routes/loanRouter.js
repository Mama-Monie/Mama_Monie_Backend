const router = require('express').Router();
const { 
  loanApplication, 
  initializeRepayment, 
  paymentWebhook 
} = require('../controllers/loanController');

router.post('/loanApplication', loanApplication);
router.post('/initializeRepayment', initializeRepayment);
router.post('/paymentWebhook', paymentWebhook);

module.exports = router;
