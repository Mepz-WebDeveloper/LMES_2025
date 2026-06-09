const mongoose = require("mongoose");
const schema = mongoose.Schema;
const userSchema = new schema({
  userName: String,
  password: String,
  email: String,
  phone: String,
  address: String,
  createdDate: { type: Date, default: Date.now },
});
const Users = mongoose.model("users", userSchema);
module.exports = Users;
