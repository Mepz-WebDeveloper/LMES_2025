const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Ecommerce");
    console.log("Connected to DB");
  } catch (e) {
    console.log("Error:", e);
    process.exit(1);
  }
};
module.exports = connectDB;
