import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const checkAuth = () => {
    const loginTime = localStorage.getItem('loginTime');
    const isAuthenticated = localStorage.getItem('isAuthenticated');

    if (!loginTime || !isAuthenticated) {
      return false;
    }

    const currentTime = new Date().getTime();
    const loginTimeStamp = parseInt(loginTime, 10);
    const sessionDuration = 30 * 60 * 1000; 

    if (currentTime - loginTimeStamp > sessionDuration) {

      localStorage.removeItem('loginTime');
      localStorage.removeItem('isAuthenticated');
      return false;
    }


    localStorage.setItem('loginTime', currentTime.toString());
    return true;
  };

  return checkAuth() ? <>{children}</> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
