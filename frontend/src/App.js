import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import BookingHistory from './pages/BookingHistory';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path="/history" element={<PrivateRoute><BookingHistory /></PrivateRoute>} />
                <Route path="*" element={<Navigate to="/login" />} />
            </Routes>
        </Router>
    );
}

export default App;