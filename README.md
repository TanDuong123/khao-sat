# Anpha Human Performance Diagnostic

## Khảo sát vận hành doanh nghiệp

- Trang bình chọn trên Vercel có đường dẫn `/khao-sat`. Mỗi phiếu chọn 1 hoặc 2 vấn đề. Biểu đồ hiển thị số lượt chọn và tỷ lệ theo tổng số người bình chọn.
- Kết nối Neon Postgres với dự án trong [Vercel Marketplace](https://vercel.com/marketplace/neon), hoặc dùng PostgreSQL trên Render với URL kết nối **External**.
- Mở trình chạy SQL của database và chạy [database/poll.sql](database/poll.sql) một lần để tạo bảng. Nếu dùng các database riêng cho Production và Preview, chạy tệp SQL trên từng database.
- Xác nhận biến môi trường `DATABASE_URL` của dự án Vercel trỏ đến database đã tạo bảng. Dùng URL kết nối có TLS, ưu tiên URL có pooling nếu nhà cung cấp hỗ trợ. Giữ URL trong phần cấu hình máy chủ của Vercel.
- Deploy lại rồi mở `/khao-sat`. API `/api/poll` lưu phiếu vào PostgreSQL và trả tổng số người bình chọn cùng số lượt chọn của từng vấn đề. Website cập nhật biểu đồ ngay sau khi gửi phiếu hoặc bấm **Làm mới**.
- Mở `/khao-sat?demo=1` trên Vercel hoặc `khao-sat.html?demo=1` qua máy chủ tĩnh ở máy cá nhân để xem thử. Phiếu thử chỉ lưu trên trình duyệt. Khảo sát ghi nhận một phiếu trên mỗi hồ sơ trình duyệt, dựa vào bộ nhớ cục bộ.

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
