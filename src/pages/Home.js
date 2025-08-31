import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Home = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="container mt-5">
      <h1>Auth Testing Home</h1>
      {user ? (
        <div>
          <h2>Welcome, {user.username}!</h2>
          <p>Email: {user.email}</p>
          <p>Roles: {user.roles.join(', ')}</p>
          <button className="btn btn-danger" onClick={logout}>Logout</button>
          <Link to="/protected" className="btn btn-primary ml-2">Go to Protected Page</Link>
        </div>
      ) : (
        <div>
          <p>You are not logged in.</p>
          <Link to="/login" className="btn btn-primary">Login</Link>
          <Link to="/register" className="btn btn-success ml-2">Register</Link>
          <Link to="/clerk" className="btn btn-info ml-2">Login with Clerk</Link>
        </div>
      )}
    </div>
  );
};

export default Home;