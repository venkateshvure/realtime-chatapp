import React,{ useState, useEffect} from 'react';

import { FaBell, FaArrowLeft } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './NotificationsPage.css';

const Notifications = () => {
  const[notifications, setNotifications] = useState([])
  const jwtToken = localStorage.getItem('token')
  const navigate = useNavigate();

  useEffect(() => {
    if(!jwtToken){
      navigate('/login')
    }
    // Load notifications from localStorage
    const savedNotifications = JSON.parse(localStorage.getItem("notifications")) || [];
    setNotifications(savedNotifications);
  }, []);


  return (
    <div className="notify-container">
      <header className="notify-navbar">
        <span className="back-btn" onClick={() => navigate('/')}>
          <FaArrowLeft /> Back
        </span>
        <h2 className="notify-title"><FaBell/> Notifications</h2>
      </header>

      {notifications.length ===0? (<p>No notifications yet</p>):
      (
        <ul>
          {notifications.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      )}

      
      </div>
  );
};

export default Notifications;
