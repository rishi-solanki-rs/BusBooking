import React from 'react';
import { Link, useNavigate } from 'react-router';

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        navigate('/login');
    };

    return (
        <nav>
            <div>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/history">Booking History</Link>
            </div>
            <button onClick={handleLogout}>Logout</button>
        </nav>
    );
};

export default Navbar;