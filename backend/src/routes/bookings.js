const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const User = require('../models/User');
const Fleet = require('../models/Fleet');
const { generateBookingReference, calculateFare, validatePhoneNumber } = require('../utils/helpers');

// POST /api/bookings/estimate - Calculate estimated fare
router.post('/estimate', async (req, res, next) => {
  try {
    const { distance, vehicleType } = req.body;

    if (!distance || !vehicleType) {
      return res.status(400).json({
        success: false,
        message: 'Distance and vehicle type are required'
      });
    }

    const fareConfigs = await Fleet.getPricing();
    const configMap = {};
    fareConfigs.forEach(config => {
      configMap[config.vehicle_type] = config;
    });

    const estimatedFare = calculateFare(distance, vehicleType, configMap);

    if (!estimatedFare) {
      return res.status(400).json({
        success: false,
        message: 'Invalid vehicle type'
      });
    }

    res.json({
      success: true,
      data: {
        estimatedFare,
        distance,
        vehicleType
      }
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/bookings/create - Create a new booking
router.post('/create', async (req, res, next) => {
  try {
    const {
      phoneNumber, passengerName, passengerEmail, tripType,
      pickupLocation, dropLocation, pickupDatetime, vehicleCategory,
      estimatedDistance, estimatedFare
    } = req.body;

    // Validate input
    if (!phoneNumber || !passengerName || !tripType || !pickupLocation || !dropLocation) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      });
    }

    if (!validatePhoneNumber(phoneNumber.replace(/\D/g, ''))) {
      return res.status(400).json({
        success: false,
        message: 'Invalid phone number'
      });
    }

    // Get or create user
    let user = await User.findByPhone(phoneNumber);
    if (!user) {
      const userId = await User.create(phoneNumber, passengerName, passengerEmail);
      user = { id: userId };
    }

    // Create booking
    const bookingReference = generateBookingReference();
    const bookingId = await Booking.create({
      bookingReference,
      userId: user.id,
      tripType,
      pickupLocation,
      dropLocation,
      pickupDatetime,
      vehicleCategory,
      passengerName,
      passengerPhone: phoneNumber,
      passengerEmail,
      estimatedDistance,
      estimatedFare
    });

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: {
        bookingId,
        bookingReference
      }
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/bookings/:id - Get booking details
router.get('/:id', async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
