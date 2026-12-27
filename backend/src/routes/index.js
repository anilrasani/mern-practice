const router = require('express').Router();


router.use('/auth', require('./auth.route'));
router.use('/mobile_otp', require('./mobileOtp'));

router.get('/', (req, res) => {
  res.json({ message: 'API is running successfully..!' });
});
module.exports = router;