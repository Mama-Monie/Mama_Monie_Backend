const router = require('express').Router();
const { getNigerianBanks, resolveBankAccount } = require('../controllers/adminController');
const { authenticate } = require('../middleware/authenticate');
const { validateResolveAccount } = require('../middleware/loanValidation');

router.get('/banks', authenticate, getNigerianBanks);
router.post('/resolvebankaccount', authenticate, validateResolveAccount, resolveBankAccount);

module.exports = router;