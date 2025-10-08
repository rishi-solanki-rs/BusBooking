MERN Stack Bus Booking Application 🚌

This is a full-stack web application for booking bus tickets, built with the MERN stack (MongoDB, Express.js, React.js, Node.js). The application features user authentication, a dynamic dashboard, wallet functionality, and a complete booking and cancellation workflow.

## Features

    User Authentication: Secure dummy login with email and password.

    Dynamic Dashboard: View wallet balance, total bookings, and total amount spent at a glance.

    Search Buses: Filter available buses by origin and destination cities.

    Wallet System: Each user has a wallet. Ticket fares are deducted directly from the wallet balance.

    Booking System: A seamless, one-click booking process.

    Booking History: View a paginated list of all past bookings.

    Filter & Sort: Filter booking history by status (e.g., Success, Cancelled).

    Cancellation & Refund: Cancel successful bookings and get an instant refund to the wallet.

## Technology Stack

    Frontend: React.js, React Router, Axios

    Backend: Node.js, Express.js

    Database: MongoDB with Mongoose

    Authentication: Dummy JWT Token-based

## Prerequisites

Before you begin, ensure you have the following installed on your system:

    Node.js (v14 or later recommended)

    npm or yarn

    MongoDB installed and running, or a MongoDB Atlas connection string.

## Setup and Installation

Follow these steps to get the project up and running on your local machine.

1. Clone the Repository
Bash

git clone https://github.com/your-username/bus-booking-app.git
cd bus-booking-app

2. Backend Setup
Bash

# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the 'backend' directory
touch .env

Now, add the following environment variables to your .env file.
Code snippet

MONGO_URI=mongodb://127.0.0.1:27017/busbooking
PORT=5000

(Replace the MONGO_URI with your own MongoDB connection string if needed.)

(Optional) Seed the Database
To populate the database with some initial user and bus data for testing, run the seed script:
Bash

node seed.js

3. Frontend Setup
Bash

# Navigate to the frontend directory from the root
cd frontend

# Install dependencies
npm install

## Running the Application

You need to run the backend and frontend servers simultaneously in two separate terminals.

    To Start the Backend Server:
    Bash

# In the /backend directory
npm start

The server will be running on http://localhost:5000.

To Start the Frontend Application:
Bash

    # In the /frontend directory
    npm start

    The React development server will open in your browser at http://localhost:3000.

Test Credentials:

    Email: rohan@example.com

    Password: 123

## API Endpoints

The backend provides the following RESTful API endpoints:
Method	Endpoint	Protection	Description
POST	/api/login	Public	Authenticates a user and returns a token.
GET	/api/buses	Private	Gets a list of all buses. Can be filtered by from & to.
GET	/api/wallet/:userId	Private	Retrieves the current wallet balance for a user.
POST	/api/book	Private	Creates a new booking and deducts from the wallet.
GET	/api/bookings/:userId	Private	Gets a paginated and filtered list of user bookings.
POST	/api/bookings/:bookingId/cancel	Private	Cancels a booking and refunds the amount.
GET	/api/stats/:userId	Private	Gets dashboard stats (total bookings & spent).
