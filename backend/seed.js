require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Bus = require('./models/Bus');

const MONGO_URI = process.env.MONGO_URI;

const seedData = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected for seeding.");

        // Clear existing data
        await User.deleteMany({});
        await Bus.deleteMany({});
        console.log("Cleared existing data.");

        // Create users
        await User.create([
            { name: "Rohan", email: "rohan@example.com", password: "123", walletBalance: 2000 },
            { name: "Jane Doe", email: "jane@example.com", password: "123", walletBalance: 500 }
        ]);
        console.log("Users seeded.");

        // Create buses
        await Bus.create([
            { busId: "BUS101", name: "Red Express", from: "Delhi", to: "Lucknow", fare: 500 },
            { busId: "BUS102", name: "Blue Arrow", from: "Delhi", to: "Jaipur", fare: 450 },
            { busId: "BUS103", name: "Greenline", from: "Mumbai", to: "Pune", fare: 300 },
            { busId: "BUS104", name: "City Hopper", from: "Lucknow", to: "Delhi", fare: 550 }
        ]);
        console.log("Buses seeded.");

        console.log("Seeding complete!");
        mongoose.connection.close();
    } catch (error) {
        console.error("Error seeding data:", error);
        mongoose.connection.close();
    }
};

seedData();