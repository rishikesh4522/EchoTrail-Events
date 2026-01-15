import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import EventCard from '../../components/EventCard/EventCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import api from '../../services/api';
import './Home.css';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedEvents();
  }, []);

  const fetchFeaturedEvents = async () => {
    try {
      const response = await api.get('/events/featured');
      if (response.data.success) {
        setFeaturedEvents(response.data.data.events);
      }
    } catch (error) {
      console.error('Error fetching featured events:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Concerts', type: 'concert' },
    { name: 'Theater', type: 'theater' },
    { name: 'Sports', type: 'sports' },
    { name: 'Festivals', type: 'festival' },
    { name: 'Conferences', type: 'conference' },
    { name: 'Exhibitions', type: 'exhibition' },
  ];

  return (
    <div className="home-page">
      <Navbar />
      
      <section className="hero">
        <div className="hero-background">
          <div className="hero-gradient"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            Discover <span className="gradient-text">Extraordinary</span> Events
          </h1>
          <p className="hero-subtitle">
            From electrifying concerts to inspiring conferences, find and book 
            your next unforgettable experience.
          </p>
          <div className="hero-actions">
            <Link to="/events" className="btn-primary">
              Explore Events
              <span className="btn-arrow">→</span>
            </Link>
            <Link to="/signup" className="btn-secondary">
              Join Free
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">10K+</span>
              <span className="stat-label">Events</span>
            </div>
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Users</span>
            </div>
            <div className="stat">
              <span className="stat-number">100+</span>
              <span className="stat-label">Cities</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400" alt="Event" />
          </div>
          <div className="floating-card card-2">
            <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400" alt="Festival" />
          </div>
          <div className="floating-card card-3">
            <img src="https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=400" alt="Concert" />
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link 
                key={category.type} 
                to={`/events?type=${category.type}`}
                className="category-card"
              >
                <span className="category-name">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Events</h2>
            <Link to="/events" className="view-all-link">
              View All <span>→</span>
            </Link>
          </div>
          
          {loading ? (
            <LoadingSpinner text="Loading events..." />
          ) : (
            <div className="events-grid">
              {featuredEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose EchoTrail?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">01</div>
              <h3>Easy Booking</h3>
              <p>Book tickets in seconds with our streamlined checkout process.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">02</div>
              <h3>Secure Payments</h3>
              <p>Your transactions are protected with industry-standard security.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">03</div>
              <h3>Mobile Tickets</h3>
              <p>Access your tickets anytime, anywhere from your phone.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">04</div>
              <h3>24/7 Support</h3>
              <p>Our team is here to help you with any questions or issues.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready for Your Next Adventure?</h2>
            <p>Join thousands of event-goers and never miss an experience.</p>
            <Link to="/signup" className="btn-primary btn-large">
              Get Started Free
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
