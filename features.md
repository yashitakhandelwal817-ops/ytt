# Feature Analysis: Khwaja Travels (khwajatravels.com)
*Prepared for the development of Yaashi Tour and Travels*

This document reviews the features, architecture, and technology integrations of **Khwaja Travels** (`khwajatravels.com`) to serve as a benchmark and blueprint for building the new website for **Yaashi Tour and Travels**.

---

## 1. Overview & Business Model
Khwaja Travels operates as an **Online Travel Agency (OTA)**. It is built as a white-label portal powered by **Bonton Holidays** (leveraging `api.bontonholidays.com`). 

This model allows a local agency to offer a robust, real-time booking engine for flights, hotels, and holiday packages with minimal in-house development.

---

## 2. Core Features & Service Portals

### ✈️ Flight Booking (`/flights`)
*   **Trip Types:** Support for One-way, Round-trip, and Multi-city flight search.
*   **Search Widget Inputs:**
    *   Origin and Destination selectors (with auto-suggest airport codes and city names).
    *   Departure and Return date picker calendars.
    *   Traveler class selection (Economy, Premium Economy, Business, First Class).
    *   Passenger count selector (split by Adults, Children, and Infants).
*   **Search Results Grid:**
    *   Multi-airline search aggregating domestic and international carriers.
    *   Advanced filters: price range sliders, stop counts (Non-stop, 1 stop, 2+ stops), departure/arrival times, airlines, and duration.
    *   Detailed flight details modal (baggage allowance, layover times, fare rules).
*   **Booking Flow:** Ticket pricing checkout summary with fare breakdowns, tax additions, and traveler profile input form.

### 🏨 Hotel Reservations (`/hotels`)
*   **Search Inputs:** Destination city, landmark, or hotel name, check-in and check-out dates, room configurations, and guest count.
*   **Results & Filtering:**
    *   View options: List view and map view.
    *   Filters: Star ratings (1-5 stars), price range, cancellation policy (free cancellation), amenities (Wi-Fi, pool, breakfast), and property type (hotel, resort, homestay).
*   **Property Detail Page:** Photo gallery, room options (Deluxe, Suite, etc.), inclusions, reviews, and a Google Map embed.

### 🚌 Bus Tickets (`/bus`)
*   **Route Search:** Select origin and destination cities, journey date, and select from available operators.
*   **Seat Selection Layout:** Interactive virtual bus layout map showing available, reserved, and ladies-only seats.
*   **Detailed Information:** Displays operator ratings, bus types (AC Sleeper, Non-AC Seater), boarding/dropping points, and timings.

### 🏖️ Holiday Packages (`/holidays`)
*   **Customized Itineraries:** Browse ready-made domestic and international packages categorised by destination.
*   **Package Details:** Overview of day-by-day itineraries, inclusions (flights, hotels, sightseeing, transfers) vs. exclusions, and pricing.
*   **Lead Generation Form:** "Inquire Now" button that allows users to submit custom requests directly to a CRM or agent panel.

### 🛂 Visa Services (`/visa`)
*   **Visa Guidance:** Country-wise requirements for tourist and business visas.
*   **Document Checklists:** Interactive list of required documents (passports, photos, financial proof).
*   **Application Inquiry:** Contact form to submit passport details and secure visa assistance with a professional agent.

---

## 3. Technology & Architecture Stack

### Frontend Architecture
*   **Framework:** Built as an Angular Single Page Application (SPA) using module preloading for fast, navigation-free transitions between portals.
*   **Typography:** The design utilizes Google Fonts for premium, readable text styling:
    *   `Poppins`: Primary font for headers, navigation, and accent text.
    *   `Roboto` and `Inter`: Primary fonts for data-dense search tables, flight details, and schedules.
    *   `Dosis` and `Mina`: Supplementary fonts for modern layouts.
*   **SEO Optimization for SPA:** Uses a hidden navigation drawer in the static HTML markup (`<div class="hidden">`) referencing `/flights`, `/hotels`, `/bus`, etc. This ensures search engine crawlers can index dynamic JS routes.

### Backend Integrations & Payment Gateways
*   **Core Booking Engine API:** Powered by **Bonton Holidays API** (`https://api.bontonholidays.com`) which supplies live inventory, price updates, and handles core ticketing operations.
*   **Payment Infrastructure:** Multiple integrated payment gateways to guarantee high transaction success rates and routing failovers:
    *   **Razorpay** (`checkout.js`)
    *   **Cashfree** (`cashfree.js`)
    *   **PayU** (`bolt.min.js`)
    *   **Easebuzz** (`easebuzz-checkout-v2.min.js`)
*   **Authentication:**
    *   **Google One Tap / Google Identity Services** (`accounts.google.com/gsi/client`) for friction-free sign-up.
    *   **Apple Sign-In** (`appleid.auth.js`) for native iOS/macOS integration.

---

## 4. Key Learnings & Recommendations for **Yaashi Tour and Travels**

To build an equally premium site for **Yaashi Tour and Travels**, consider the following roadmap:

### 1. Define the Development Approach
*   **Option A: White-Label Partnership (Recommended for fast launch):** Partner with a B2B travel portal provider (like Bonton Holidays, Travel Boutique Online (TBO), or Riya Travel) and style the frontend under the Yaashi brand.
*   **Option B: Custom Frontend + API Integration (Recommended for unique UX):** Design a custom-built website (using React/Next.js or Angular) and connect to travel APIs (Amadeus, Sabre, or TBO) for flight/hotel searches.

### 2. Design System & Aesthetics (Antigravity Quality Standards)
*   **Premium Palette:** Avoid basic primary colors. Use a modern, rich color theme (e.g., Deep Navy Blue `#0A192F` for trust, accented by Warm Amber/Gold `#F5A623` for leisure and holiday vibes).
*   **Typography:** Adopt `Poppins` for strong headlines and `Inter` for clean body content to emulate the premium readability of Khwaja Travels.
*   **Micro-Animations:** Use subtle hover transformations on search fields and card elements to make the portal feel interactive and premium.

### 3. Key Integrations to Prioritize
*   **Multi-Payment Routing:** Start with a gateway like **Razorpay** or **Cashfree**. As volume grows, add secondary routing for payment redundancy.
*   **Quick Social Login:** Integrate Google and Apple logins to maximize checkout conversion.
*   **Lead-Capture Widgets:** For visas and custom holidays, a simple WhatsApp redirect widget or interactive multi-step inquiry form yields higher conversions than raw checkout flows.
