const router = require('express').Router();
const {adminSignUp,verifyEmail,login,forgotPassword,resendOtp,resetPassword,retrieveUserProfile,updateUser,deleteUser,changePassword,disburseLoan,
} = require('../controllers/adminController');

// Auth
router.post('/signup', adminSignUp);
router.post('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/resend-otp', resendOtp);
router.post('/reset-password', resetPassword);

// Profile
router.get('/profile', retrieveUserProfile);
router.put('/profile', updateUser);
router.delete('/profile', deleteUser);
router.put('/change-password', changePassword);

// Loans
router.post('/disburse-loan/:loanId', disburseLoan);

module.exports = router;