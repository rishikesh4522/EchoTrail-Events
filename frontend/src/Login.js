import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Header from './Header';
import Footer from './Footer';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/Login", { email, password })
      .then(result => {
        if(result.data === "Success"){
          alert("Login successful");
          localStorage.setItem('email', email); // Store email in localStorage after successful login
          navigate("/HomePage"); // Redirect to home page after login
        } else {
          if (result.data === "No record exists"){
            alert(result.data);
            navigate('/SignUp');
          } else {
            alert(result.data + " Enter correct password");
          }
        }
      })
      .catch(err => console.log(err));
  };

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <Header />
      <div className="login-container">
        <h2>LOGIN</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <input type="email" placeholder="Enter your email" required onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="input-container">
            <input type="password" placeholder="Enter the password" required onChange={(e) => setPassword(e.target.value)} />
          </div>
          <button type="submit">Login</button>
          <p>No account? <a href="/signup">Sign Up</a></p>
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
