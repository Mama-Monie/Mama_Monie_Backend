const router = require('express').Router();
const { 
  initializeDonation, 
  donationWebhook, 
  getAllDonationHistory
} = require('../controllers/donateController');

router.post('/initializeDonation', initializeDonation);
router.post('/donationWebhook', donationWebhook);
router.get('/donationHistory', getAllDonationHistory);

module.exports = router;
