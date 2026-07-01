const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { generateOTP, validatePhoneNumber } = require('../utils/helpers');

// POST /api/otp/send - Send OTP to phone number
router.post('/send', async (req, res, next) => {
  try {
    const { phoneNumber } = req.body;

    if (!phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required'
      });
    }

    const cleanPhone = phoneNumber.replace(/\D/g, '');
    if (!validatePhoneNumber(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number format'
      });
    }

    // Generate OTP
    const otp = generateOTP();

    // Find or create user
    let user = await User.findByPhone(cleanPhone);
    if (!user) {
      await User.create(cleanPhone, null, null);
    }

    // Update OTP in database
    await User.updateOTP(cleanPhone, otp);

    // TODO: Send OTP via SMS (Twilio)
    console.log(`OTP for ${cleanPhone}: ${otp}`);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      // For development only - remove in production
      ...(process.env.NODE_ENV === 'development' && { otp })
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/otp/verify - Verify OTP
router.post('/verify', async (req, res, next) => {
  try {
    const { phoneNumber, otp } = req.body;

    if (!phoneNumber || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Phone number and OTP are required'
      });
    }

    const cleanPhone = phoneNumber.replace(/\D/g, '');

    // Verify OTP
    const isValid = await User.verifyOTP(cleanPhone, otp);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired OTP'
      });
    }

    // Mark user as verified
    await User.markAsVerified(cleanPhone);

    const user = await User.findByPhone(cleanPhone);

    res.json({
      success: true,
      message: 'OTP verified successfully',
      data: {
        userId: user.id,
        isVerified: user.is_verified
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
