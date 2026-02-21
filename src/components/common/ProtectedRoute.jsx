// src/components/common/ProtectedRoute.jsx
// Protect routes that require authentication

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const ProtectedRoute = ({ children, requiredUserType = null }) => {
  const { user } = useAuth();

  // Not logged in - redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check if specific user type is required
  if (requiredUserType && user.user_type !== requiredUserType && user.userType !== requiredUserType) {
    return <Navigate to="/" replace />;
  }

  // User is authorized
  return children;
};

export default ProtectedRoute;