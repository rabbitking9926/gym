# Luồng hoạt động

Mỗi thao tác của người dùng đi qua các lớp theo thứ tự dưới đây. Mỗi lớp có một thư mục riêng.

```mermaid
flowchart LR
  A["Giao diện<br/>public/js/features, pages"] --> B["api/client.js<br/>call(), act()"]
  B --> C["server/app.js<br/>middleware/auth: loadUser"]
  C --> D["server/routes/*"]
  D --> E["server/logic/*<br/>luật, kiểm tra dữ liệu"]
  E --> F["server/database/models<br/>MongoDB"]
  F --> G["GET /api/state"]
  G --> H["render() vẽ lại giao diện"]
```

## Vì sao chạy như vậy
1. Nút, form trong giao diện có `data-act` / `data-form` / `data-change`. `core/app.js` tra bảng `ACT`, `FORM`, `CHG` để gọi đúng hàm.
2. Hàm đó gọi `act()` trong `api/client.js`: gửi API, tải lại `GET /api/state`, báo kết quả, rồi `render()`.
3. Máy chủ chạy `loadUser` (đọc cookie JWT, lấy vai trò từ database), qua `requireLogin` hoặc `requireAdmin`, rồi vào route.
4. Route chỉ điều phối. Luật tính toán và kiểm tra dữ liệu nằm trong `logic/`, việc đọc ghi dữ liệu dùng `database/models`.
5. Giá, tồn kho, giảm giá, EXP đều do máy chủ tính, nên giao diện không thể tự đặt.
