import React, { useEffect } from 'react';
import { useClerk, SignIn } from '@clerk/clerk-react';
import axios from 'axios';
import { API_URL } from '../config';

const ClerkAuth = () => {
  const { session } = useClerk();

  useEffect(() => {
    const validateClerkToken = async () => {
      if (session?.id) {
        try {
          const response = await axios.post(`${API_URL}/clerk/validate-token?token=${session.id}`);
          
          // Store JWT and user info
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('refreshToken', response.data.refreshToken);
          localStorage.setItem('user', JSON.stringify({
            id: response.data.id,
            username: response.data.username,
            email: response.data.email,
            roles: response.data.roles
          }));
          
          // Redirect to home
          window.location.href = '/';
        } catch (error) {
          console.error('Error validating Clerk token:', error);
        }
      }
    };

    if (session) {
      validateClerkToken();
    }
  }, [session]);

  return (
    <div className="container mt-5">
      <h2>Sign in with Clerk</h2>
      <SignIn />
    </div>
  );
};

export default ClerkAuth;