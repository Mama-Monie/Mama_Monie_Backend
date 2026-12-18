const router = require('express').Router();
const { 
  initializeDonation, 
  donationWebhook, 
  getAllDonationHistory
} = require('../controllers/donateController');

router.post('/initializeDonation', initializeDonation);
router.post('/donationWebhook', donationWebhook);
router.get('/donationHistory', getAllDonationHistory);

router.post('/initializeDonation', validateDonationForm, initializeDonation);
router.post('/donationWebhook', verifyKoraSignature, donationWebhook);
router.get('/verifyDonation', validateDonationReference, verifyDonation);

module.exports = router;