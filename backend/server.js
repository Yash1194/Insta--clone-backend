// Load environment variables from the .env file into process.env
require("dotenv").config();

// Import the configured Express application instance from src/app.js
const app = require("./src/app");

// Import the function responsible for connecting to the MongoDB database
const connectDB = require("./src/config/database");

// Connect to MongoDB database using the environment configuration
connectDB();

// Export the Express app for serverless deployment
module.exports = app;

// Start listening for incoming HTTP requests only when run directly (local dev)
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
    });
}