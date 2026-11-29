/* Kiểm tra dữ liệu người dùng gửi lên (email, số điện thoại, gói, sản phẩm, huy hiệu) */
const { MAX_DISCOUNT } = require("./rewards");
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const PHONE_RE = /^(\+84|0)\d{9,10}$/;

const str = (v) => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");   // chặn object (NoSQL injection)

function validatePlan(d) {
  const gia = Number(d.gia), th = Number(d.thoi_han);
  const opt = (v) => (str(v) === "" ? null : Number(str(v)));
  const a = opt(d.bmi_min), b = opt(d.bmi_max);
  if (!str(d.ten)) return { err: "Vui lòng nhập tên gói." };
  if (str(d.gia) === "" || !(gia >= 0)) return { err: "Giá không hợp lệ." };
  if (!Number.isInteger(th) || th <= 0) return { err: "Thời hạn phải là số nguyên dương." };
  if ((a != null && !(a >= 0)) || (b != null && !(b >= 0)) || (a != null && b != null && a > b)) return { err: "Khoảng BMI không hợp lệ." };
  return { obj: { ten: str(d.ten), mo_ta: str(d.mo_ta), gia, thoi_han: th, bmi_min: a, bmi_max: b } };
}
function validateProduct(d) {
  const gia = Number(d.gia), ton = Number(d.ton);
  if (!str(d.ten)) return { err: "Vui lòng nhập tên sản phẩm." };
  if (str(d.gia) === "" || !(gia >= 0)) return { err: "Giá bán không hợp lệ." };
  if (str(d.ton) === "" || !Number.isInteger(ton) || ton < 0) return { err: "Tồn kho phải là số nguyên không âm." };
  return { obj: { ten: str(d.ten), mo_ta: str(d.mo_ta), gia, ton } };
}
function validateBadge(d) {
  const moc = Number(d.moc), giam = Number(d.giam);
  if (!str(d.ten)) return { err: "Vui lòng nhập tên huy hiệu." };
  if (str(d.moc) === "" || !Number.isInteger(moc) || moc < 0) return { err: "Mốc EXP phải là số nguyên không âm." };
  if (str(d.giam) === "" || !Number.isInteger(giam) || giam < 0 || giam > MAX_DISCOUNT) return { err: "Giảm giá phải là số nguyên từ 0 đến 30%." };
  return { obj: { ten: str(d.ten), moc, giam } };
}

module.exports = { EMAIL_RE, PHONE_RE, str, validatePlan, validateProduct, validateBadge };
