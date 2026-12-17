const router = require('express').Router();
const { 
  getNigerianBanks, 
  resolveBankAccount 
} = require('../controllers/bankController');

router.get('/getNigerianBanks', getNigerianBanks);
router.post('/resolveBankAccount', resolveBankAccount);

module.exports = router;
