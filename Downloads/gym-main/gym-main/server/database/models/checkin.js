/* Điểm danh theo ngày */
const { Schema, model } = require("mongoose");
const ObjectId = Schema.Types.ObjectId;

const checkinSchema = new Schema({ user: { type: ObjectId, required: true }, date: { type: String, required: true }, exp: { type: Number, default: 0 } });
checkinSchema.index({ user: 1, date: 1 }, { unique: true });  // mỗi ngày điểm danh một lần
const Checkin = model("Checkin", checkinSchema);

module.exports = { Checkin };
