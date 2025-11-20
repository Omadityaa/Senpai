import React, { useState, useEffect } from 'react';
import { MemoryRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import Layout from './components/Layout';
import Onboarding from './views/Onboarding';
import Feed from './views/Feed';
import ChatList from './views/ChatList';
import ChatRoom from './views/ChatRoom';
import Dorm from './views/Dorm';

// Simple Toast notification mock
const ToastContainer = () => <div id="toast-container" className="fixed top-4 right-4 z-50 pointer-events-none"></div>;

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // Mock auth check
  const isAuthenticated = localStorage.getItem('apd_user_id') !== null;
  return isAuthenticated ? <>{children}</> : <Navigate to="/" replace />;
};

const AppContent = () => {
  const { theme } = useTheme();
  
  return (
    <div className={`min-h-screen font-${theme === 'dark' ? 'cyber' : 'pastel'} selection:bg-${theme === 'dark' ? 'cyber-neon' : 'pastel-pink'} selection:text-black`}>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/app/feed" replace />} />
          <Route path="feed" element={<Feed />} />
          <Route path="matches" element={<ChatList />} />
          <Route path="chat/:id" element={<ChatRoom />} />
          <Route path="dorm" element={<Dorm />} />
        </Route>
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
  // Check auth state to determine initial route since MemoryRouter doesn't use URL
  const isAuthenticated = localStorage.getItem('apd_user_id') !== null;
  const initialEntries = isAuthenticated ? ['/app/feed'] : ['/'];

  return (
    <MemoryRouter initialEntries={initialEntries}>
      <ThemeProvider>
        <UserProvider>
          <AppContent />
        </UserProvider>
      </ThemeProvider>
    </MemoryRouter>
  );
};

export default App;