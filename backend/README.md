# Yaashi Tour and Travels (YTT) - Backend API

A Node.js/Express backend for the Yaashi Tour and Travels cab booking platform.

## Project Structure

```
backend/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   ├── config/
│   │   ├── database.js        # MySQL connection pool
│   │   └── schema.sql         # Database schema
│   ├── controllers/           # Business logic controllers
│   ├── models/                # Database models
│   │   ├── User.js
│   │   ├── Booking.js
│   │   ├── Driver.js
│   │   └── Fleet.js
│   ├── routes/                # API routes
│   │   ├── bookings.js
│   │   ├── drivers.js
│   │   ├── fleet.js
│   │   ├── otp.js
│   │   └── admin.js (TODO)
│   ├── middleware/            # Custom middleware
│   │   ├── auth.js
│   │   └── errorHandler.js
│   └── utils/                 # Utility functions
│       └── helpers.js
├── .env                       # Environment variables (development)
├── .env.example               # Environment variables template
├── package.json
└── README.md

```

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in the required values:

```bash
cp .env.example .env
```

Required environment variables:
- `PORT` - Server port (default: 5000)
- `DB_HOST` - MySQL host
- `DB_PORT` - MySQL port (default: 3306)
- `DB_USER` - MySQL username
- `DB_PASSWORD` - MySQL password
- `DB_NAME` - Database name
- `JWT_SECRET` - Secret key for JWT tokens
- `TWILIO_*` - Twilio SMS credentials (optional)

### 3. Set Up Database

1. Create a MySQL database:
```sql
CREATE DATABASE ytt_db;
```

2. Import the database schema:
```bash
mysql -h localhost -u root -p ytt_db < src/config/schema.sql
```

### 4. Insert Sample Data (Optional)

Sample fare configuration:
```sql
INSERT INTO fare_config (vehicle_type, base_fare, per_km_charge, min_charge) VALUES
('hatchback', 50, 15, 100),
('sedan', 75, 18, 150),
('suv', 100, 20, 200);
```

### 5. Run the Server

**Development:**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Bookings
- `POST /api/bookings/estimate` - Get fare estimate
- `POST /api/bookings/create` - Create a new booking
- `GET /api/bookings/:id` - Get booking details

### OTP
- `POST /api/otp/send` - Send OTP to phone number
- `POST /api/otp/verify` - Verify OTP and complete signup

### Drivers
- `GET /api/drivers` - List all verified drivers
- `GET /api/drivers/active` - List active drivers
- `GET /api/drivers/:id` - Get driver details

### Fleet
- `GET /api/fleet` - List available vehicles
- `GET /api/fleet/type/:vehicleType` - Get vehicles by type
- `GET /api/fleet/pricing` - Get fare pricing

## Error Handling

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description"
}
```

## Development Notes

- The backend uses MySQL for data persistence
- OTP validation has a 10-minute expiry
- All phone numbers are stored without formatting
- JWT tokens are used for admin authentication
- CORS is enabled for frontend communication

## Future Enhancements

- [ ] SMS integration with Twilio
- [ ] Email notifications with Nodemailer
- [ ] Payment gateway integration (Razorpay)
- [ ] Admin dashboard APIs
- [ ] Real-time ride tracking
- [ ] Automated testing suite
- [ ] API documentation with Swagger
