const SendOtp = require('sendotp');
const sendOtp = new SendOtp(process.env.MSG91_AUTH_KEY, 'Your code is {{otp}}');

exports.mobileNo = (req, res) => {
  const { number } = req.body;
  if (!number) return res.status(400).json({ message: 'Number is required' });

  sendOtp.send(number, process.env.MSG91_SENDER_ID, (error, data) => {
    if (error || data?.type !== 'success') {
      console.log('OTP send failed', error || data);
      return res.status(502).json({ message: 'Could not send OTP' });
    }
    req.session.mobile = number;
    res.json({ message: 'OTP sent' });
  });
};

exports.mobileOTP = (req, res) => {
  const number = req.session.mobile;
  if (!number) return res.status(400).json({ message: 'Request an OTP first' });

  sendOtp.verify(number, req.body.otp, (error, data) => {
    if (error || data?.type !== 'success') {
      return res.status(400).json({ message: 'Verification failed' });
    }
    delete req.session.mobile;
    res.json({ message: 'Mobile number verified' });
  });
};