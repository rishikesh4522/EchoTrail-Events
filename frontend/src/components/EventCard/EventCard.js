import React from 'react';
import { Link } from 'react-router-dom';
import './EventCard.css';

const EventCard = ({ event }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const getTypeColor = (type) => {
    const colors = {
      concert: '#ff6b6b',
      exhibition: '#4ecdc4',
      conference: '#667eea',
      workshop: '#f093fb',
      sports: '#38ef7d',
      theater: '#ffecd2',
      festival: '#ff9a9e',
      other: '#a8edea'
    };
    return colors[type] || colors.other;
  };

  const isSoldOut = event.ticketsLeft === 0;
  const isAlmostSoldOut = event.ticketsLeft > 0 && event.ticketsLeft <= 50;

  return (
    <Link to={`/events/${event._id}`} className="event-card">
      <div className="event-card-image">
        <img src={event.imageUrl} alt={event.name} />
        <div className="event-card-overlay">
          <span 
            className="event-type-badge" 
            style={{ backgroundColor: getTypeColor(event.type) }}
          >
            {event.type}
          </span>
          {event.featured && (
            <span className="featured-badge">⭐ Featured</span>
          )}
        </div>
        {isSoldOut && (
          <div className="sold-out-overlay">
            <span>Sold Out</span>
          </div>
        )}
      </div>
      
      <div className="event-card-content">
        <div className="event-date">
          <span className="date-icon">📅</span>
          {formatDate(event.startDate)}
        </div>
        
        <h3 className="event-title">{event.name}</h3>
        
        <div className="event-location">
          <span className="location-icon">📍</span>
          {event.location}
        </div>
        
        <div className="event-card-footer">
          <div className="event-price">
            <span className="price-label">From</span>
            <span className="price-value">{formatPrice(event.pricePerTicket)}</span>
          </div>
          
          <div className="event-tickets">
            {isAlmostSoldOut ? (
              <span className="tickets-warning">Only {event.ticketsLeft} left!</span>
            ) : !isSoldOut && (
              <span className="tickets-available">{event.ticketsLeft} available</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
