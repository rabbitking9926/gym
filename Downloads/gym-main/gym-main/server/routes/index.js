/* Gắn toàn bộ API vào app. Đường dẫn đầy đủ nằm ở README.md (mục API chính) */
const express = require("express");
const { loadUser, requireLogin, apiNotFound } = require("../middleware");

module.exports = function mountRoutes(app) {
  // Dành cho hội viên đã đăng nhập: hồ sơ, gói tập, cửa hàng, điểm danh
  const member = express.Router();
  member.use(requireLogin);
  member.use(require("./profile"), require("./plans"), require("./shop"), require("./checkin"));

  app.use("/api/admin", loadUser, require("./admin"));
  app.use("/api", loadUser, require("./state"), require("./auth"), member);
  app.use("/api", apiNotFound);
};
