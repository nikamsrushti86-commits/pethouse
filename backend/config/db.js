
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(
      'mongodb://127.0.0.1:27017/PetHouseDB'
    );

    console.log('MongoDB Connected Successfully! ❤️');
    console.log('Database Name:', mongoose.connection.name);

  } catch (error) {
    console.log('MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
