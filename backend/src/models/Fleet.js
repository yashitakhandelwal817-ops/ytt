const pool = require('../config/database');

class Fleet {
  static async findById(id) {
    const [rows] = await pool.query('SELECT * FROM fleet WHERE id = ?', [id]);
    return rows[0];
  }

  static async findAll() {
    const [rows] = await pool.query(
      'SELECT * FROM fleet WHERE is_available = TRUE ORDER BY vehicle_type'
    );
    return rows;
  }

  static async findByType(vehicleType) {
    const [rows] = await pool.query(
      'SELECT * FROM fleet WHERE vehicle_type = ? AND is_available = TRUE',
      [vehicleType]
    );
    return rows;
  }

  static async create(vehicleData) {
    const {
      vehicleName, vehicleType, registrationNumber, pucNumber,
      pucExpiry, color, seats, isAc
    } = vehicleData;

    const [result] = await pool.query(
      `INSERT INTO fleet (vehicle_name, vehicle_type, registration_number, 
       puc_certificate_number, puc_expiry, color, seats, is_ac)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [vehicleName, vehicleType, registrationNumber, pucNumber, pucExpiry, color, seats, isAc]
    );
    return result.insertId;
  }

  static async updateAvailability(vehicleId, isAvailable) {
    await pool.query(
      'UPDATE fleet SET is_available = ?, updated_at = NOW() WHERE id = ?',
      [isAvailable, vehicleId]
    );
  }

  static async getStats() {
    const [rows] = await pool.query(`
      SELECT vehicle_type, COUNT(*) as count, SUM(CASE WHEN is_available = TRUE THEN 1 ELSE 0 END) as available
      FROM fleet
      GROUP BY vehicle_type
    `);
    return rows;
  }

  static async getPricing() {
    const [rows] = await pool.query(
      'SELECT * FROM fare_config WHERE is_active = TRUE'
    );
    return rows;
  }
}

module.exports = Fleet;
