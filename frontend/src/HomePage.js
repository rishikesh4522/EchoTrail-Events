import React from 'react';
import Header from './Header';
import Footer from './Footer';
import './HomePage.css';

function HomePage() {
    return (
        <div>
            <Header />  
            <section className="home-page">
                <h2 className="section-title">What We Do</h2>
                <div className="images-container">
                    <div className="image-card">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY9Gc1GJ_JJU9Ya60FH6Mnv5jdOZ0Vf0TKqA&s" alt="Concerts" className="event-image" />
                        <p className="image-description">Concerts</p>
                    </div>
                    <div className="image-card">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbqXnv_TpGFNReYhqtM9L34NYJpaoTrkNMBA&s" alt="Event Booking" className="event-image" />
                        <p className="image-description">Exhibitions</p>
                    </div>
                </div>
                <p className="tagline">Event Management, made smooth and simple!</p>
            </section>
            <Footer />  
        </div>
    );
}

export default HomePage;