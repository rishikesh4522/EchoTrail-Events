import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import './Login.css';

function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState(''); // State to store any error messages
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/SignUp", { name, email, password, dob })
      .then(result => {
        if (result.data === "Email already exists") {
          alert("This email is already registered. Please use a different email or log in.");
        } else {
          setError('');
          navigate("/home");
        }
      })
      .catch(err => {
        console.log(err);
        alert("An error occurred. Please try again later.");
      });
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <Header />

      <div className="login-container">
        <h2>SIGN UP</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error message if exists */}
        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              required
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="input-container">
            <label>Select your date of birth</label>
            <input
              type="date"
              placeholder="Enter your date of birth"
              name="dob"
              required
              onChange={(e) => setDob(e.target.value)}
            />
          </div>
          <div className="input-container">
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="input-container">
            <input
              type="password"
              placeholder="Enter the password"
              name="password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit">SIGN UP</button>
        </form>
      </div>

      <Footer />
    </div>
  );
}

export default SignUp;