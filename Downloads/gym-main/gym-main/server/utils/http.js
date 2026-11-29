/* Tiện ích HTTP nhỏ dùng trong routes */
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const validId = (v) => typeof v === "string" && /^[0-9a-fA-F]{24}$/.test(v);

module.exports = { wrap, validId };
