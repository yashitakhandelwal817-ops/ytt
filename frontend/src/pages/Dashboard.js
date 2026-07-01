import React, { useState, useEffect } from 'react';
import apiClient from '../utils/api';

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // TODO: Fetch bookings for logged-in user
    setLoading(false);
  }, []);

  return (
    <div className="dashboard-page">
      <h1>My Bookings</h1>
      
      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <p>Loading bookings...</p>
      ) : bookings.length > 0 ? (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <h3>Booking #{booking.booking_reference}</h3>
              <p><strong>From:</strong> {booking.pickup_location}</p>
              <p><strong>To:</strong> {booking.drop_location}</p>
              <p><strong>Date:</strong> {new Date(booking.pickup_datetime).toLocaleString()}</p>
              <p><strong>Status:</strong> <span className={`status-${booking.status}`}>{booking.status}</span></p>
              <p><strong>Fare:</strong> ₹{booking.estimated_fare}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No bookings yet. <a href="/booking">Book a ride now!</a></p>
      )}
    </div>
  );
}

export default Dashboard;
