/* Điểm danh nhận EXP (cần đăng nhập, xem routes/index.js) */
const express = require("express");
const { Checkin, ExpLog, Badge, User, getConfig } = require("../database/models");
const { wrap } = require("../middleware");
const L = require("../logic");

const router = express.Router();

router.post("/checkin", wrap(async (req, res) => {
  const u = req.user, d = L.today(), cfg = await getConfig();
  try { await Checkin.create({ user: u._id, date: d }); }          // unique(user,date): chặn điểm danh 2 lần/ngày kể cả khi gửi đồng thời
  catch (e) { if (e.code === 11000) return res.status(409).json({ error: "Hôm nay bạn đã điểm danh rồi, không cộng thưởng lần nữa." }); throw e; }
  const streak = u.last === L.addDays(d, -1) ? u.streak + 1 : 1;   // bỏ lỡ ngày thì chuỗi đặt lại về 1
  const exp = L.expOnDay(cfg, streak), badges = await Badge.find(), before = L.badgeFor(badges, u.exp);
  const nu = await User.findByIdAndUpdate(u._id, { $inc: { exp }, $set: { streak, last: d } }, { new: true });
  await Checkin.updateOne({ user: u._id, date: d }, { exp });
  await ExpLog.create({ user: u._id, exp, reason: `Điểm danh ngày ${d} (chuỗi ${streak})` });
  const after = L.badgeFor(badges, nu.exp);
  res.json({ ok: true, exp, streak, badgeUp: after && (!before || String(before._id) !== String(after._id)) ? after.ten : null });
}));

module.exports = router;
