/* Chiều cao, cân nặng và BMI */
const { str } = require("./validate");
const HEIGHT = [100, 250], WEIGHT = [20, 300];

function parseMeasure(raw, label, [lo, hi], unit) {
  const s = str(raw).replace(",", ".");
  if (!s) return { v: null };
  if (!/^\d+(\.\d+)?$/.test(s)) return { err: label + " phải là một số dương." };
  const v = Math.round(Number(s) * 100) / 100;
  if (v < lo || v > hi) return { err: `${label} phải nằm trong khoảng ${lo} – ${hi} ${unit}.` };
  return { v };
}
const calcBmi = (h, w) => (h && w ? Math.round((w / Math.pow(h / 100, 2)) * 100) / 100 : null);

module.exports = { HEIGHT, WEIGHT, parseMeasure, calcBmi };
