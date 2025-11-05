// src/pages/Users.js
import React from 'react';
import { Link } from 'react-router-dom';

const users = [
  { id: 1, name: 'Anusha Mohanan', email: 'Anusha.Mohanan@gmail.com' },
  { id: 2, name: 'Varshini', email: 'Varshini@gmail.com' },
  { id: 3, name: 'Priya', email: 'Priya@gmail.com' },
];

const Users = () => {
  return (
    <div className="page">
      <h1>Users List</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name} ({user.email})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
