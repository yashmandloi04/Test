require("../Config/Conn");
const mongoose = require("mongoose");

const ProductModel = mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  inStock: Boolean,
  image: String
})

module.exports = mongoose.model("product", ProductModel);