/* Tạo ứng dụng Express: middleware chung, API, file giao diện, xử lý lỗi */
const path = require("path");
const express = require("express");
const cookieParser = require("cookie-parser");
const { securityHeaders, errorHandler } = require("./middleware");
const mountRoutes = require("./routes");

function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(securityHeaders);
  app.use(express.json({ limit: "50kb" }));
  app.use(cookieParser());
  mountRoutes(app);
  app.use(express.static(path.join(__dirname, "..", "public")));
  app.use(errorHandler);
  return app;
}
module.exports = { createApp };
