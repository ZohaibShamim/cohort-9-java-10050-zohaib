import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const PrivateRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait for auth state to be restored from localStorage before deciding
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '120px' }}>
        <span>Loading...</span>
      </div>
    );
  }

  return user
    ? <Outlet />
    : <Navigate to="/" state={{ from: location }} replace />;
};

export default PrivateRoute;
