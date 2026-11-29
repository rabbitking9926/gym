/* Xử lý /api không tồn tại và lỗi không lường trước */
const apiNotFound = (req, res) => res.status(404).json({ error: "Không tìm thấy." });

function errorHandler(err, req, res, next) {   // eslint-disable-line no-unused-vars
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Dữ liệu gửi lên không hợp lệ." });
  console.error(err);
  res.status(500).json({ error: "Lỗi máy chủ, vui lòng thử lại." });
}
module.exports = { apiNotFound, errorHandler };
