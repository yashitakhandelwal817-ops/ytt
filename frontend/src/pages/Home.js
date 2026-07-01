import React from 'react';

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-banner">
          <img
            src="/banner.jpeg"
            alt="Taxi ride in city"
          />
          <div className="hero-banner-copy">
            <p>24/7 airport transfers & local sightseeing</p>
            <h2>Ride in premium comfort</h2>
          </div>
        </div>

        <div className="hero-content">
          <div className="hero-copy">
            <span className="eyebrow">Premium travel for Ajmer & Pushkar</span>
            <h1>Comfort rides with scenic routes and trusted drivers.</h1>
            <p>
              Yaashi Tour and Travels brings the best taxi experience to Ajmer,
              Pushkar, and surrounding Rajasthan destinations — with polished
              cars, friendly service, and easy online booking.
            </p>
            <div className="hero-actions">
              <a className="btn-primary" href="/booking">Book a Ride</a>
              <a className="btn-secondary" href="#destinations">Explore Sights</a>
            </div>
          </div>

          <div className="hero-tags">
            <div>
              <strong>Verified drivers</strong>
              <span>Background checked & expert guides</span>
            </div>
            <div>
              <strong>Fixed pricing</strong>
              <span>No hidden fees, no surprises</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services">
        <div className="service-card">
          <h3>Local Sightseeing</h3>
          <p>Explore Ajmer Dargah, Pushkar Lake, and sacred landmarks.</p>
        </div>
        <div className="service-card">
          <h3>Outstation</h3>
          <p>Comfortable routes to Jaipur, Udaipur, and Rajasthan hill towns.</p>
        </div>
        <div className="service-card">
          <h3>Airport Transfer</h3>
          <p>Prompt pickups and drop-offs at Kishangarh and Jaipur airports.</p>
        </div>
        <div className="service-card">
          <h3>Hourly Rental</h3>
          <p>Flexible taxi hire for shopping, weddings, and city tours.</p>
        </div>
      </section>

      <section className="destinations" id="destinations">
        <h2>Ajmer & Pushkar Highlights</h2>
        <div className="destination-grid">
          <div className="destination-card">
            <img
              src={`/ajmer-dargah.jpg`}
              alt="Ajmer Dargah"
            />
            <div className="destination-copy">
              <h3>Ajmer Dargah</h3>
              <p>The iconic pilgrimage site draws visitors from across India.</p>
            </div>
          </div>
          <div className="destination-card">
            <img
              src="/pushkar-lake.jpg"
              alt="Pushkar Lake"
            />
            <div className="destination-copy">
              <h3>Pushkar Lake</h3>
              <p>Spiritual serenity, ghats, and legendary sunset views.</p>
            </div>
          </div>
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=900&q=80"
              alt="Vintage field and temple"
            />
            <div className="destination-copy">
              <h3>Historic Routes</h3>
              <p>Beautiful journeys through Rajasthan's heritage landscapes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Why Choose Yaashi?</h2>
        <ul>
          <li>✓ Background-verified & certified drivers</li>
          <li>✓ Clean, well-maintained vehicles</li>
          <li>✓ Transparent pricing with no hidden charges</li>
          <li>✓ 24/7 WhatsApp & phone support</li>
          <li>✓ Real-time booking and tracking</li>
          <li>✓ Secure online payment</li>
        </ul>
      </section>
    </div>
  );
}

export default Home;
