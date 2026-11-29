"use strict";
/* Phiên đăng nhập hiện tại và chuyển trang */

const currentUser = () => db.users.find((u) => u.id === db.session) || null;
const go = (h) => { location.hash = h; };
