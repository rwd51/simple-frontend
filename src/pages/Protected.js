import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { API_URL } from '../config';

const Protected = () => {
  const { user } = useContext(AuthContext);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchProtectedContent = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${API_URL}/test/user`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setContent(response.data);
      } catch (err) {
        setError('Failed to fetch protected content');
        console.error(err);
      }
    };

    fetchProtectedContent();
  }, [user, navigate]);

  return (
    <div className="container mt-5">
      <h2>Protected Page</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Protected Content</h5>
          <p className="card-text">{content}</p>
        </div>
      </div>
    </div>
  );
};

export default Protected;