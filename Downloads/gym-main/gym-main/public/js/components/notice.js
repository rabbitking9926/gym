"use strict";
/* Thông báo thành công/lỗi và lỗi từng ô nhập */

let flash = null;
const fieldErr = (e, k) => e[k] ? '<div class="err">' + esc(e[k]) + "</div>" : "";
const notify = (t, m) => { flash = { t, m }; render(); };

function flashHtml() {
  const f = flash; flash = null;
  return f ? '<div class="msg ' + f.t + '">' + esc(f.m) + "</div>" : "";
}
