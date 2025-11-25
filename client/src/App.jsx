import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainPage from './MainPage';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import RegisterPage from './RegisterPage';
import ExplorePage from './ExplorePage';
import LoginPage from './LoginPage';
// ...other imports

function App() {
  return (
    <BrowserRouter future={{ v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/packages" element={<ExplorePage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;




