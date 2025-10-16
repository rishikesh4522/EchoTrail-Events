import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import './Booking.css';

function Booking() {
  const [ticketQuantity, setTicketQuantity] = useState(1);
  const [event, setEvent] = useState(null);
  const { userId, eventId } = useParams();

  // Fetch event details and user info on page load
  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await fetch(`http://localhost:5000/Booking/${userId}/${eventId}`);
        const data = await response.json();

        if (response.ok) {
          setEvent(data.event);
        } else {
          alert(data.message || 'Error fetching event details');
        }
      } catch (error) {
        alert('Error fetching event details');
      }
    };

    fetchEventDetails();
  }, [userId, eventId]);

  const handleBooking = async () => {
    try
    {
      const response = await fetch(`http://localhost:5000/Booking/${userId}/${eventId}`, 
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticketQuantity }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Booking successful!');
        window.location.href = `/${userId}`; 
      } else {
        alert(`Booking failed: ${data.message}`);
      }
    } catch (error) {
      alert(`Booking failed: ${error.message}`);
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <Header />
      <div className="booking-form">
          <div className="selection-section">
            <select
              className="input-select"
              value={ticketQuantity}
              onChange={(e) => setTicketQuantity(e.target.value)}
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>
          <button className="confirm-button" onClick={handleBooking}>
            Confirm Booking
          </button>
        </div>
      <Footer />
    </div>
  );
}

export default Booking;
