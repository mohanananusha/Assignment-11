// src/pages/UserDetail.js
import React from 'react';
import { useParams, Link } from 'react-router-dom';

const users = [
 { id: 1, name: 'Anusha Mohanan', email: 'Anusha.Mohanan@gmail.com' },
  { id: 2, name: 'Varshini', email: 'Varshini@gmail.com' },
  { id: 3, name: 'Priya', email: 'Priya@gmail.com' },
];

const UserDetail = () => {
  const { id } = useParams();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <p>User not found.</p>;

  return (
    <div className="page">
      <h1>User Detail</h1>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <Link to="/users">Go Back</Link>
    </div>
  );
};

export default UserDetail;
