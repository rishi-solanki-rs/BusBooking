const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('../models/User');
const Bus = require('../models/Bus');
const Booking = require('../models/Booking');
const authMiddleware = require('../middleware/auth');

// POST /api/login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }
    try {
        const user = await User.findOne({ email });
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }
        res.json({ token: 'dummy-jwt-token', userId: user._id });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

router.use(authMiddleware);

// GET /api/buses
router.get('/buses', async (req, res) => {
    try {
        const { from, to } = req.query;
        let query = {};
        if (from) query.from = { $regex: from, $options: 'i' };
        if (to) query.to = { $regex: to, $options: 'i' };

        const buses = await Bus.find(query);
        res.json(buses);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// GET /api/wallet/:userId
router.get('/wallet/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ message: 'User not found.' });
        res.json({ walletBalance: user.walletBalance });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// POST /api/book
router.post('/book', async (req, res) => {
    const { userId, busId, amount } = req.body;
    try {
        const user = await User.findById(userId);
        const bus = await Bus.findOne({ busId });

        if (!user || !bus) {
            return res.status(404).json({ message: 'User or Bus not found.' });
        }
        if (user.walletBalance < amount) {
            return res.status(400).json({ message: 'Insufficient balance.' });
        }

        user.walletBalance -= amount;
        await user.save();

        const newBooking = new Booking({
            userId,
            busId,
            busName: bus.name,
            amount,
            status: 'Success',
            bookingId: `BK${Date.now()}`
        });
        await newBooking.save();

        res.status(201).json({ message: 'Booking successful!', booking: newBooking });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// GET /api/bookings/:userId
router.get('/bookings/:userId', async (req, res) => {
    try {
        const { status, page = 1, limit = 10 } = req.query;
        let query = { userId: req.params.userId };
        if (status) query.status = status;

        const bookings = await Booking.find(query)
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .sort({ createdAt: -1 });
        
        const count = await Booking.countDocuments(query);

        res.json({
            bookings,
            totalPages: Math.ceil(count / limit),
            currentPage: parseInt(page)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// POST /api/bookings/:bookingId/cancel
router.post('/bookings/:bookingId/cancel', async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found.' });
        }
        if (booking.status !== 'Success') {
            return res.status(400).json({ message: 'Only successful bookings can be cancelled.' });
        }

        const user = await User.findById(booking.userId);
        if (!user) {
            return res.status(404).json({ message: 'Associated user not found.' });
        }

        user.walletBalance += booking.amount;
        booking.status = 'Cancelled';

        await user.save();
        await booking.save();

        res.json({ message: 'Booking cancelled successfully. Amount has been refunded to your wallet.' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
});

// GET /api/stats/:userId
router.get('/stats/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        if (!mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({ message: 'Invalid user ID format.' });
        }
        const totalBookings = await Booking.countDocuments({ userId: userId });
        const totalSpentResult = await Booking.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId), status: 'Success' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        const totalSpent = totalSpentResult.length > 0 ? totalSpentResult[0].total : 0;
        res.json({
            totalBookings,
            totalSpent
        });
    } catch (error) {
        console.error("Error fetching stats:", error);
        res.status(500).json({ message: 'Server error', error });
    }
});

module.exports = router;