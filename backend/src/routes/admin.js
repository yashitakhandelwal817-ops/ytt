const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const Booking = require('../models/Booking');
const Driver = require('../models/Driver');
const Fleet = require('../models/Fleet');

// Admin routes - all require authentication
router.use(authMiddleware);

// GET /api/admin/bookings - Get all bookings with filters
router.get('/bookings', async (req, res, next) => {
  try {
    const { status, limit = 50, offset = 0 } = req.query;

    let bookings;
    if (status) {
      bookings = await Booking.getBookingsByStatus(status);
    } else {
      bookings = await Booking.getAllBookings(parseInt(limit), parseInt(offset));
    }

    res.json({
      success: true,
      data: bookings
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/admin/assign-trip - Assign driver and vehicle to booking
router.post('/assign-trip', async (req, res, next) => {
  try {
    const { bookingId, driverId, vehicleId } = req.body;

    if (!bookingId || !driverId || !vehicleId) {
      return res.status(400).json({
        success: false,
        message: 'Booking ID, Driver ID, and Vehicle ID are required'
      });
    }

    // Verify booking exists
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Verify driver exists
    const driver = await Driver.findById(driverId);
    if (!driver) {
      return res.status(404).json({
        success: false,
        message: 'Driver not found'
      });
    }

    // Verify vehicle exists
    const vehicle = await Fleet.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found'
      });
    }

    // Assign trip
    await Booking.assignDriverAndVehicle(bookingId, driverId, vehicleId);
    await Driver.updateStatus(driverId, 'on_trip');
    await Fleet.updateAvailability(vehicleId, false);

    // TODO: Send SMS to driver and passenger

    res.json({
      success: true,
      message: 'Trip assigned successfully',
      data: {
        bookingId,
        driverId,
        vehicleId,
        driverName: driver.full_name,
        vehicleName: vehicle.vehicle_name
      }
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/admin/bookings/:id/status - Update booking status
router.put('/bookings/:id/status', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Status is required'
      });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    await Booking.updateStatus(id, status);

    // If booking is completed, mark driver as available
    if (status === 'completed' && booking.driver_id) {
      await Driver.updateStatus(booking.driver_id, 'active');
      await Fleet.updateAvailability(booking.vehicle_id, true);
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: { bookingId: id, status }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
