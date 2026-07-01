# Getting Started - Development Guide

Quick setup guide to run the Yaashi Tour and Travels project locally.

## Prerequisites

Ensure you have the following installed:
- **Node.js 24+** - [Download](https://nodejs.org)
- **MySQL 8+** - [Download](https://dev.mysql.com/downloads/mysql/)
- **Git** - [Download](https://git-scm.com)
- **Code Editor** - VS Code recommended

## Step 1: Clone/Setup Project

```bash
# Navigate to your projects folder
cd your_projects_folder

# The project structure is:
# ytt/
# ├── backend/    # Express API server
# ├── frontend/   # React app
# └── README.md
```

## Step 2: Setup Database

### Option A: Using MySQL Command Line

```bash
# Open MySQL
mysql -u root -p

# Create database
CREATE DATABASE ytt_db;
USE ytt_db;

# Import schema
SOURCE /path/to/backend/src/config/schema.sql;

# Insert sample fare configuration
INSERT INTO fare_config (vehicle_type, base_fare, per_km_charge, min_charge) VALUES
('hatchback', 50, 15, 100),
('sedan', 75, 18, 150),
('suv', 100, 20, 200);

# Verify tables created
SHOW TABLES;
```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Create new schema: `ytt_db`
3. Open File → Open SQL Script
4. Select `backend/src/config/schema.sql`
5. Execute the script
6. Add sample fare data using the SQL above

## Step 3: Configure Backend

```bash
# Navigate to backend
cd backend

# Install dependencies (if not already done)
npm install

# Create/verify .env file exists
# Check that it contains:
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=ytt_db
JWT_SECRET=yashita_tour_travels_secret_key_dev_2026
```

## Step 4: Start Backend Server

```bash
# From backend folder
npm run dev

# Expected output:
# ✓ Database connection successful
# Server is running on port 5000
# Environment: development
```

### Test Backend APIs

Open Postman or browser and test:
- `http://localhost:5000/health` - Should return `{"status":"OK"}`
- `http://localhost:5000/api/fleet` - Should return available vehicles
- `http://localhost:5000/api/drivers` - Should return drivers list

## Step 5: Configure Frontend

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies (if not already done)
npm install

# Verify .env file contains:
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_FRONTEND_URL=http://localhost:3000
```

## Step 6: Start Frontend Development Server

```bash
# From frontend folder
npm start

# Expected output:
# Compiled successfully!
# You can now view frontend in the browser.
# Local:   http://localhost:3000
```

The app will automatically open in your browser at `http://localhost:3000`

## Step 7: Test the Application

### Test Flow

1. **Visit Home Page** (`http://localhost:3000`)
   - See landing page with USP highlights
   - Navigate using header menu

2. **Test Booking Form** (`http://localhost:3000/booking`)
   - Select trip type (Local Sightseeing, Outstation, etc.)
   - Enter pickup and drop locations
   - Select vehicle type (Hatchback, Sedan, SUV)
   - Click "Get Fare Estimate" button
   - Should see estimated fare from backend
   - Fill in passenger details
   - Click "Book Now" to create booking

3. **Check Booking Confirmation**
   - Should see booking reference number
   - Can view booking in Dashboard

4. **Test Dashboard** (`http://localhost:3000/dashboard`)
   - Shows booking history
   - (Note: Full booking retrieval needs authentication)

### Backend API Testing with Postman

1. **OTP Request**
   ```
   POST http://localhost:5000/api/otp/send
   Body: {"phoneNumber": "9876543210"}
   ```

2. **Fare Estimate**
   ```
   POST http://localhost:5000/api/bookings/estimate
   Body: {"distance": 15, "vehicleType": "sedan"}
   ```

3. **Create Booking**
   ```
   POST http://localhost:5000/api/bookings/create
   Body: {
     "phoneNumber": "9876543210",
     "passengerName": "John Doe",
     "passengerEmail": "john@example.com",
     "tripType": "outstation",
     "pickupLocation": "Ajmer Station",
     "dropLocation": "Jaipur Airport",
     "pickupDatetime": "2026-06-25T14:30:00",
     "vehicleCategory": "sedan",
     "estimatedDistance": 150,
     "estimatedFare": 2700
   }
   ```

## Development Commands

### Backend

```bash
cd backend

# Start development server
npm run dev

# Start production server
npm start

# Check dependencies
npm list
```

### Frontend

```bash
cd frontend

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended unless necessary)
npm run eject
```

## Useful Tips

### Hot Reload
- **Backend**: Changes are automatically reloaded when you save files
- **Frontend**: React dev server also auto-reloads on file changes

### Debugging Backend

```javascript
// Add console.log statements
console.log('Debugging info:', data);

// Or use VS Code debugger
// Add breakpoints and use Debug: Start Debugging
```

### Debugging Frontend

```javascript
// Use React Developer Tools browser extension
// https://chrome.google.com/webstore/detail/react-developer-tools

// Console logs appear in browser console
console.log('Frontend debug:', data);
```

### Common Issues

**Issue**: `npm: command not found`
- **Solution**: Reinstall Node.js or add to PATH

**Issue**: Database connection error
- **Solution**: Verify MySQL is running and credentials in .env are correct
- Check MySQL service: `sudo service mysql status` (Linux/Mac)

**Issue**: Port 5000 already in use
- **Solution**: Change PORT in .env to different port like 5001

**Issue**: Frontend can't connect to backend
- **Solution**: 
  - Verify backend is running on port 5000
  - Check REACT_APP_API_BASE_URL in .env

## File Structure Reference

```
backend/
├── src/
│   ├── app.js              # Express app setup
│   ├── server.js           # Server entry point
│   ├── config/
│   │   ├── database.js     # MySQL connection
│   │   └── schema.sql      # Database schema
│   ├── models/             # Database operations
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth, error handling
│   └── utils/              # Helper functions
├── .env                    # Environment variables
└── package.json            # Dependencies

frontend/
├── src/
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── utils/
│   │   └── api.js          # API client
│   ├── App.js              # Main component
│   └── index.js            # React entry
├── .env                    # Environment variables
└── package.json            # Dependencies
```

## Next Steps

After setup and basic testing:

1. **Create sample data** - Add drivers and vehicles manually
2. **Test OTP flow** - Implement SMS if Twilio is configured
3. **Test payments** - Add Razorpay integration
4. **Style improvements** - Add Tailwind CSS or other CSS framework
5. **Admin panel** - Build admin dashboard for managing bookings

## Documentation

- **Project README**: [README.md](../README.md)
- **Backend Guide**: [backend/README.md](../backend/README.md)
- **Implementation Progress**: [PROGRESS.md](../PROGRESS.md)
- **Requirements**: [requirements.md](../requirements.md)

## Support

For issues or questions:
- Check the README files in each folder
- Review the console output for error messages
- Check browser console (F12) for frontend errors
- Check MySQL logs for database errors

---

**Happy Coding! 🚀**
