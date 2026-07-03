# Huyên Thọ — Web tra cứu BVTV cho nhân viên bán hàng

Web đọc trực tiếp dữ liệu từ Notion (Sản Phẩm, Quy Trình Cty, Mục Quy Trình, Giai Đoạn Cây Trồng) để nhân viên tra cứu thông tin sản phẩm và quy trình sử dụng theo cây trồng. Khi bạn cập nhật Notion, web tự làm mới sau tối đa 5 phút.

## 1. Tạo Notion Integration (chỉ làm 1 lần)

1. Vào https://www.notion.so/my-integrations → **New integration**.
2. Đặt tên (vd: "Web Huyên Thọ") → chọn đúng workspace của bạn → **Submit**.
3. Ở tab **Secrets**, copy **Internal Integration Secret** (dạng `secret_xxx` hoặc `ntn_xxx`) — đây là giá trị cho `NOTION_TOKEN`.

## 2. Chia sẻ 4 database cho integration

Mở lần lượt 4 database sau trong Notion, mỗi database bấm **···** (góc trên phải) → **Connections** → chọn integration vừa tạo ở bước 1:

- **Sản Phẩm**
- **Quy Trình Cty**
- **Mục Quy Trình**
- **Giai Đoạn Cây Trồng**

> Chỉ cần share đúng 4 database này — không cần share cả trang `🌾 WebHuyenTho`.

## 3. Cấu hình biến môi trường

```bash
cp .env.local.example .env.local
```

Mở `.env.local`, dán `NOTION_TOKEN` vừa copy, và đặt `INTERNAL_ACCESS_PASSWORD` là mật khẩu bạn muốn dùng chung cho khu vực nội bộ (`/noi-bo`). 4 dòng `NOTION_DS_*` đã điền sẵn theo đúng workspace hiện tại, không cần đổi trừ khi bạn tạo database mới.

## 4. Chạy thử

```bash
npm install
npm run dev
```

Mở http://localhost:3000 — kiểm tra:

- `/san-pham` — danh sách & lọc sản phẩm (public)
- `/quy-trinh/lua`, `/quy-trinh/sau-rieng`, `/quy-trinh/xoai` — quy trình theo giai đoạn (public)
- `/noi-bo` — quy trình theo công ty, cần đăng nhập bằng `INTERNAL_ACCESS_PASSWORD`

## 5. Deploy lên Vercel

1. Đẩy code lên GitHub (repo riêng hoặc trong tổ chức của bạn).
2. Vào https://vercel.com/new → import repo này.
3. Ở bước cấu hình, thêm đúng các biến môi trường trong `.env.local` (KHÔNG commit file `.env.local` lên Git).
4. Deploy — Vercel sẽ tự build và cấp domain `*.vercel.app`, có thể gắn domain riêng sau.

## Ghi chú

- Dữ liệu chỉ đọc (read-only) từ Notion — sửa nội dung vẫn làm trực tiếp trong Notion như bình thường.
- Trang `/noi-bo` dùng 1 mật khẩu dùng chung, chưa có tài khoản riêng từng nhân viên — phù hợp với quy mô đội bán hàng nhỏ.
- Ảnh sản phẩm lấy trực tiếp từ Notion (URL có thời hạn ~1 giờ); trang tự làm mới mỗi 5 phút nên ảnh luôn hiển thị được.
