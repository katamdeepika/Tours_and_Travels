import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './RegisterPage.css';

const RegisterPage = () => {
  const [form, setForm] = useState({
    fullname: '',
    email: '',
    phone: '',
    travelers: '',
    departure: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (response.ok) {
        alert('Registration successful!');
        navigate('/payment'); // 👈 Navigate to payment page after register
      } else {
        alert('Registration failed!');
      }
    } catch (error) {
      console.error(error);
      alert('Error connecting to server!');
    }
  };

  return (
    <div className="register-container">
      <h2>Register for Your Trip</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="fullname">Full Name:</label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          value={form.fullname}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone Number:</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label htmlFor="travelers">Number of Travelers:</label>
        <input
          type="number"
          id="travelers"
          name="travelers"
          value={form.travelers}
          onChange={handleChange}
          required
        />

        <label htmlFor="departure">Departure Date:</label>
        <input
          type="date"
          id="departure"
          name="departure"
          value={form.departure}
          onChange={handleChange}
          required
        />

        {/* 👇 Button text changed to "Register Here" */}
        <button type="submit">Register Here</button>

        <p className="back">
          <Link to="/">⬅️ Back to home</Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterPage;





