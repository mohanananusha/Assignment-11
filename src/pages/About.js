// src/pages/About.js
import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>This React application showcases routing using React Router DOM.</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
};

export default About;
