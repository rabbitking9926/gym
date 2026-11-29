"use strict";
/* Trang chủ: ảnh bìa, lợi ích, giới thiệu, gói tập và sản phẩm nổi bật (nội dung chữ/ảnh ở config/assets.js) */

function viewHome() {
  const u = currentUser(), isAdmin = u && u.vai_tro === "Admin";
  const btn = (h, t, alt) => '<a class="btn auto' + (alt ? " alt" : "") + '" href="#' + h + '">' + t + "</a>";
  const acts = !u ? btn("register", "Đăng ký ngay") + btn("login", "Đăng nhập", 1) : isAdmin ? btn("admin", "Vào trang quản trị") : btn("plans", "Xem gói tập") + btn("shop", "Cửa hàng", 1);
  const head = (t, link) => '<div class="sec-h"><h2>' + t + "</h2>" + (link || "") + "</div>";
  const plans = isAdmin || !u ? [] : db.plans.filter((p) => p.active).slice(0, 3);
  const prods = isAdmin || !u ? [] : db.products.filter((p) => p.active).slice(0, 4);
  $("#app").innerHTML = flashHtml() +
    '<section class="hero">' + img(ASSETS.hero, "", "hero-img") + '<div class="hero-in"><h1>' + esc(HOME.heroTitle) + "</h1><p>" + esc(HOME.heroText) + '</p><div class="acts">' + acts + "</div></div></section>" +
    '<section class="sec cols3">' + HOME.benefits.map((b, i) => '<div class="card ben">' + img(ASSETS.icons[i], "", "ico") + "<h3>" + esc(b.ten) + "</h3><p>" + esc(b.mo_ta) + "</p></div>").join("") + "</section>" +
    '<section class="sec about">' + img(ASSETS.about, "", "media") + "<div><h2>" + esc(HOME.aboutTitle) + "</h2><p>" + esc(HOME.aboutText) + "</p></div></section>" +
    (plans.length ? '<section class="sec">' + head("Gói tập nổi bật", '<a href="#plans">Xem tất cả</a>') + '<div class="cards plans">' + plans.map((p, i) =>
      '<div class="card pl">' + img(ASSETS.plans[i % ASSETS.plans.length], p.ten, "media") + '<div class="body"><h2>' + esc(p.ten) + "</h2><p>" + esc(p.mo_ta) + "</p><div><b>" + money(p.gia) + "</b> · " + p.thoi_han + ' ngày</div><a class="btn" href="#plans">Xem gói</a></div></div>').join("") + "</div></section>" : "") +
    (prods.length ? '<section class="sec">' + head("Sản phẩm bán chạy", '<a href="#shop">Đến cửa hàng</a>') + '<div class="cards">' + prods.map((p) =>
      '<div class="card pl">' + img(ASSETS.product, p.ten, "media") + '<div class="body"><h2>' + esc(p.ten) + "</h2><div><b>" + money(p.gia) + '</b></div><a class="btn" href="#shop">Mua ngay</a></div></div>').join("") + "</div></section>" : "") +
    (u ? "" : '<section class="band"><h2>Bắt đầu hành trình của bạn</h2><p>Tạo tài khoản miễn phí để nhận gợi ý gói tập và điểm danh nhận thưởng.</p><div class="acts">' + btn("register", "Đăng ký ngay") + "</div></section>");
}
