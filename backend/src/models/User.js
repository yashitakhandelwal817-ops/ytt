const pool = require('../config/database');

class User {
  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async findByPhone(phoneNumber) {
    const [rows] = await pool.query('SELECT * FROM users WHERE phone_number = ?', [phoneNumber]);
    return rows[0];
  }

  static async findByEmail(email) {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  }

  static async create(phoneNumber, fullName, email) {
    const [result] = await pool.query(
      'INSERT INTO users (phone_number, full_name, email) VALUES (?, ?, ?)',
      [phoneNumber, fullName, email]
    );
    return result.insertId;
  }

  static async updateOTP(phoneNumber, otp) {
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // OTP expires in 10 minutes
    await pool.query(
      'UPDATE users SET otp = ?, otp_expires_at = ? WHERE phone_number = ?',
      [otp, expiresAt, phoneNumber]
    );
  }

  static async verifyOTP(phoneNumber, otp) {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE phone_number = ? AND otp = ? AND otp_expires_at > NOW()',
      [phoneNumber, otp]
    );
    return rows.length > 0;
  }

  static async markAsVerified(phoneNumber) {
    await pool.query(
      'UPDATE users SET is_verified = TRUE, otp = NULL, otp_expires_at = NULL WHERE phone_number = ?',
      [phoneNumber]
    );
  }
}

module.exports = User;
