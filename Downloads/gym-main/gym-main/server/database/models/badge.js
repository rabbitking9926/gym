/* Huy hiệu và mức giảm giá */
const { Schema, model } = require("mongoose");

const Badge = model("Badge", new Schema({
  ten: { type: String, required: true, unique: true }, moc: { type: Number, required: true, min: 0 },
  giam: { type: Number, default: 0, min: 0, max: 30 },
}));

module.exports = { Badge };
