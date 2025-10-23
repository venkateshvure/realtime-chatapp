import React, { useState, useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBell, FaUserFriends, FaSignOutAlt } from 'react-icons/fa';
import './HomePage.css'; // Import CSS file


const Home = () => {
  const userName = localStorage.getItem('name');
  const navigate = useNavigate()
    const jwtToken = localStorage.getItem('token')
    
  useEffect(() => {
    if (!jwtToken) {
      navigate('/login');
    }
  }, [jwtToken, navigate]);   // ✅ Dependency array placed correctly

  const handleLogout = () => {
    localStorage.removeItem('email');
    localStorage.removeItem('name');
    localStorage.removeItem('token');
    navigate('/login');
  };


  return (
    <div className="home-container">
      <header className="navbar">
        <h1 className="logo">Hi, {userName} 👋</h1>
        <nav>
          <p className="nav-item" onClick={()=>navigate('/notifications')}><FaBell /> Notifications</p>
          <p className="nav-item" onClick = {()=>navigate('/friends')}><FaUserFriends /> Friends</p>
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </nav>
      </header>
      <section className="hero-section">
        <h2>Welcome to Your Dashboard</h2>
        <p>Stay connected with your friends and get the latest updates.</p>
        <img 
          src="https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg" 
          alt="Friends"
          className="hero-image"
        />
      </section>

    </div>
  );
};

export default Home;
