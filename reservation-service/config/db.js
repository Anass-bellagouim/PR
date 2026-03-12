const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Reservation DB connected');
  } catch (error) {
    console.error('Reservation DB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
