import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import Auth from './components/login/Auth'
import Dashboard from './components/dashboard/client'
import AdminDashboard from './components/dashboard/Admin'


function App() {

  const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    return !!token;
  };

  const getUserRoles = () => {
    try {
      const storedUser = localStorage.getItem('user');
      if (!storedUser) return [];

      const parsedUser = JSON.parse(storedUser);

      return Array.isArray(parsedUser.roles) ? parsedUser.roles : [];
    } catch (error) {
      console.error("Error leyendo roles en App.jsx:", error);
      return [];
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Auth />} />

        <Route path="/dashboard" element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" />} />

        <Route path="/admin" element={isAuthenticated() && getUserRoles().includes('admin') ? <AdminDashboard /> : <Navigate to="/dashboard" />} />

        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  )
}

export default App
