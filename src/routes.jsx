import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './containers/Home';
import AdminLogin from './containers/Admin/Login';
import AdminDashboard from './containers/Admin/Dashboard';
import Category from './containers/Category';
import Contact from './containers/Contact';
import CustomerLogin from './containers/Customer/Login';
import CustomerRegister from './containers/Customer/Register';
import { CustomerAuthProvider } from './context/CustomerAuthContext';

export default function AppRoutes() {
  return (
    <CustomerAuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:id" element={<Category />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/login" element={<CustomerLogin />} />
          <Route path="/cadastro" element={<CustomerRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </CustomerAuthProvider>
  );
}
