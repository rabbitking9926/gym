/* Cấu hình thưởng EXP (một bản ghi duy nhất) */
const { Schema, model } = require("mongoose");

const Config = model("Config", new Schema({
  key: { type: String, default: "main", unique: true },
  expBase: { type: Number, default: 10 }, bonus: { type: Number, default: 2 }, cap: { type: Number, default: 10 },
  seeded: { type: Boolean, default: false },
}));
const getConfig = async () => (await Config.findOne({ key: "main" })) || Config.create({ key: "main" });

module.exports = { Config, getConfig };
