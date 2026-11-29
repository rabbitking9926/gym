/* Lịch sử chiều cao, cân nặng, BMI */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const Health = model("Health", new Schema({                 // lịch sử chiều cao/cân nặng/BMI
  user: { type: ObjectId, ref: "User", required: true, index: true },
  chieu_cao: Number, can_nang: Number, chi_so_bmi: Number,
  t: { type: Date, default: Date.now },
}));

module.exports = { Health };
