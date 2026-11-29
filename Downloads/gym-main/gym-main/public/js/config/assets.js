"use strict";
/* ẢNH, LOGO VÀ NỘI DUNG TRANG CHỦ: chỉnh ở đây. File ảnh nằm trong public/assets/ (xem assets/README.md) */

const BRAND = { ten: "Gym & TPBS", hienTen: true };   // hienTen = false nếu logo của bạn đã có sẵn chữ

const ASSETS = {
  logo: "assets/logo/logo.png",
  hero: "assets/hero/hero.jpg",
  about: "assets/about/about.jpg",
  plans: ["assets/plans/plan-1.jpg", "assets/plans/plan-2.jpg", "assets/plans/plan-3.jpg"],   // dùng xoay vòng cho các gói tập
  product: "assets/products/product-default.jpg",
  icons: ["assets/icons/benefit-1.png", "assets/icons/benefit-2.png", "assets/icons/benefit-3.png"],
  blank: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='3'%3E%3Crect width='4' height='3' fill='%23fff1e6'/%3E%3C/svg%3E",   // ô trống khi thiếu file
};

const HOME = {
  heroTitle: "Tập luyện đúng cách, sống khỏe mỗi ngày",
  heroText: "Gói tập phù hợp với chỉ số cơ thể, cửa hàng thực phẩm bổ sung và điểm danh nhận thưởng.",
  benefits: [
    { ten: "Gói tập theo BMI", mo_ta: "Nhập chiều cao, cân nặng để nhận gợi ý gói tập phù hợp." },
    { ten: "Cửa hàng TPBS", mo_ta: "Đặt mua thực phẩm bổ sung, theo dõi đơn hàng ngay trên web." },
    { ten: "Điểm danh nhận thưởng", mo_ta: "Tích lũy EXP, đạt huy hiệu để được giảm giá." },
  ],
  aboutTitle: "Về chúng tôi",
  aboutText: "Viết vài câu giới thiệu phòng gym của bạn ở đây (sửa trong public/js/core/assets.js).",
};

const img = (src, alt = "", cls = "") => '<img class="' + cls + '" src="' + src + '" alt="' + esc(alt) + '" loading="lazy">';
