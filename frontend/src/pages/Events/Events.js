import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import EventCard from '../../components/EventCard/EventCard';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import api from '../../services/api';
import './Events.css';

const Events = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [filters, setFilters] = useState({
    type: searchParams.get('type') || 'all',
    search: searchParams.get('search') || '',
    sortBy: 'startDate',
    order: 'asc'
  });

  const eventTypes = [
    { value: 'all', label: 'All Events' },
    { value: 'concert', label: 'Concerts' },
    { value: 'conference', label: 'Conferences' },
    { value: 'exhibition', label: 'Exhibitions' },
    { value: 'festival', label: 'Festivals' },
    { value: 'sports', label: 'Sports' },
    { value: 'theater', label: 'Theater' },
    { value: 'workshop', label: 'Workshops' }
  ];

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        limit: 12,
        sortBy: filters.sortBy,
        order: filters.order
      });

      if (filters.type && filters.type !== 'all') {
        params.append('type', filters.type);
      }
      if (filters.search) {
        params.append('search', filters.search);
      }

      const response = await api.get(`/events?${params}`);
      if (response.data.success) {
        setEvents(response.data.data.events);
        setPagination(response.data.data.pagination);
      }
    } catch (error) {
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    if (key === 'type') {
      if (value === 'all') {
        searchParams.delete('type');
      } else {
        searchParams.set('type', value);
      }
      setSearchParams(searchParams);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents();
  };

  return (
    <div className="events-page">
      <Navbar />
      
      <div className="events-hero">
        <div className="events-hero-content">
          <h1>Discover Events</h1>
          <p>Find your next unforgettable experience</p>
          
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search events, artists, venues..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </div>
            <button type="submit" className="search-btn">Search</button>
          </form>
        </div>
      </div>

      <div className="events-container">
        <div className="events-sidebar">
          <div className="filter-section">
            <h3>Event Type</h3>
            <div className="filter-options">
              {eventTypes.map((type) => (
                <button
                  key={type.value}
                  className={`filter-btn ${filters.type === type.value ? 'active' : ''}`}
                  onClick={() => handleFilterChange('type', type.value)}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Sort By</h3>
            <select
              value={`${filters.sortBy}-${filters.order}`}
              onChange={(e) => {
                const [sortBy, order] = e.target.value.split('-');
                setFilters(prev => ({ ...prev, sortBy, order }));
              }}
              className="sort-select"
            >
              <option value="startDate-asc">Date (Soonest)</option>
              <option value="startDate-desc">Date (Latest)</option>
              <option value="pricePerTicket-asc">Price (Low to High)</option>
              <option value="pricePerTicket-desc">Price (High to Low)</option>
              <option value="name-asc">Name (A-Z)</option>
            </select>
          </div>
        </div>

        <div className="events-main">
          <div className="events-header">
            <h2>
              {filters.type !== 'all' 
                ? eventTypes.find(t => t.value === filters.type)?.label 
                : 'All Events'}
            </h2>
            <span className="events-count">
              {pagination.total || 0} events found
            </span>
          </div>

          {loading ? (
            <LoadingSpinner text="Loading events..." />
          ) : events.length > 0 ? (
            <>
              <div className="events-grid">
                {events.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </div>

              {pagination.pages > 1 && (
                <div className="pagination">
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      className={`page-btn ${pagination.page === page ? 'active' : ''}`}
                      onClick={() => fetchEvents(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="no-events">
              <span className="no-events-icon">🎭</span>
              <h3>No events found</h3>
              <p>Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Events;
