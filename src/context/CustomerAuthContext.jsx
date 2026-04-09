/* eslint-disable react-refresh/only-export-components, react-hooks/set-state-in-effect */
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const CustomerAuthContext = createContext();

export const CustomerAuthProvider = ({ children }) => {
    const [customer, setCustomer] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem('customerToken');
        const name = localStorage.getItem('customerName');
        if (token && name) {
            setCustomer({ token, name });
        }
    }, []);

    const registerCustomer = async (formData) => {
        try {
            const resp = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/customers/register`, formData);
            return { success: true, message: resp.data.message };
        } catch (err) {
            return { success: false, message: err.response?.data?.error || 'Erro ao registrar' };
        }
    };

    const loginCustomer = async (email, password) => {
        try {
            const resp = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:3000'}/api/customers/login`, { email, password });
            localStorage.setItem('customerToken', resp.data.token);
            localStorage.setItem('customerName', resp.data.name);
            setCustomer({ token: resp.data.token, name: resp.data.name });
            return { success: true };
        } catch (err) {
            return { success: false, message: err.response?.data?.error || 'Erro no login' };
        }
    };

    const logoutCustomer = () => {
        localStorage.removeItem('customerToken');
        localStorage.removeItem('customerName');
        setCustomer(null);
    };

    return (
        <CustomerAuthContext.Provider value={{ customer, isCustomerAuthenticated: !!customer, registerCustomer, loginCustomer, logoutCustomer }}>
            {children}
        </CustomerAuthContext.Provider>
    );
};
