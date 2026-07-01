const pool = require('../config/database');

class Driver {
  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM drivers WHERE id = ?', [id]);
    return rows[0];
  }

  static async findAll(limit = 50, offset = 0) {
    const [rows] = await pool.query(
      'SELECT * FROM drivers WHERE is_verified = TRUE ORDER BY rating DESC LIMIT ? OFFSET ?',
      [limit, offset]
    );
    return rows;
  }

  static async findActive() {
    const [rows] = await pool.query(
      'SELECT * FROM drivers WHERE status = "active" AND is_verified = TRUE ORDER BY rating DESC'
    );
    return rows;
  }

  static async create(driverData) {
    const {
      fullName, phoneNumber, email, licenseNumber,
      licenseExpiry, experienceYears, languages
    } = driverData;

    const [result] = await pool.query(
      `INSERT INTO drivers (full_name, phone_number, email, license_number, 
       license_expiry, experience_years, languages)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [fullName, phoneNumber, email, licenseNumber, licenseExpiry, experienceYears, languages]
    );
    return result.insertId;
  }

  static async updateStatus(driverId, status) {
    await pool.query(
      'UPDATE drivers SET status = ?, updated_at = NOW() WHERE id = ?',
      [status, driverId]
    );
  }

  static async updateRating(driverId, rating) {
    await pool.query(
      'UPDATE drivers SET rating = ?, updated_at = NOW() WHERE id = ?',
      [rating, driverId]
    );
  }

  static async updateRideCount(driverId) {
    await pool.query(
      'UPDATE drivers SET total_rides = total_rides + 1, updated_at = NOW() WHERE id = ?',
      [driverId]
    );
  }

  static async verify(driverId) {
    await pool.query(
      'UPDATE drivers SET is_verified = TRUE, updated_at = NOW() WHERE id = ?',
      [driverId]
    );
  }
}

module.exports = Driver;
