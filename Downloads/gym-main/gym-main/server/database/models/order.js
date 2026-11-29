/* Đơn hàng */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const Order = model("Order", new Schema({
  user: { type: ObjectId, ref: "User", required: true, index: true },
  total: Number, t: { type: Date, default: Date.now },
  status: { type: String, enum: ["Pending", "Paid", "Shipping", "Done", "Cancelled"], default: "Pending" },
  addr: String, phone: String, pay: { type: String, enum: ["cod", "card-ok", "card-fail"] },
  items: [{ _id: false, pid: ObjectId, ten: String, qty: Number, gia: Number }],   // đơn giá chốt lúc mua
}));

module.exports = { Order };
