import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import './Profile.css';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      fetchUserDetails(storedEmail);
    } else {
      setError('No user is logged in.');
      navigate('/'); // Redirect to login if no email is found
    }
  }, []);

  const fetchUserDetails = (email) => {
    axios
      .get(`http://localhost:5000/profile?email=${email}`)
      .then((response) => {
        setUserData(response.data);
        setError('');
      })
      .catch((err) => {
        setError('Error fetching profile data');
        console.error(err);
      });
  };

  const handleLogout = () => {
    localStorage.removeItem('email'); // Clear the email from localStorage
    alert("logged out successfully");
    navigate('/Login'); // Redirect to login page after logout
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <Header />
      <div className="profile-container">
        <h2>User Profile</h2>
        {error && <p className="error">{error}</p>}
        {userData && (
          <div className="profile-details">
            <p><strong>Name:</strong> {userData.name}</p>
            <p><strong>Email:</strong> {userData.email}</p>
            <p><strong>Date of Birth:</strong> {userData.dob}</p>
          </div>
        )}
        <button onClick={handleLogout} style={{ marginTop: '20px', padding: '10px', backgroundColor: 'green', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default Profile;