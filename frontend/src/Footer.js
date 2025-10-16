import React from 'react';
import './Header_Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <p>© COPYRIGHT 2024</p>
            <div className="social-icons">
                <span>OUR SOCIALS :</span>
                <a className="social-icon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg" alt="Facebook" />
                </a>
                <a className="social-icon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png" alt="Instagram" />
                </a>
                <a className="social-icon">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg" alt="Twitter" />
                </a>
            </div>
        </footer>
    );
}

export default Footer;
