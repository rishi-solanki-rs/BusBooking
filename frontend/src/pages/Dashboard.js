import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../api';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const [walletBalance, setWalletBalance] = useState(0);
    const [buses, setBuses] = useState([]);
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [stats, setStats] = useState({ totalBookings: 0, totalSpent: 0 });
    const userId = localStorage.getItem('userId');

    const fetchWalletAndStats = useCallback(async () => {
        if (!userId) return;
        // Fetch wallet balance
        try {
            const walletRes = await apiClient.get(`/wallet/${userId}`);
            setWalletBalance(walletRes.data.walletBalance);
        } catch (error) {
            console.error("Error fetching wallet balance:", error);
        }

        // Fetch user stats
        try {
            const statsRes = await apiClient.get(`/stats/${userId}`);
            setStats(statsRes.data);
        } catch (error) {
            console.error("Error fetching stats:", error);
        }
    }, [userId]);

    const fetchBuses = useCallback(async () => {
         try {
            const busRes = await apiClient.get('/buses', { params: { from, to } });
            setBuses(busRes.data);
        } catch (error) {
            console.error("Error fetching buses:", error);
        }
    }, [from, to]);


    useEffect(() => {
        fetchWalletAndStats();
        fetchBuses();
    }, [fetchWalletAndStats, fetchBuses]);


    const handleBooking = async (bus) => {
        if (walletBalance < bus.fare) {
            alert("Insufficient balance.");
            return;
        }
        try {
            await apiClient.post('/book', {
                userId,
                busId: bus.busId,
                amount: bus.fare,
            });
            alert(`Booking for ${bus.name} successful!`);
            // Refresh wallet balance and stats after a successful booking
            fetchWalletAndStats();
        } catch (error) {
            console.error("Booking failed", error);
            const errorMessage = error.response?.data?.message || "Booking failed. Please try again.";
            alert(errorMessage);
        }
    };


    return (
        <>
            <Navbar />
            <div className="container">
                <div className="header">
                    <h2>Welcome!</h2>
                    <div style={{ textAlign: 'right' }}>
                        <h3>Wallet Balance: ${walletBalance.toFixed(2)}</h3>
                        {/* This will now display correctly */}
                        <p>Total Bookings: {stats.totalBookings} | Total Spent: ${stats.totalSpent.toFixed(2)}</p>
                    </div>
                </div>

                <h3>Find a Bus 🚌</h3>
                <form onSubmit={(e) => { e.preventDefault(); fetchBuses(); }} style={{ flexDirection: 'row', gap: '10px', maxWidth: 'none', marginBottom: '2rem' }}>
                    <input type="text" placeholder="From City" value={from} onChange={e => setFrom(e.target.value)} />
                    <input type="text" placeholder="To City" value={to} onChange={e => setTo(e.target.value)} />
                    <button type="submit">Search</button>
                </form>

                <h3>Available Buses</h3>
                {/* ... (rest of the JSX table is the same) ... */}
                <table>
                    <thead>
                        <tr>
                            <th>Bus Name</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Fare</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {buses.length > 0 ? buses.map(bus => (
                            <tr key={bus.busId}>
                                <td>{bus.name}</td>
                                <td>{bus.from}</td>
                                <td>{bus.to}</td>
                                <td>${bus.fare.toFixed(2)}</td>
                                <td>
                                    <button onClick={() => handleBooking(bus)}>
                                        Book Now
                                    </button>
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="5">No buses found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default Dashboard;