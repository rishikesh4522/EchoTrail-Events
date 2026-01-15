import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import api from '../../services/api';
import './MyBookings.css';

const MyBookings = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings');
      if (response.data.success) {
        setTickets(response.data.data.tickets);
      }
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (ticketId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      const response = await api.put(`/bookings/${ticketId}/cancel`);
      if (response.data.success) {
        setTickets(tickets.map(t => 
          t._id === ticketId ? { ...t, status: 'cancelled' } : t
        ));
      }
    } catch (error) {
      alert('Failed to cancel booking');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#38ef7d';
      case 'cancelled': return '#ff6b6b';
      case 'pending': return '#ffd93d';
      default: return '#667eea';
    }
  };

  const upcomingTickets = tickets.filter(t => 
    t.status === 'confirmed' && new Date(t.eventId?.startDate) > new Date()
  );
  const pastTickets = tickets.filter(t => 
    t.status === 'confirmed' && new Date(t.eventId?.startDate) <= new Date()
  );
  const cancelledTickets = tickets.filter(t => t.status === 'cancelled');

  return (
    <div className="bookings-page">
      <Navbar />
      
      <div className="bookings-container">
        <div className="bookings-header">
          <h1>My Bookings</h1>
          <p>Manage your event tickets and bookings</p>
        </div>

        {location.state?.message && (
          <div className="success-message">
            <span>✅</span>
            {location.state.message}
          </div>
        )}

        {loading ? (
          <LoadingSpinner text="Loading your bookings..." />
        ) : tickets.length === 0 ? (
          <div className="no-bookings">
            <span className="no-bookings-icon">🎫</span>
            <h2>No Bookings Yet</h2>
            <p>You haven't booked any events yet. Start exploring!</p>
            <Link to="/events" className="btn-explore">
              Explore Events
            </Link>
          </div>
        ) : (
          <div className="bookings-content">
            {upcomingTickets.length > 0 && (
              <section className="bookings-section">
                <h2>Upcoming Events ({upcomingTickets.length})</h2>
                <div className="tickets-list">
                  {upcomingTickets.map((ticket) => (
                    <div key={ticket._id} className="ticket-card">
                      <div className="ticket-image">
                        <img 
                          src={ticket.eventId?.imageUrl || 'https://via.placeholder.com/300x200'} 
                          alt={ticket.eventId?.name} 
                        />
                        <span 
                          className="ticket-status"
                          style={{ backgroundColor: getStatusColor(ticket.status) }}
                        >
                          {ticket.status}
                        </span>
                      </div>
                      
                      <div className="ticket-details">
                        <div className="ticket-info">
                          <h3>{ticket.eventId?.name || 'Event'}</h3>
                          <div className="ticket-meta">
                            <span>📅 {formatDate(ticket.eventId?.startDate)}</span>
                            <span>📍 {ticket.eventId?.location}</span>
                          </div>
                          <div className="ticket-code">
                            <span className="code-label">Ticket Code:</span>
                            <span className="code-value">{ticket.ticketCode}</span>
                          </div>
                        </div>
                        
                        <div className="ticket-summary">
                          <div className="summary-item">
                            <span className="label">Quantity</span>
                            <span className="value">{ticket.quantity}</span>
                          </div>
                          <div className="summary-item">
                            <span className="label">Total Paid</span>
                            <span className="value price">{formatPrice(ticket.totalPrice)}</span>
                          </div>
                        </div>
                      </div>

                      <div className="ticket-actions">
                        <Link to={`/events/${ticket.eventId?._id}`} className="btn-view">
                          View Event
                        </Link>
                        <button 
                          className="btn-cancel"
                          onClick={() => handleCancel(ticket._id)}
                        >
                          Cancel Booking
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {pastTickets.length > 0 && (
              <section className="bookings-section">
                <h2>Past Events ({pastTickets.length})</h2>
                <div className="tickets-list past">
                  {pastTickets.map((ticket) => (
                    <div key={ticket._id} className="ticket-card past">
                      <div className="ticket-image">
                        <img 
                          src={ticket.eventId?.imageUrl || 'https://via.placeholder.com/300x200'} 
                          alt={ticket.eventId?.name} 
                        />
                      </div>
                      <div className="ticket-details">
                        <h3>{ticket.eventId?.name || 'Event'}</h3>
                        <span className="past-date">{formatDate(ticket.eventId?.startDate)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {cancelledTickets.length > 0 && (
              <section className="bookings-section cancelled-section">
                <h2>Cancelled ({cancelledTickets.length})</h2>
                <div className="tickets-list">
                  {cancelledTickets.map((ticket) => (
                    <div key={ticket._id} className="ticket-card cancelled">
                      <div className="ticket-image">
                        <img 
                          src={ticket.eventId?.imageUrl || 'https://via.placeholder.com/300x200'} 
                          alt={ticket.eventId?.name} 
                        />
                        <span className="ticket-status" style={{ backgroundColor: '#ff6b6b' }}>
                          cancelled
                        </span>
                      </div>
                      <div className="ticket-details">
                        <h3>{ticket.eventId?.name || 'Event'}</h3>
                        <span className="cancelled-date">{formatDate(ticket.eventId?.startDate)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default MyBookings;
