const router = require('express').Router();
const { initializeDonation, donationWebhook,verifyDonation} = require('../controllers/donateController');

const {validateDonationForm,validateDonationReference} = require('../middleware/donateFormValidation');
const { verifyKoraSignature } = require('../middleware/koraWebhookSignature');

router.post('/initializeDonation', validateDonationForm, initializeDonation);
router.post('/donationWebhook', verifyKoraSignature, donationWebhook);
router.get('/verifyDonation', validateDonationReference, verifyDonation);

module.exports = router;