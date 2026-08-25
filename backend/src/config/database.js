// Import mongoose ORM for MongoDB interaction
const mongoose = require("mongoose");

// Asynchronous function to establish connection to the MongoDB database
async function connectDB(){
    if (mongoose.connection.readyState >= 1) {
        return;
    }
    // Connect to MongoDB using connection string stored in MONGO_URI environment variable
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected");
}

// Export the connectDB function so it can be called when starting the server
module.exports = connectDB;