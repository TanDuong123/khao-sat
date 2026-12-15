# Anpha Human Performance Diagnostic

## Khảo sát vận hành doanh nghiệp

- Người tham gia vào `/khao-sat` để chọn 1 hoặc 2 vấn đề và gửi phiếu.
- Người quản trị vào `/ket-qua-khao-sat`, nhập mã quản trị và bấm **Làm mới** để đọc số liệu mới nhất. Biểu đồ hiển thị số người đã chọn từng vấn đề.
- Sau khi mở kết quả, nút **Xóa dữ liệu** xóa vĩnh viễn toàn bộ phiếu trong database khi quản trị viên xác nhận. Thao tác này không đặt lại trạng thái đã bình chọn trên trình duyệt của người tham gia.
- Kết nối Neon Postgres với dự án trong [Vercel Marketplace](https://vercel.com/marketplace/neon), hoặc dùng PostgreSQL trên Render với URL kết nối **External**.
- Mở trình chạy SQL của database và chạy [database/poll.sql](database/poll.sql) một lần để tạo bảng. Nếu dùng các database riêng cho Production và Preview, chạy tệp SQL trên từng database.
- Xác nhận biến môi trường `DATABASE_URL` của dự án Vercel trỏ đến database đã tạo bảng. Dùng URL kết nối có TLS, ưu tiên URL có pooling nếu nhà cung cấp hỗ trợ. Giữ URL trong phần cấu hình máy chủ của Vercel.
- Thêm biến máy chủ `POLL_ADMIN_PASSWORD` trong Vercel và deploy lại. Dùng một mã ngẫu nhiên dài, ví dụ mã tạo từ `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`. Trang kết quả dùng mã này để truy cập API. [Hướng dẫn biến môi trường Vercel](https://vercel.com/docs/environment-variables/managing-environment-variables)
- `POST /api/poll` lưu phiếu vào PostgreSQL và xác nhận đã nhận phiếu. `GET /api/poll` yêu cầu mã quản trị và đọc số liệu hiện tại. Bấm **Làm mới** chỉ đọc lại số liệu.
- Để thử, mở `khao-sat.html?demo=1` và `ket-qua-khao-sat.html?demo=1` qua cùng một máy chủ tĩnh và trong cùng hồ sơ trình duyệt. Phiếu thử lưu cục bộ. Khảo sát ghi nhận một phiếu trên mỗi hồ sơ trình duyệt, dựa vào bộ nhớ cục bộ.

Trang demo tĩnh, không cần build step. URL chính sau khi deploy là:

`https://YOUR-VERCEL-DOMAIN.vercel.app/chan-doan-doanh-nghiep`

## Deploy lên Vercel

1. Đẩy repo `test-iq` lên GitHub.
2. Trong Vercel, chọn **Add New → Project**, import repo này và giữ nguyên Framework Preset là **Other**.
3. Không cần thiết lập Build Command hay Output Directory; nhấn **Deploy**.
4. Sau khi có domain Vercel, kiểm tra URL ở trên trên desktop và mobile.
5. Dùng hướng dẫn trong [WORDPRESS-EMBED.md](WORDPRESS-EMBED.md) để gắn vào trang WordPress của Mắt Bão.

## Lưu dữ liệu bài chẩn đoán vào Google Sheets

Thực hiện theo [google-apps-script/README.md](google-apps-script/README.md), sau đó dán URL Web App `/exec` vào hằng số `GOOGLE_SHEETS_WEB_APP_URL` trong `diagnostic.js` và deploy lại Vercel.
