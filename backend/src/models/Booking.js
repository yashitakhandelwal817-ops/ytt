const pool = require('../config/database');

class Booking {
  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByReference(reference) {
    const [rows] = await pool.query('SELECT * FROM bookings WHERE booking_reference = ?', [reference]);
    return rows[0];
  }

  static async findByUser(userId) {
    const [rows] = await pool.query(
      'SELECT * FROM bookings WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  static async getAllBookings(limit = 50, offset = 0) {
    const [rows] = await pool.query(
      `SELECT b.*, d.full_name as driver_name, d.phone_number as driver_phone, 
              v.vehicle_name, v.registration_number
       FROM bookings b
       LEFT JOIN drivers d ON b.driver_id = d.id
       LEFT JOIN fleet v ON b.vehicle_id = v.id
       ORDER BY b.created_at DESC LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  }

  static async create(bookingData) {
    const {
      bookingReference, userId, tripType, pickupLocation, dropLocation,
      pickupDatetime, vehicleCategory, passengerName, passengerPhone,
      passengerEmail, estimatedDistance, estimatedFare
    } = bookingData;

    const [result] = await pool.query(
      `INSERT INTO bookings 
       (booking_reference, user_id, trip_type, pickup_location, drop_location, 
        pickup_datetime, vehicle_category, passenger_name, passenger_phone, 
        passenger_email, estimated_distance, estimated_fare)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        bookingReference, userId, tripType, pickupLocation, dropLocation,
        pickupDatetime, vehicleCategory, passengerName, passengerPhone,
        passengerEmail, estimatedDistance, estimatedFare
      ]
    );
    return result.insertId;
  }

  static async updateStatus(bookingId, status) {
    await pool.query(
      'UPDATE bookings SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, bookingId]
    );
  }

  static async assignDriverAndVehicle(bookingId, driverId, vehicleId) {
    await pool.query(
      'UPDATE bookings SET driver_id = ?, vehicle_id = ?, status = "assigned", updated_at = NOW() WHERE id = ?',
      [driverId, vehicleId, bookingId]
    );
  }

  static async updatePaymentStatus(bookingId, paymentStatus, transactionId) {
    await pool.query(
      'UPDATE bookings SET payment_status = ?, transaction_id = ?, updated_at = NOW() WHERE id = ?',
      [paymentStatus, transactionId, bookingId]
    );
  }

  static async getBookingsByStatus(status) {
    const [rows] = await pool.query(
      'SELECT * FROM bookings WHERE status = ? ORDER BY created_at DESC',
      [status]
    );
    return rows;
  }
}

module.exports = Booking;
