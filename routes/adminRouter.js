const router = require('express').Router();
const {adminSignUp,verifyEmail,login,forgotPassword,resendOtp,resetPassword,retrieveUserProfile,updateUser,deleteUser,changePassword,disburseLoan,loanWebhook,getNigerianBanksresolveBankAccount
} = require('../controllers/adminController');

const { authenticate } = require('../middleware/authenticate');

const {validateAdminSignUp,validateVerifyEmail,validateLogin,validateEmailOnly,validateResetPassword,validateChangePassword,validateUpdateProfile,validateLoanId
} = require('../middleware/adminValidation');

const { validateResolveAccount } = require('../middleware/loanValidation');
const { verifyKoraSignature } = require('../middleware/verifyKoraSignature');


router.post('/adminSignUp', validateAdminSignUp, adminSignUp);
router.post('/verifyEmail', validateVerifyEmail, verifyEmail);
router.post('/login', validateLogin, login);
router.post('/forgotPassword', validateEmailOnly, forgotPassword);
router.post('/resendOtp', validateEmailOnly, resendOtp);
router.post('/resetPassword', validateResetPassword, resetPassword);

router.get('/api/auth/me', authenticate, retrieveUserProfile);
router.get('/adminProfile', authenticate, retrieveUserProfile);
router.patch('/updateAdmin', authenticate, validateUpdateProfile, updateUser);
router.delete('/deleteAdmin', authenticate, deleteUser);
router.post('/changePassword', authenticate, validateChangePassword, changePassword);
router.post('/disburseLoan/:loanId', authenticate, validateLoanId, disburseLoan);
router.get('/banks', authenticate, getNigerianBanks);
router.post('/resolve-account', authenticate, validateResolveAccount, resolveBankAccount);

router.post('/loanWebhook', verifyKoraSignature, loanWebhook);

module.exports = router;