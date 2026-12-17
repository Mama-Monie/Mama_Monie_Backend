const router = require('express').Router();
const { 
  initializeDonation, 
  donationWebhook, 
  verifyDonation 
} = require('../controllers/donateController');

router.post('/initializeDonation', initializeDonation);
router.post('/donationWebhook', donationWebhook);
router.get('/verifyDonation', verifyDonation);

module.exports = router;
