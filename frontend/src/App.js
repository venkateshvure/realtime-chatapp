import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';

import LoginPage from './PAGES/LoginPages/LoginPage'
import Home from './PAGES/HomePages/HomePage'
import RegisterPage from './PAGES/RegisterPages/RegisterPage';
import NotificationsPage from './PAGES/NotificationsPages/NotificationsPage';
import FriendsPage from './PAGES/FriendsPages/FriendsPage';
import MessagesPage from './PAGES/MessagesPages/MessagesPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
  <Route path='/register' element={<RegisterPage />} />
  <Route path='/login' element={<LoginPage />} />
  <Route path='/notifications' element={<NotificationsPage />} />
  <Route path= '/friends' element = {<FriendsPage />} />
  <Route path="/messages" element={<MessagesPage />} />
  </Routes>
  </Router>
  )
}

export default App;
