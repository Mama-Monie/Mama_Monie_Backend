const router = require('express').Router();
const {initializeDonation,donationWebhook,verifyDonation} = require('../controllers/donateController');

router.post('/initialize', initializeDonation);
router.post('/webhook', donationWebhook);
router.get('/verify', verifyDonation);

module.exports = router;