import React, {useEffect, useState} from 'react';
import { FaArrowLeft, FaUserPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'
import './FriendsPage.css';

const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [allFriends, setAllFriends] = useState([]); // Backup list for search
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('email')
  const jwtToken = localStorage.getItem('token')

  useEffect(() => {
    if (!jwtToken) {
      navigate('/login');
    }

    const fetchFriends = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/friends/${userEmail}`);
        setFriends(response.data);
        setAllFriends(response.data); // Store full list
      } catch (error) {
        alert(error.message);
      }
    };

    fetchFriends();
  }, []);

  // 🔍 Search Handler
  const handleFreindsearch = (e) => {
    const searchValue = e.target.value.toLowerCase();

    if (searchValue === "") {
      // If input is empty → show full list
      setFriends(allFriends);
    } else {
      // Filter friends by name
      const filtered = allFriends.filter(friend =>
        friend.name.toLowerCase().includes(searchValue)
      );
      setFriends(filtered);
    }
  };

  const handleMessage = (friend) => {
    navigate('/messages', { 
      state: { 
        friendName: friend.name,
        friendEmail: friend.email
      } 
    });
  };

  return (
    <div className="friends-container">
      <header className="friends-navbar">
        <span className="back-btn" onClick={() => navigate('/')}>
          <FaArrowLeft /> Back
        </span>
        <h2 className="friends-title">Friends</h2>
      </header>

      <div>
        <input 
          type="search"
          placeholder='search your friend'
          onChange={handleFreindsearch}
        />
      </div>

      {friends.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "20px" }}>No friends found</p>
      ) : (
        friends.map(friend => (
          <div className="friends-list" key={friend.id}>
            <div className="friend-card">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Friend" />
              <div>
                <h4>{friend.name}</h4>
                <button className='add-btn'>
                  <FaUserPlus /> Add Friend
                </button>
                <button className='add-btn' onClick={() => handleMessage(friend)}>
                  Send Message
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Friends;
