const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("your_mongodb_url_here");
    console.log("MongoDB Connected");
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB;