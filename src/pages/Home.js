// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page">
      <h1>Welcome to the React Routing App!</h1>
      <p>This app demonstrates navigation between multiple pages using React Router.</p>
      <div className="links">
        <Link to="/about">Go to About</Link> | <Link to="/users">View Users</Link>
      </div>
    </div>
  );
};

export default Home;
