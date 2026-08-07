// Load environment variables from the .env file into process.env
require("dotenv").config();

// Import the configured Express application instance from src/app.js
const app = require("./src/app");

// Import the function responsible for connecting to the MongoDB database
const connectDB = require("./src/config/database");

// Connect to MongoDB database using the environment configuration
connectDB();

// Start listening for incoming HTTP requests on port 3000
app.listen(3000, () => {
    console.log("Server started on port 3000");
});