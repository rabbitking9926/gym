/* Giỏ hàng, đặt hàng, hủy đơn (cần đăng nhập, xem routes/index.js) */
const express = require("express");
const { Product, Order } = require("../database/models");
const { wrap, validId } = require("../middleware");
const L = require("../logic");

const router = express.Router();

/* ---- Giỏ hàng ---- */
const qtyOf = (v) => (/^\d+$/.test(L.str(v)) ? Number(L.str(v)) : NaN);
router.post("/cart/add", wrap(async (req, res) => {
  const { id } = req.body || {}, q = qtyOf((req.body || {}).qty), u = req.user;
  const p = validId(id) ? await Product.findById(id) : null;
  if (!p || !p.active) return res.status(400).json({ error: "Sản phẩm không còn kinh doanh." });
  if (!Number.isInteger(q) || q < 1) return res.status(400).json({ error: "Số lượng phải là số nguyên từ 1 trở lên." });
  const it = u.cart.find((c) => String(c.pid) === id), tot = (it ? it.qty : 0) + q;
  if (tot > p.ton) return res.status(400).json({ error: `Chỉ còn ${p.ton} sản phẩm ${p.ten}.` });
  if (it) it.qty = tot; else u.cart.push({ pid: p._id, qty: q });
  await u.save(); res.json({ ok: true, ten: p.ten });
}));
router.post("/cart/set", wrap(async (req, res) => {
  const { pid } = req.body || {}, q = qtyOf((req.body || {}).qty), u = req.user;
  if (!validId(pid) || !Number.isInteger(q)) return res.status(400).json({ error: "Dữ liệu không hợp lệ." });
  if (q === 0) u.cart = u.cart.filter((c) => String(c.pid) !== pid);
  else {
    const p = await Product.findById(pid), it = u.cart.find((c) => String(c.pid) === pid);
    if (!p || !it) return res.status(400).json({ error: "Sản phẩm không có trong giỏ." });
    if (q > p.ton) return res.status(400).json({ error: `Chỉ còn ${p.ton} sản phẩm ${p.ten}.` });
    it.qty = q;
  }
  await u.save(); res.json({ ok: true });
}));

/* ---- Đặt hàng: giá và tồn kho luôn tính ở server, trừ kho nguyên tử để không bán quá số lượng ---- */
router.post("/checkout", wrap(async (req, res) => {
  const b = req.body || {}, u = req.user, addr = L.str(b.addr), phone = L.str(b.phone), pay = L.str(b.pay);
  if (!u.cart.length) return res.status(400).json({ error: "Giỏ hàng trống." });
  if (!addr || addr.length > 255) return res.status(400).json({ error: "Vui lòng nhập địa chỉ nhận hàng." });
  if (!L.PHONE_RE.test(phone)) return res.status(400).json({ error: "Số điện thoại nhận hàng không hợp lệ." });
  if (!["cod", "card-ok", "card-fail"].includes(pay)) return res.status(400).json({ error: "Phương thức thanh toán không hợp lệ." });
  const taken = [], rollback = () => Promise.all(taken.map((i) => Product.updateOne({ _id: i.pid }, { $inc: { ton: i.qty } })));
  for (const c of u.cart) {
    const p = await Product.findOneAndUpdate({ _id: c.pid, active: true, ton: { $gte: c.qty } }, { $inc: { ton: -c.qty } });   // p = bản ghi trước khi trừ
    if (!p) {
      await rollback();
      const cur = await Product.findById(c.pid);
      return res.status(409).json({ error: !cur || !cur.active ? "Có sản phẩm không còn kinh doanh, vui lòng xóa khỏi giỏ." : `Không đủ tồn kho cho ${cur.ten} (còn ${cur.ton}).` });
    }
    taken.push({ pid: p._id, ten: p.ten, qty: c.qty, gia: p.gia });
  }
  const total = taken.reduce((s, i) => s + i.gia * i.qty, 0);
  let order;
  try {
    order = await Order.create({ user: u._id, total, status: pay === "card-ok" ? "Paid" : "Pending", addr, phone, pay, items: taken });
  } catch (e) { await rollback(); throw e; }
  u.cart = []; await u.save();
  res.status(201).json({ ok: true, id: String(order._id), status: order.status, pay });
}));

router.post("/orders/:id/cancel", wrap(async (req, res) => {
  const id = req.params.id;
  const o = validId(id) ? await Order.findOneAndUpdate({ _id: id, user: req.user._id, status: "Pending" }, { status: "Cancelled" }) : null;
  if (!o) return res.status(400).json({ error: "Không thể hủy đơn này." });
  await Promise.all(o.items.map((i) => Product.updateOne({ _id: i.pid }, { $inc: { ton: i.qty } })));
  res.json({ ok: true });
}));

module.exports = router;
