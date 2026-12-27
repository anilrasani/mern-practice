const { getUsers } = require('../controllers/users.controller');

const router = require('express').Router();


router.use('/auth', require('./auth.route'));
router.use('/mobile_otp', require('./mobileOtp'));
router.use('/users',require('./users.router'));


router.get('/', (req, res) => {
  res.json({ message: 'API is running successfully..!' });
  console.log(res);
});

router.get('/auth',(req,res)=>{
    res.json({ message:'API Auth Responsing..!'});
    console.log(res);
});

router.get('/users',(req,res)=>{
    console.log(res)
})


module.exports = router;