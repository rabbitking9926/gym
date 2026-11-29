/* Sản phẩm cửa hàng */
const { Schema, model } = require("mongoose");

const Product = model("Product", new Schema({
  ten: { type: String, required: true }, mo_ta: { type: String, default: "" },
  gia: { type: Number, required: true, min: 0 }, ton: { type: Number, required: true, min: 0 },
  active: { type: Boolean, default: true },
}));

module.exports = { Product };
