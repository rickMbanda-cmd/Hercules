import React, { useEffect } from 'react';
import AppRoutes from './routes/AppRoutes';
import AdminLoginModal from './components/AdminLoginModal';
import useAdminAccess from './hooks/useAdminAccess';
import authService from './services/authService'; // Assuming authService is available
import './App.css';

function App() {
  const { isAdminModalOpen, closeAdminModal } = useAdminAccess();

  useEffect(() => {
    const handleBeforeUnload = () => {
      // Only logout if user is authenticated
      if (authService.isAuthenticated()) {
        authService.logout();
      }
    };

    const handleVisibilityChange = () => {
      // Logout when user switches to another tab or minimizes window
      if (document.hidden && authService.isAuthenticated()) {
        authService.logout();
      }
    };

    // Add event listeners
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup event listeners
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <div className="App">
      <AppRoutes />
      <AdminLoginModal 
        isOpen={isAdminModalOpen} 
        onClose={closeAdminModal} 
      />
    </div>
  );
}

export default App;