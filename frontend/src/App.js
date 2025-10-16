import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Login';
import Signup from './Signup';
import Booking from "./Booking";
import HomePage from "./HomePage";
import Profile from "./Dashboard";

function RedirectIfAuthenticated({ element: Component, ...rest }) {
    const isAuthenticated = localStorage.getItem('email'); // Check if user is logged in
  
    if (isAuthenticated) {
      alert('Please logout first to access this page.');
      return <Navigate to="/Profile" />;
    } else {
      return <Component {...rest} />;
    }
  }
  
const App = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<RedirectIfAuthenticated element={Login} />} /> 
                <Route path="/HomePage" element={<HomePage/>}/>
                <Route path="/Profile" element={<Profile/>} />
                <Route path="/Login" element={<RedirectIfAuthenticated element={Login} />} /> 
                <Route path="/Signup" element={<Signup/>} />
                <Route path="/Booking/:userId/:eventId" element={<Booking/>} />
            </Routes>
        </Router>
    );
};

export default App;
