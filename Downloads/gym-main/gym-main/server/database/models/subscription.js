/* Đăng ký gói tập của hội viên */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const subSchema = new Schema({
  user: { type: ObjectId, ref: "User", required: true },
  plan: { type: ObjectId, ref: "Plan", required: true },
  ten: String, start: String, end: String,                  // ngày dạng YYYY-MM-DD
  gia: Number, gia_goc: Number, giam: { type: Number, default: 0 }, badge: { type: String, default: null },
  status: { type: String, enum: ["Active", "Expired", "Cancelled"], default: "Active" },
});
// Mỗi hội viên chỉ có tối đa một gói Active (chặn đăng ký trùng khi 2 request đến cùng lúc)
subSchema.index({ user: 1 }, { unique: true, partialFilterExpression: { status: "Active" } });
const Sub = model("Sub", subSchema);

module.exports = { Sub };
