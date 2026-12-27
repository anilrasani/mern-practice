const router = require('express').Router();
const otp = require('../controllers/mobileOtpController');

router.post('/send', otp.mobileNo);
router.post('/verify', otp.mobileOTP);

module.exports = router;