/* Điểm khởi động: kết nối MongoDB, tạo dữ liệu mẫu, mở cổng */
const mongoose = require("mongoose");
const { PORT, MONGODB_URI } = require("./config");
const { seed } = require("./database/seed");
const { createApp } = require("./app");

async function start() {
  await mongoose.connect(MONGODB_URI);
  await seed();
  createApp().listen(PORT, () => console.log(`Gym & TPBS chạy tại http://localhost:${PORT}`));
}
if (require.main === module) start().catch((e) => { console.error("Không khởi động được:", e.message); process.exit(1); });

module.exports = { createApp };   // test/api.test.js dùng
