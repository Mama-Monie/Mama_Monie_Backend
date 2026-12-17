// const router = require('express').Router();
// const { 
//   adminSignUp, 
//   verifyEmail, 
//   login, 
//   forgotPassword, 
//   resendOtp, 
//   resetPassword, 
//   retrieveUserProfile, 
//   updateUser, 
//   deleteUser, 
//   changePassword, 
//   disburseLoan, 
//   loanWebhook 
// } = require('../controllers/adminController');
// const { authenticate } = require('../middleware/authenticate');

// router.post('/adminSignUp', adminSignUp);
// router.post('/verifyEmail', verifyEmail);
// router.post('/login', login);
// router.post('/forgotPassword', forgotPassword);
// router.post('/resendOtp', resendOtp);
// router.post('/resetPassword', resetPassword);

// router.get('/api/auth/me', authenticate, retrieveUserProfile);
// router.get('/adminProfile', authenticate, retrieveUserProfile);
// router.patch('/updateAdmin', authenticate, updateUser);
// router.delete('/deleteAdmin', authenticate, deleteUser);
// router.post('/changePassword', authenticate, changePassword);

// router.post('/disburseLoan/:loanId', authenticate, disburseLoan);
// router.post('/loanWebhook', loanWebhook);

// module.exports = router;
