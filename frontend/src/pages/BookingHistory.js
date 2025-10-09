import React, { useState, useEffect, useCallback } from 'react';
import apiClient from '../api';
import Navbar from '../components/Navbar';

const BookingHistory = () => {
    const [bookings, setBookings] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [filterStatus, setFilterStatus] = useState('');
    const userId = localStorage.getItem('userId');

    // useCallback to memoize the fetch function
    const fetchHistory = useCallback(async () => {
        try {
            const params = {
                page: currentPage,
                limit: 5,
                status: filterStatus || undefined
            };
            const res = await apiClient.get(`/bookings/${userId}`, { params });
            setBookings(res.data.bookings);
            setTotalPages(res.data.totalPages);
        } catch (error) {
            console.error("Error fetching booking history", error);
        }
    }, [userId, currentPage, filterStatus]);

    useEffect(() => {
        if (userId) {
            fetchHistory();
        }
    }, [fetchHistory, userId]);

    const handleFilterChange = (e) => {
        setFilterStatus(e.target.value);
        setCurrentPage(1);
    };

    const handleCancelBooking = async (bookingId) => {
        if (window.confirm('Are you sure you want to cancel this booking and get a refund?')) {
            try {
                const res = await apiClient.post(`/bookings/${bookingId}/cancel`);
                alert(res.data.message);
                fetchHistory(); // Refresh the list to show the updated status
            } catch (error) {
                const errorMessage = error.response?.data?.message || 'Failed to cancel booking.';
                alert(errorMessage);
            }
        }
    };

    return (
        <>
            <Navbar />
            <div className="container">
                <h2>Your Booking History 📜</h2>

                <div className="filter-controls" style={{ marginBottom: '1rem' }}>
                    <label htmlFor="status-filter">Filter by Status: </label>
                    <select id="status-filter" value={filterStatus} onChange={handleFilterChange}>
                        <option value="">All</option>
                        <option value="Success">Success</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Failed">Failed</option>
                    </select>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Booking ID</th>
                            <th>Bus Name</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length > 0 ? bookings.map(booking => (
                            <tr key={booking._id}>
                                <td>{booking.bookingId}</td>
                                <td>{booking.busName}</td>
                                <td>${booking.amount.toFixed(2)}</td>
                                <td>{booking.status}</td>
                                <td>{new Date(booking.createdAt).toLocaleString()}</td>
                                <td>
                                    {booking.status === 'Success' && (
                                        <button 
                                            onClick={() => handleCancelBooking(booking._id)}
                                            style={{backgroundColor: '#dc3545'}}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan="6">No bookings found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
                
                <div className="pagination-controls" style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>
                        Previous
                    </button>
                    <span style={{ margin: '0 1rem' }}>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage >= totalPages}>
                        Next
                    </button>
                </div>
            </div>
        </>
    );
};

export default BookingHistory;