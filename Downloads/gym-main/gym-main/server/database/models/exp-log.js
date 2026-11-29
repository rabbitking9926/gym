/* Nhật ký cộng/trừ EXP */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const ExpLog = model("ExpLog", new Schema({
  user: { type: ObjectId, required: true, index: true }, exp: Number, reason: String, t: { type: Date, default: Date.now },
}));

module.exports = { ExpLog };
