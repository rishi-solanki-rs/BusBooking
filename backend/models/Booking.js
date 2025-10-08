const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BookingSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bookingId: { type: String, required: true, unique: true },
    busId: { type: String, required: true },
    busName: { type: String, required: true }, // Denormalized for easier history view
    amount: { type: Number, required: true },
     status: { 
        type: String, 
        enum: ['Success', 'Failed', 'Pending', 'Cancelled'],
        default: 'Pending' 
    },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);