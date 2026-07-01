-- Create Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE,
  full_name VARCHAR(100),
  otp VARCHAR(6),
  otp_expires_at TIMESTAMP,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_phone_number (phone_number),
  INDEX idx_email (email)
);

-- Create Drivers Table
CREATE TABLE IF NOT EXISTS drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  phone_number VARCHAR(20) UNIQUE NOT NULL,
  email VARCHAR(120),
  license_number VARCHAR(50) UNIQUE NOT NULL,
  license_expiry DATE,
  experience_years INT,
  rating DECIMAL(3, 2) DEFAULT 0,
  total_rides INT DEFAULT 0,
  languages VARCHAR(200),
  status ENUM('active', 'inactive', 'on_trip') DEFAULT 'inactive',
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_phone_number (phone_number),
  INDEX idx_status (status),
  INDEX idx_verified (is_verified)
);

-- Create Fleet Table
CREATE TABLE IF NOT EXISTS fleet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_name VARCHAR(100) NOT NULL,
  vehicle_type ENUM('hatchback', 'sedan', 'suv') NOT NULL,
  registration_number VARCHAR(50) UNIQUE NOT NULL,
  puc_certificate_number VARCHAR(50),
  puc_expiry DATE,
  color VARCHAR(50),
  seats INT DEFAULT 4,
  is_ac BOOLEAN DEFAULT TRUE,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_vehicle_type (vehicle_type),
  INDEX idx_is_available (is_available),
  INDEX idx_registration_number (registration_number)
);

-- Create Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_reference VARCHAR(50) UNIQUE NOT NULL,
  user_id INT NOT NULL,
  driver_id INT,
  vehicle_id INT,
  trip_type ENUM('local_sightseeing', 'outstation', 'airport_transfer', 'hourly_rental') NOT NULL,
  pickup_location VARCHAR(255) NOT NULL,
  drop_location VARCHAR(255) NOT NULL,
  pickup_datetime DATETIME NOT NULL,
  drop_datetime DATETIME,
  estimated_distance DECIMAL(10, 2),
  estimated_fare DECIMAL(10, 2),
  actual_fare DECIMAL(10, 2),
  vehicle_category ENUM('hatchback', 'sedan', 'suv') NOT NULL,
  passenger_name VARCHAR(100) NOT NULL,
  passenger_phone VARCHAR(20) NOT NULL,
  passenger_email VARCHAR(120),
  status ENUM('pending', 'confirmed', 'assigned', 'started', 'completed', 'cancelled') DEFAULT 'pending',
  payment_status ENUM('pending', 'paid', 'failed') DEFAULT 'pending',
  payment_method ENUM('online', 'cash') DEFAULT 'online',
  transaction_id VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE SET NULL,
  FOREIGN KEY (vehicle_id) REFERENCES fleet(id) ON DELETE SET NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_driver_id (driver_id),
  INDEX idx_status (status),
  INDEX idx_payment_status (payment_status),
  INDEX idx_created_at (created_at),
  INDEX idx_booking_reference (booking_reference)
);

-- Create Fare Configuration Table
CREATE TABLE IF NOT EXISTS fare_config (
  id INT AUTO_INCREMENT PRIMARY KEY,
  vehicle_type ENUM('hatchback', 'sedan', 'suv') NOT NULL,
  base_fare DECIMAL(10, 2) NOT NULL,
  per_km_charge DECIMAL(10, 2) NOT NULL,
  min_charge DECIMAL(10, 2),
  night_charge_multiplier DECIMAL(3, 2) DEFAULT 1.25,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY unique_vehicle_type (vehicle_type),
  INDEX idx_is_active (is_active)
);

-- Create Ratings & Reviews Table
CREATE TABLE IF NOT EXISTS ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  driver_id INT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (driver_id) REFERENCES drivers(id) ON DELETE CASCADE,
  INDEX idx_driver_id (driver_id),
  INDEX idx_booking_id (booking_id)
);

-- Create Admin Users Table
CREATE TABLE IF NOT EXISTS admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin', 'manager', 'support') DEFAULT 'support',
  is_active BOOLEAN DEFAULT TRUE,
  last_login TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_email (email),
  INDEX idx_is_active (is_active)
);

-- Create Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_id INT NOT NULL,
  user_id INT NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_gateway ENUM('razorpay', 'cashfree', 'cash') NOT NULL,
  transaction_id VARCHAR(100) UNIQUE,
  status ENUM('pending', 'success', 'failed') DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_booking_id (booking_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

-- Create indexes for better query performance
CREATE INDEX idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX idx_drivers_rating ON drivers(rating DESC);
CREATE INDEX idx_fleet_vehicle_type ON fleet(vehicle_type);
