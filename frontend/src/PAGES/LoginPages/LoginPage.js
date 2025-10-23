import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/login", { email, password });
      alert(response.data.message);

      // Saving user info in Local Storage
      localStorage.setItem('email', response.data.user.email);
      localStorage.setItem('name', response.data.user.name);
      localStorage.setItem('token', response.data.token);

      // Redirect to home page
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="login-title">Login</h2>

        <input
          className="login-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          className="login-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button className="login-btn" type="submit">Login</button>

        <p className="register-text">
          Don't have an account? <span className="register-link" onClick={() => navigate('/register')}>Register</span>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
