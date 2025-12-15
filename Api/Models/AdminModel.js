require("../Config/Conn");
const mongoose = require("mongoose");

const AdminModel = mongoose.Schema({
  email: String,
  password: String,
})

module.exports = mongoose.model("admin", AdminModel);