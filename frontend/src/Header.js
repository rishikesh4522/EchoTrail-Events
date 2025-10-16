import React from 'react';
import './Header_Footer.css';

function Header() {
    return (
        <header className="header">
            <nav className="navbar">
                <button className="nav-button">Event Catalogue</button>
                <button className="nav-button">Testimonials</button>
                <h1 className="title">ECHOTRAIL EVENTS</h1>
                <button className="nav-button">Contact Us</button>
                <button className="login-button">Register/Login</button>
            </nav>
        </header>
    );
}

export default Header;
