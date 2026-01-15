import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import './EventDetail.css';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [booking, setBooking] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await api.get(`/events/${id}`);
      if (response.data.success) {
        setEvent(response.data.data.event);
      }
    } catch (error) {
      console.error('Error fetching event:', error);
      setError('Event not found');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setBooking(true);
    setError('');

    try {
      const response = await api.post('/bookings', {
        eventId: id,
        quantity: parseInt(quantity)
      });

      if (response.data.success) {
        navigate('/my-bookings', { 
          state: { message: 'Booking confirmed! Check your email for details.' }
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <div className="event-detail-page">
        <Navbar />
        <div className="loading-container">
          <LoadingSpinner text="Loading event details..." />
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="event-detail-page">
        <Navbar />
        <div className="error-container">
          <h2>Event Not Found</h2>
          <p>The event you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => navigate('/events')} className="btn-back">
            Browse Events
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  const totalPrice = event.pricePerTicket * quantity;
  const isSoldOut = event.ticketsLeft === 0;

  return (
    <div className="event-detail-page">
      <Navbar />
      
      <div className="event-hero" style={{ backgroundImage: `url(${event.imageUrl})` }}>
        <div className="event-hero-overlay"></div>
        <div className="event-hero-content">
          <span className="event-type-badge">{event.type}</span>
          <h1>{event.name}</h1>
          <div className="event-meta">
            <div className="meta-item">
              <span className="meta-icon">📅</span>
              <span>{formatDate(event.startDate)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">⏰</span>
              <span>{formatTime(event.startDate)}</span>
            </div>
            <div className="meta-item">
              <span className="meta-icon">📍</span>
              <span>{event.venue || event.location}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="event-content">
        <div className="event-main">
          <section className="event-section">
            <h2>About This Event</h2>
            <p className="event-description">{event.description}</p>
          </section>

          <section className="event-section">
            <h2>Event Details</h2>
            <div className="details-grid">
              <div className="detail-card">
                <span className="detail-icon">📅</span>
                <div>
                  <h4>Date & Time</h4>
                  <p>{formatDate(event.startDate)}</p>
                  <p>{formatTime(event.startDate)}</p>
                </div>
              </div>
              <div className="detail-card">
                <span className="detail-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>{event.venue || 'TBA'}</p>
                  <p>{event.location}</p>
                </div>
              </div>
              <div className="detail-card">
                <span className="detail-icon">🎫</span>
                <div>
                  <h4>Tickets</h4>
                  <p>{event.ticketsLeft} available</p>
                  <p>of {event.totalTickets} total</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="event-sidebar">
          <div className="booking-card">
            <div className="price-display">
              <span className="price-label">Price per ticket</span>
              <span className="price-amount">{formatPrice(event.pricePerTicket)}</span>
            </div>

            {error && (
              <div className="booking-error">
                {error}
              </div>
            )}

            {isSoldOut ? (
              <div className="sold-out-notice">
                <span>😔</span>
                <h3>Sold Out</h3>
                <p>This event is no longer available</p>
              </div>
            ) : (
              <>
                <div className="quantity-selector">
                  <label>Number of tickets</label>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => Math.min(10, Math.min(event.ticketsLeft, q + 1)))}
                      disabled={quantity >= 10 || quantity >= event.ticketsLeft}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="booking-summary">
                  <div className="summary-row">
                    <span>{quantity} × {formatPrice(event.pricePerTicket)}</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="summary-row total">
                    <span>Total</span>
                    <span>{formatPrice(totalPrice)}</span>
                  </div>
                </div>

                <button 
                  className="btn-book"
                  onClick={handleBooking}
                  disabled={booking}
                >
                  {booking ? (
                    <span className="btn-loading">
                      <span className="spinner"></span>
                      Processing...
                    </span>
                  ) : (
                    `Book ${quantity} Ticket${quantity > 1 ? 's' : ''}`
                  )}
                </button>

                {!isAuthenticated && (
                  <p className="login-notice">
                    You'll need to log in to complete your booking
                  </p>
                )}
              </>
            )}
          </div>
        </aside>
      </div>

      <Footer />
    </div>
  );
};

export default EventDetail;
