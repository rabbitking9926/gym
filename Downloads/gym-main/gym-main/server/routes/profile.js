/* Hồ sơ và BMI (cần đăng nhập, xem routes/index.js) */
const express = require("express");
const { Health } = require("../database/models");
const { wrap } = require("../middleware");
const L = require("../logic");

const router = express.Router();

router.put("/profile", wrap(async (req, res) => {
  const b = req.body || {}, u = req.user, errors = {};
  const ho_ten = L.str(b.ho_ten), phone = L.str(b.so_dien_thoai);
  if (!ho_ten) errors.ho_ten = "Vui lòng nhập họ tên."; else if (ho_ten.length > 100) errors.ho_ten = "Họ tên tối đa 100 ký tự.";
  if (phone && !L.PHONE_RE.test(phone)) errors.so_dien_thoai = "Số điện thoại không hợp lệ (VD: 0912345678).";
  const h = L.parseMeasure(b.chieu_cao, "Chiều cao", L.HEIGHT, "cm"), w = L.parseMeasure(b.can_nang, "Cân nặng", L.WEIGHT, "kg");
  if (h.err) errors.chieu_cao = h.err;
  if (w.err) errors.can_nang = w.err;
  if (!h.err && !w.err && (h.v == null) !== (w.v == null)) errors[h.v == null ? "chieu_cao" : "can_nang"] = "Vui lòng nhập đủ cả chiều cao và cân nặng.";
  if (Object.keys(errors).length) return res.status(400).json({ error: "Dữ liệu chưa hợp lệ.", errors });
  const changed = h.v !== u.chieu_cao || w.v !== u.can_nang;
  Object.assign(u, { ho_ten, so_dien_thoai: phone || null, chieu_cao: h.v, can_nang: w.v, chi_so_bmi: L.calcBmi(h.v, w.v) });
  await u.save();
  if (changed && u.chi_so_bmi != null) await Health.create({ user: u._id, chieu_cao: h.v, can_nang: w.v, chi_so_bmi: u.chi_so_bmi });
  res.json({ ok: true });
}));

module.exports = router;
