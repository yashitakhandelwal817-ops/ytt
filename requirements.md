# Requirements Specification: Yaashi Tour and Travels (YTT) Cab Booking
*Platform Requirements for Ajmer Cab & Tour Services*

This document defines the functional, non-functional, and technical requirements for the **Yaashi Tour and Travels (YTT)** web application. The platform is dedicated to cab booking in and around Ajmer, Rajasthan, highlighting key USPs: **certified drivers, clean/honest cars, responsiveness, and 24x7 support**.

---

## 1. Project Overview & USPs
YTT aims to become the most trusted cab service in the Ajmer-Pushkar region. Unlike large aggregator platforms, YTT's focus is on premium service quality:
*   **Driver Quality & Honesty:** Only background-verified, polite, and local-route-expert drivers.
*   **Clean & Good Cars:** Well-maintained, air-conditioned vehicles that are sanitized before every trip.
*   **Transparent & Honest Pricing:** No hidden surges, night charges, or surprise toll additions.
*   **Responsive Support:** 24x7 availability with direct WhatsApp integration and phone hotlines.

---

## 2. Technical Stack
*   **Frontend:** React.js (Single Page Application, responsive UI, state management, modern CSS/components).
*   **Backend API:** Node.js with Express.js (RESTful APIs, routing, controllers).
*   **Database:** MySQL (to store bookings, drivers, fleet, and rates).
*   **Hosting:** Vercel (for React) and Render (for Express API & DB).

---

## 3. Functional Requirements

### 3.1. Passenger Frontend (React)

#### A. Interactive Booking Widget
*   **Trip Types:**
    *   *Local Sightseeing:* Tour packages for Ajmer Dargah, Pushkar, Ana Sagar Lake, etc.
    *   *Outstation (One-way / Round-trip):* Ajmer to Jaipur, Udaipur, Jodhpur, Delhi, etc.
    *   *Airport Transfer:* Kishangarh Airport (nearest) and Jaipur International Airport.
    *   *Hourly Rentals:* Flexi-packages (e.g., 4 hrs/40 km, 8 hrs/80 km).
*   **Booking Fields:** Pickup location, drop location (with autocomplete suggestion), date, time, and package selection.

#### B. Transparent Fare Estimator
*   Real-time pricing display based on vehicle categories:
    *   *Hatchback (e.g., WagonR, Tiago)* - Budget friendly.
    *   *Sedan (e.g., Dzire, Etios)* - Comfort & executive.
    *   *SUV (e.g., Ertiga, Innova Crysta)* - Families & groups.
*   Clear itemized cost sheet: Base fare, per KM charge, toll charges, driver allowance (if applicable).

#### C. USP Showcases & Trust Signals
*   **Verified Fleet Page:** Gallery showing actual photos of cars in the fleet (proving cleanliness).
*   **Meet Our Drivers Section:** Profiles of top-rated, certified drivers with ratings, languages spoken, and experience.
*   **Customer Reviews & Feedback:** Authentic testimonials from pilgrims and tourists visiting Ajmer.

#### D. Booking & Checkout Flow
*   Passenger enters name, phone number, and email.
*   OTP verification via SMS to prevent fake bookings.
*   Option to book now and pay the driver directly, or pay online.
*   Instant booking confirmation screen with a downloadable PDF summary.

#### E. 24x7 Customer Support Integrations
*   Floating floating WhatsApp Chat icon on all pages.
*   One-click call buttons for immediate telephone support.

---

### 3.2. Admin & Driver Panel (React)
*   **Dashboard Overview:** Track active bookings, pending approvals, and offline drivers.
*   **Driver Management:** Add/edit driver profiles, license details, status (active/inactive).
*   **Fleet Management:** Add/edit car models, registration numbers, PUC certificates, and photos.
*   **Booking Dispatch System:** Assign a specific driver and car to a confirmed booking, sending automated SMS updates to both passenger and driver.

---

### 3.3. Backend API Services (Express.js)

*   `POST /api/bookings/estimate`: Calculate estimated fare based on trip type, vehicle class, and distance.
*   `POST /api/bookings/create`: Submit a booking request, save to database, and trigger SMS/Email confirmation.
*   `POST /api/otp/send` & `POST /api/otp/verify`: Generate and validate OTP codes for phone verification.
*   `GET /api/fleet`: Retrieve available car categories and details.
*   `GET /api/drivers`: Fetch active, verified drivers for the frontend showcase.
*   `POST /api/admin/assign-trip`: Assign driver/vehicle and send SMS updates.

---

## 4. Non-Functional Requirements

### 4.1. Mobile-First & Responsiveness
*   Over 80% of booking inquiries for travel in Ajmer occur on mobile devices. The React app must load under 2 seconds on 3G/4G connections and have touch-optimized search inputs.

### 4.2. Local SEO Optimization
*   The site structure must include pre-rendered landing pages for high-traffic search terms:
    *   `https://yaashitravels.com/taxi-jaipur-to-ajmer`
    *   `https://yaashitravels.com/cabs-in-ajmer`
    *   `https://yaashitravels.com/ajmer-to-pushkar-cab`

### 4.3. Security & Compliance
*   SSL encryption (HTTPS) on all endpoints.
*   Encrypted database storage for customer phone numbers and transaction data.
*   Authentication headers (JWT) for all Admin API requests.
