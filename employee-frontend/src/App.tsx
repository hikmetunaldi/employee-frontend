
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import LoginForm from './components/LoginForm';
import './App.css';
import EmployeeUpdate from './pages/EmployeeUpdate';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppLayout: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <Router>
      {isAuthenticated && (
        <nav className="bg-white shadow-md border-b sticky top-0 z-10">
          <div className="w-full px-4 sm:px-6">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-bold text-gray-800">Personel Yönetim Sistemi</h1>
              <div className="flex space-x-4">
                <a href="/employees" className="text-gray-600 hover:text-blue-600 font-medium">Liste</a>
                <a href="/add-employee" className="text-gray-600 hover:text-blue-600 font-medium">Ekle</a>
                <button onClick={logout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition-colors">Çıkış Yap</button>
              </div>
            </div>
          </div>
        </nav>
      )}
      <main className="w-full">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/employees" element={<ProtectedRoute><EmployeeList /></ProtectedRoute>} />
          <Route path="/add-employee" element={<ProtectedRoute><EmployeeForm /></ProtectedRoute>} />
          <Route path="/employee/update/:id" element={<ProtectedRoute><EmployeeUpdate /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/employees" replace />} />
        </Routes>
      </main>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppLayout />
    </AuthProvider>
  );
};

export default App;