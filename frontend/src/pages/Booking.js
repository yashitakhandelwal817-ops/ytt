import React, { useState } from 'react';
import apiClient from '../utils/api';

function Booking() {
  const [formData, setFormData] = useState({
    tripType: 'local_sightseeing',
    pickupLocation: '',
    dropLocation: '',
    pickupDatetime: '',
    vehicleCategory: 'sedan',
    passengerName: '',
    passengerPhone: '',
    passengerEmail: '',
    estimatedDistance: 0
  });

  const [estimatedFare, setEstimatedFare] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEstimate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.post('/api/bookings/estimate', {
        distance: parseFloat(formData.estimatedDistance),
        vehicleType: formData.vehicleCategory
      });
      if (response.data.success) {
        setEstimatedFare(response.data.data.estimatedFare);
      }
    } catch (err) {
      setError('Failed to calculate fare. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.post('/api/bookings/create', {
        ...formData,
        estimatedDistance: parseFloat(formData.estimatedDistance),
        estimatedFare: estimatedFare
      });
      if (response.data.success) {
        setSuccess(`Booking created! Reference: ${response.data.data.bookingReference}`);
        setFormData({
          tripType: 'local_sightseeing',
          pickupLocation: '',
          dropLocation: '',
          pickupDatetime: '',
          vehicleCategory: 'sedan',
          passengerName: '',
          passengerPhone: '',
          passengerEmail: '',
          estimatedDistance: 0
        });
        setEstimatedFare(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-hero">
        <div>
          <span className="eyebrow">Taxi service that feels premium</span>
          <h1>Book your comfortable ride in Ajmer & Pushkar</h1>
          <p>
            Choose a clean car with an experienced driver and enjoy safe,
            transparent travel across pilgrimage sites and popular scenic routes.
          </p>
        </div>
        <div className="booking-hero-image">
          <img
            src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=1000&q=80"
            alt="Taxi ready for booking"
          />
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label>Trip Type *</label>
          <select name="tripType" value={formData.tripType} onChange={handleChange} required>
            <option value="local_sightseeing">Local Sightseeing</option>
            <option value="outstation">Outstation</option>
            <option value="airport_transfer">Airport Transfer</option>
            <option value="hourly_rental">Hourly Rental</option>
          </select>
        </div>

        <div className="form-group">
          <label>Pickup Location *</label>
          <input
            type="text"
            name="pickupLocation"
            value={formData.pickupLocation}
            onChange={handleChange}
            placeholder="Enter pickup location"
            required
          />
        </div>

        <div className="form-group">
          <label>Drop Location *</label>
          <input
            type="text"
            name="dropLocation"
            value={formData.dropLocation}
            onChange={handleChange}
            placeholder="Enter drop location"
            required
          />
        </div>

        <div className="form-group">
          <label>Date & Time *</label>
          <input
            type="datetime-local"
            name="pickupDatetime"
            value={formData.pickupDatetime}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Vehicle Type *</label>
          <select name="vehicleCategory" value={formData.vehicleCategory} onChange={handleChange} required>
            <option value="hatchback">Hatchback (Budget)</option>
            <option value="sedan">Sedan (Comfort)</option>
            <option value="suv">SUV (Premium)</option>
          </select>
        </div>

        <div className="form-group">
          <label>Estimated Distance (km) *</label>
          <input
            type="number"
            name="estimatedDistance"
            value={formData.estimatedDistance}
            onChange={handleChange}
            placeholder="0"
            step="0.1"
            required
          />
          <button type="button" onClick={handleEstimate} disabled={loading} className="btn-secondary">
            Get Fare Estimate
          </button>
        </div>

        {estimatedFare && (
          <div className="fare-info">
            <h3>Estimated Fare: ₹{estimatedFare.toFixed(2)}</h3>
          </div>
        )}

        <div className="form-group">
          <label>Your Name *</label>
          <input
            type="text"
            name="passengerName"
            value={formData.passengerName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="tel"
            name="passengerPhone"
            value={formData.passengerPhone}
            onChange={handleChange}
            placeholder="10-digit phone number"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="passengerEmail"
            value={formData.passengerEmail}
            onChange={handleChange}
            placeholder="Enter your email"
          />
        </div>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Processing...' : 'Book Now'}
        </button>
      </form>
    </div>
  );
}

export default Booking;
