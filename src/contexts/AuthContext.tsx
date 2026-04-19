import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Admin, Student } from '../types';

interface AuthContextType {
  isAdminLoggedIn: boolean;
  currentStudent: Student | null;
  adminLogin: (username: string, password: string) => boolean;
  adminLogout: () => void;
  setCurrentStudent: (student: Student | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const defaultAdmin: Admin = {
  username: 'admin',
  password: 'admin123'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  const adminLogin = (username: string, password: string): boolean => {
    if (username === defaultAdmin.username && password === defaultAdmin.password) {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const adminLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentStudent(null);
  };

  return (
    <AuthContext.Provider value={{
      isAdminLoggedIn,
      currentStudent,
      adminLogin,
      adminLogout,
      setCurrentStudent
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};