# Gym & TPBS – Node.js + Express + MongoDB

Web phòng gym kèm cửa hàng thực phẩm bổ sung: đăng ký/đăng nhập, hồ sơ + BMI, 3 gói tập gợi ý theo BMI, cửa hàng, điểm danh nhận EXP, huy hiệu giảm giá (tối đa 30% gói tập).
Giao diện nền trắng chữ cam, ảnh và logo để trong `public/assets/`.

## Chạy
Cần Node.js 18+ và MongoDB (cài local hoặc dùng MongoDB Atlas).
```bash
npm install
cp .env.example .env        # chỉnh MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm start                   # http://localhost:3000
npm test                    # cần MongoDB đang chạy; test dùng database riêng rồi xóa đi
```
Lần chạy đầu tự tạo: cấu hình thưởng, tài khoản Admin (theo `.env`), 3 gói tập, 4 sản phẩm, 3 huy hiệu.
Nếu database cũ đã có gói thứ 4, vào trang Quản trị > Gói tập để ẩn gói đó.

## Cấu trúc thư mục
```
server/                         MÁY CHỦ
  index.js                      điểm khởi động: kết nối MongoDB, seed, mở cổng
  app.js                        tạo Express: middleware chung + routes + file giao diện
  config/                       đọc .env (cổng, MongoDB, JWT, tài khoản Admin)
  routes/                       API, mỗi file một nhóm chức năng
    index.js                    gắn tất cả route, nơi duy nhất quyết định route nào cần đăng nhập
    auth.js  state.js  profile.js  plans.js  shop.js  checkin.js  admin.js
  logic/                        LUẬT NGHIỆP VỤ (không đụng database, dễ test)
    time.js                     ngày giờ UTC+7
    validate.js                 kiểm tra email, số điện thoại, gói, sản phẩm, huy hiệu
    bmi.js                      chiều cao, cân nặng, BMI
    rewards.js                  EXP, huy hiệu, giảm giá
  database/
    models/                     mỗi collection một file (user, plan, subscription, product, order, ...)
    seed.js                     dữ liệu khởi tạo
  middleware/                   auth.js (đăng nhập, phân quyền), security.js, error.js
  utils/                        http.js (wrap, validId), serialize.js (document -> JSON)

public/                         GIAO DIỆN
  index.html                    khung trang, nạp CSS và JS theo thứ tự
  assets/                       ảnh và logo (xem assets/README.md)
  css/                          base, layout, components, home, responsive
  js/
    config/assets.js            đường dẫn ảnh, tên thương hiệu, chữ trang chủ
    core/                       utils.js, session.js (người dùng hiện tại), app.js (điều hướng, khởi động)
    api/client.js               gọi máy chủ: call(), act(), refresh()
    components/                 nav.js (thanh menu), notice.js (thông báo)
    pages/home.js               trang chủ
    features/                   auth, profile, bmi, plans, shop, checkin
    admin/admin.js              trang quản trị

test/api.test.js                kiểm thử API với MongoDB thật
docs/luong-hoat-dong.md         sơ đồ hoạt động
```

## Muốn sửa gì thì mở file nào
| Việc cần làm | Giao diện (`public/js/`) | Máy chủ (`server/`) |
|---|---|---|
| Đăng ký, đăng nhập | `features/auth.js` | `routes/auth.js`, `middleware/auth.js` |
| Hồ sơ, BMI | `features/profile.js`, `features/bmi.js` | `routes/profile.js`, `logic/bmi.js` |
| Gói tập | `features/plans.js` | `routes/plans.js`, `database/models/plan.js` |
| Cửa hàng, giỏ, đơn | `features/shop.js` | `routes/shop.js`, `database/models/product.js`, `order.js` |
| Điểm danh, EXP, huy hiệu | `features/checkin.js` | `routes/checkin.js`, `logic/rewards.js` |
| Quản trị | `admin/admin.js` | `routes/admin.js` |
| Luật kiểm tra dữ liệu | không | `logic/validate.js` |
| Thanh menu | `components/nav.js` | không |
| Trang chủ, ảnh, logo | `pages/home.js`, `config/assets.js` | không |
| Màu sắc, kích thước | `css/base.css` (biến ở đầu file) | không |
| Gọi API, xử lý lỗi gọi API | `api/client.js` | `middleware/error.js` |
| Dữ liệu mẫu | không | `database/seed.js` |

## API chính
| Phương thức | Đường dẫn | Quyền |
|---|---|---|
| POST | `/api/register`, `/api/login`, `/api/logout` | công khai |
| GET | `/api/state` | dữ liệu theo vai trò (hội viên chỉ thấy của mình) |
| PUT | `/api/profile` | đăng nhập |
| POST | `/api/plans/subscribe` `{id, use}` | đăng nhập |
| POST | `/api/cart/add`, `/api/cart/set`, `/api/checkout`, `/api/orders/:id/cancel` | đăng nhập |
| POST | `/api/checkin` | đăng nhập |
| POST/PUT/DELETE | `/api/admin/:kind` (plans, products, badges), `/api/admin/orders/:id/status`, `/api/admin/config` | Admin |

## Những điểm đáng chú ý
- **Mật khẩu**: bcrypt. **Đăng nhập**: JWT trong cookie httpOnly (SameSite=Lax), vai trò đọc lại từ database mỗi request.
- **Giá, tồn kho, giảm giá, EXP** đều do máy chủ tính; giao diện không thể tự đặt.
- **Chống lỗi đồng thời**: trừ kho bằng `findOneAndUpdate` có điều kiện `ton >= qty`; index unique `(user, date)` cho điểm danh 1 lần/ngày; index unique một gói `Active` mỗi hội viên.
- Chặn NoSQL injection (chỉ nhận chuỗi ở email/mật khẩu), giới hạn đăng nhập sai 10 lần/15 phút (bộ nhớ tiến trình).
- Ngày điểm danh và hạn gói tính theo giờ Việt Nam (UTC+7) trong `server/logic/time.js`.
- Chạy sau HTTPS thì đặt `COOKIE_SECURE=true`.
- Chưa có: thanh toán thật (chỉ mô phỏng), quên mật khẩu, phân trang, upload ảnh sản phẩm.
