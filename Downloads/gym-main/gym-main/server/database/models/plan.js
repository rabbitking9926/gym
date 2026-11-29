/* Gói tập */
const { Schema, model } = require("mongoose");

const Plan = model("Plan", new Schema({
  ten: { type: String, required: true }, mo_ta: { type: String, default: "" },
  gia: { type: Number, required: true, min: 0 }, thoi_han: { type: Number, required: true, min: 1 },
  bmi_min: { type: Number, default: null }, bmi_max: { type: Number, default: null },
  active: { type: Boolean, default: true },
}));

module.exports = { Plan };
