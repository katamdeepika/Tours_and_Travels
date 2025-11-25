// src/ContactPage.jsx
import React, { useState } from 'react';
import './ContactPage.css';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        alert(data.message || 'Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      alert('Error sending message. Please try again.');
    }
  };

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p>If you have any questions or need assistance, feel free to reach out.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Your Name:</label>
        <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />

        <label htmlFor="email">Your Email:</label>
        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />

        <label htmlFor="subject">Subject:</label>
        <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />

        <label htmlFor="message">Message:</label>
        <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>

        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <h3>Our Office</h3>
        <p>
          Tours and Travels Pvt. Ltd.<br />
          123 Dream Street, India<br />
          Email: support@toursandtravels.com<br />
          Phone: +91 6303855022
        </p>
        <p className="back">
          <Link to="/">⬅️ Back to home</Link>
        </p>
      </div>
    </div>
  );
};

export default ContactPage;
