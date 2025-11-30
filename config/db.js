// Database configuration (MongoDB with Mongoose)
// Uncomment and configure if you want to use MongoDB

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/movies-api', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;

// To use MongoDB:
// 1. Uncomment the Mongoose schema in models/Movie.js
// 2. Update controllers/movieController.js to use Mongoose methods
// 3. Add this line to server.js after dotenv.config():
//    const connectDB = require('./config/db');
//    connectDB();
// 4. Create .env file with: MONGODB_URI=your_mongodb_connection_string