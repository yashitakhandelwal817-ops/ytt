// Generate random OTP
function generateOTP(length = 6) {
  const digits = '0123456789';
  let otp = '';
  for (let i = 0; i < length; i++) {
    otp += digits[Math.floor(Math.random() * 10)];
  }
  return otp;
}

// Generate unique booking reference
function generateBookingReference() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `YTT-${timestamp}-${random}`;
}

// Calculate fare based on distance and vehicle type
function calculateFare(distance, vehicleType, baseFares) {
  const config = baseFares[vehicleType];
  if (!config) return null;

  const baseFare = config.base_fare;
  const perKmCharge = config.per_km_charge;
  const minCharge = config.min_charge || baseFare;

  const fare = baseFare + (distance * perKmCharge);
  return Math.max(fare, minCharge);
}

// Format currency
function formatCurrency(amount, currency = 'INR') {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency
  }).format(amount);
}

// Validate phone number
function validatePhoneNumber(phoneNumber) {
  const regex = /^[0-9]{10}$/;
  return regex.test(phoneNumber);
}

// Validate email
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

module.exports = {
  generateOTP,
  generateBookingReference,
  calculateFare,
  formatCurrency,
  validatePhoneNumber,
  validateEmail
};
