const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const BusSchema = new Schema({
    busId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    fare: { type: Number, required: true }
});

module.exports = mongoose.model('Bus', BusSchema);