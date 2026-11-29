/* Hội viên và Admin (kèm giỏ hàng) */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const User = model("User", new Schema({
  ho_ten: { type: String, required: true, trim: true, maxlength: 100 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 150 },
  mat_khau: { type: String, required: true },               // chuỗi băm bcrypt
  so_dien_thoai: { type: String, default: null },
  vai_tro: { type: String, enum: ["Admin", "Member"], default: "Member" },
  chieu_cao: { type: Number, default: null },
  can_nang: { type: Number, default: null },
  chi_so_bmi: { type: Number, default: null },
  exp: { type: Number, default: 0, min: 0 },
  streak: { type: Number, default: 0 },
  last: { type: String, default: null },                    // ngày điểm danh gần nhất YYYY-MM-DD
  cart: [{ _id: false, pid: { type: ObjectId, ref: "Product" }, qty: { type: Number, min: 1 } }],
}, { timestamps: true }));

module.exports = { User };
