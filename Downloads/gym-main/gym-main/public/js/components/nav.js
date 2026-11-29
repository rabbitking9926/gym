"use strict";
/* Thanh điều hướng: menu hội viên, menu Admin, đăng nhập/đăng ký, đăng xuất */

const MEMBER_NAV = [["profile", "Hồ sơ"], ["plans", "Gói tập"], ["shop", "Cửa hàng"], ["cart", "Giỏ hàng"], ["orders", "Đơn hàng"], ["checkin", "Điểm danh"]];

function renderNav() {
  const u = currentUser();
  const cur = (location.hash || "#").slice(1);
  const a = (h, t, c = "") => '<a href="#' + h + '" class="' + c + (cur === h || (h === "admin" && cur.startsWith("admin")) ? " on" : "") + '">' + t + "</a>";
  const n = u ? (db.carts[u.id] || []).reduce((s, c) => s + c.qty, 0) : 0;
  $("#nav").innerHTML = '<a class="brand" href="#">' + img(ASSETS.logo, BRAND.ten, "logo") + (BRAND.hienTen ? "<span>" + esc(BRAND.ten) + "</span>" : "") + "</a>" +
    '<div class="links">' + (u
      ? (u.vai_tro === "Admin" ? a("admin", "Quản trị") : MEMBER_NAV.map(([h, t]) => a(h, h === "cart" && n ? t + " (" + n + ")" : t)).join("")) + '<button id="logout">Đăng xuất</button>'
      : a("login", "Đăng nhập") + a("register", "Đăng ký", "cta")) + "</div>";
  const lo = $("#logout");
  if (lo) lo.onclick = async () => { await call("POST", "/logout"); await refresh(); flash = { t: "success", m: "Đã đăng xuất." }; go("login"); render(); };
}
