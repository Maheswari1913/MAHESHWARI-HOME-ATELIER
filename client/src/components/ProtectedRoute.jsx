import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, isLoading } = useContext(AuthContext);
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-cream">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-8 h-8 border-2 border-t-luxury-gold border-luxury-beige rounded-full animate-spin"></div>
          <p className="text-xs font-semibold tracking-widest text-luxury-brown uppercase animate-pulse">Loading Atelier...</p>
        </div>
      </div>
    );
  }

  // User is not logged in, redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // User is logged in but page is admin only, and user is not admin
  if (adminOnly && user.role !== 'ADMIN') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
