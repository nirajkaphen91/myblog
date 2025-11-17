import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import BlogList from './pages/BlogList';
import MyBlogs from './pages/MyBlogs';
import BlogForm from './pages/BlogForm';
import BlogDetail from './pages/BlogDetail';
import Categories from './pages/Categories';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/blogs" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/blogs" element={<BlogList />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/my-blogs" element={<ProtectedRoute><MyBlogs /></ProtectedRoute>} />
            <Route path="/create-blog" element={<ProtectedRoute><BlogForm /></ProtectedRoute>} />
            <Route path="/edit-blog/:id" element={<ProtectedRoute><BlogForm /></ProtectedRoute>} />
            <Route path="/categories" element={<ProtectedRoute><Categories /></ProtectedRoute>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;