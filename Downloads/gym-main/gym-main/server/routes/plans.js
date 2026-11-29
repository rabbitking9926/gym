/* Đăng ký gói tập (cần đăng nhập, xem routes/index.js) */
const express = require("express");
const { Plan, Sub, ExpLog, Badge, User } = require("../database/models");
const { wrap, validId } = require("../middleware");
const L = require("../logic");

const router = express.Router();

router.post("/plans/subscribe", wrap(async (req, res) => {
  const { id, use } = req.body || {}, u = req.user;
  if (!validId(id)) return res.status(400).json({ error: "Gói tập không hợp lệ." });
  const p = await Plan.findById(id);
  if (!p || !p.active) return res.status(400).json({ error: "Gói này không còn được bán." });
  const t = L.today();
  await Sub.updateMany({ user: u._id, status: "Active", end: { $lt: t } }, { status: "Expired" });
  const badges = await Badge.find();
  const pct = use ? L.discountOf(badges, u.exp) : 0, badge = L.badgeFor(badges, u.exp);
  if (use && !pct) return res.status(400).json({ error: "Huy hiệu hiện tại chưa có ưu đãi giảm giá." });
  const gia = L.discounted(p.gia, pct);       // giá và % giảm được chốt tại thời điểm mua
  try {
    await Sub.create({ user: u._id, plan: p._id, ten: p.ten, start: t, end: L.addDays(t, p.thoi_han), gia, gia_goc: p.gia, giam: pct, badge: pct ? badge.ten : null });
  } catch (e) {
    if (e.code === 11000) return res.status(400).json({ error: "Bạn đang có gói còn hạn, chưa thể đăng ký thêm." });
    throw e;
  }
  if (pct) {   // dùng huy hiệu: EXP về 0, bắt đầu lại (chuỗi điểm danh được giữ nguyên)
    await ExpLog.create({ user: u._id, exp: -u.exp, reason: `Dùng huy hiệu ${badge.ten} giảm ${pct}% gói ${p.ten}, EXP về 0` });
    await User.updateOne({ _id: u._id }, { exp: 0 });
  }
  res.json({ ok: true, gia, giam: pct, ten: p.ten });
}));

module.exports = router;
