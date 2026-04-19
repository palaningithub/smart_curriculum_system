import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

const AppContent: React.FC = () => {
  const { isAdminLoggedIn } = useAuth();

  if (!isAdminLoggedIn) {
    return <AdminLogin />;
  }

  return <AdminDashboard />;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </AuthProvider>
  );
}

export default App;