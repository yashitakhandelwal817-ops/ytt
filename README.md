# Yaashi Tour and Travels (YTT) - Full-Stack Web Application

A complete cab booking platform for Ajmer & Pushkar regions, built with React.js frontend and Node.js/Express backend.

## Project Structure

```
ytt/
├── backend/                   # Node.js/Express API server
│   ├── src/
│   │   ├── app.js             # Express app configuration
│   │   ├── server.js          # Server entry point
│   │   ├── config/            # Configuration files
│   │   ├── controllers/       # Business logic
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Custom middleware
│   │   └── utils/             # Utility functions
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── README.md
│
├── frontend/                  # React.js frontend
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # Context API state
│   │   ├── utils/             # Utility functions
│   │   ├── styles/            # CSS files
│   │   ├── App.js             # Main app component
│   │   └── index.js           # React entry point
│   ├── .env                   # Environment variables
│   ├── package.json
│   └── public/
│
├── implementation.md          # Implementation checklist
├── requirements.md            # Project requirements
├── features.md                # Feature analysis
└── README.md                  # This file
```

## Tech Stack

### Frontend
- **React.js 18** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Styling (can be extended with Tailwind CSS)

### Backend
- **Node.js 24** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL 8** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email sending
- **Twilio** - SMS notifications

### Deployment
- **Frontend**: Vercel
- **Backend**: Render/Heroku/AWS
- **Database**: MySQL hosted on cloud provider

## Quick Start

### Prerequisites
- Node.js 24+
- MySQL 8+
- npm or yarn

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your database credentials

# Set up database
mysql -u root -p < src/config/schema.sql

# Run the server
npm start
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
# .env file is already configured

# Start development server
npm start
# App runs on http://localhost:3000
```

## API Endpoints

### Public Endpoints
- `GET /health` - Server health check
- `POST /api/otp/send` - Request OTP for phone verification
- `POST /api/otp/verify` - Verify OTP
- `POST /api/bookings/create` - Create a new booking
- `POST /api/bookings/estimate` - Get fare estimate
- `GET /api/drivers` - List verified drivers
- `GET /api/fleet` - List available vehicles

### Admin Endpoints (Requires Authentication)
- `GET /api/admin/bookings` - List all bookings
- `POST /api/admin/assign-trip` - Assign driver to booking
- `PUT /api/admin/bookings/:id/status` - Update booking status

## Database Schema

Key tables:
- **users** - Passenger information
- **drivers** - Driver details
- **fleet** - Vehicle information
- **bookings** - Ride bookings
- **transactions** - Payment records
- **admin_users** - Admin accounts
- **ratings** - Driver ratings and reviews
- **fare_config** - Pricing configuration

## Key Features Implemented

✅ Backend Infrastructure
- Express.js server with modular structure
- MySQL database with complete schema
- OTP-based phone verification
- Booking fare estimation
- Driver and fleet management APIs
- Admin dispatch system

✅ Frontend Infrastructure  
- React with React Router
- Component-based architecture
- API integration with axios
- Booking form with fare calculation
- Dashboard for booking history
- Responsive navigation

## Features in Development

### Phase 4: Passenger Frontend
- [ ] Booking form enhancements
- [ ] Real-time fare estimates
- [ ] Live tracking
- [ ] Payment integration
- [ ] Customer support widgets

### Phase 5: Admin Panel
- [ ] Driver management dashboard
- [ ] Fleet management interface
- [ ] Booking dispatch system
- [ ] Analytics and reporting
- [ ] Revenue tracking

### Phase 6-10: Additional Features
- SMS/Email notifications
- Payment gateway integration
- SEO optimization
- Security hardening
- Production deployment

## Development Workflow

1. Create a new branch for features
2. Make changes to backend/frontend as needed
3. Test thoroughly on local environment
4. Create pull requests for review
5. Deploy to staging for QA
6. Merge to main and deploy to production

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=ytt_db
JWT_SECRET=your_secret_key
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
```

### Frontend (.env)
```
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_FRONTEND_URL=http://localhost:3000
```

## Documentation

- [Backend README](./backend/README.md) - Backend API documentation
- [Requirements](./requirements.md) - Detailed project requirements
- [Feature Analysis](./features.md) - Competitor analysis and recommendations
- [Implementation Checklist](./implementation.md) - Task tracking

## Contributing

1. Follow the project structure and naming conventions
2. Write clean, documented code
3. Test your changes before committing
4. Include comments for complex logic
5. Update README/documentation as needed

## License

This project is proprietary software for Yaashi Tour and Travels.

## Support

For issues, feature requests, or questions:
- 📧 Email: support@yaashitravels.com
- 📞 Phone: 24/7 Hotline
- 💬 WhatsApp: Direct support

---

**Current Status**: Phase 1-2 Infrastructure Complete | Active Development in Progress
