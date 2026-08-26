# Kết nối Google Sheets

1. Tạo một Google Sheet mới và sao chép **Spreadsheet ID** trong URL (đoạn nằm giữa `/d/` và `/edit`).
2. Chọn **Extensions → Apps Script**, thay toàn bộ mã mặc định bằng nội dung trong `Code.gs`.
3. Thay `THAY_BANG_ID_GOOGLE_SHEET` bằng Spreadsheet ID vừa sao chép, rồi bấm Save.
4. Chọn **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Sao chép URL kết thúc bằng `/exec`, dán vào `GOOGLE_SHEETS_WEB_APP_URL` tại đầu file `assets/js/diagnostic.js`.
6. Deploy lại mỗi khi sửa `Code.gs` và thay URL nếu Google tạo deployment mới.

Sheet sẽ tự tạo tab `Diagnostic responses` và hàng tiêu đề khi nhận phản hồi đầu tiên.

> Lưu ý: URL Web App là endpoint công khai để khách hàng gửi form. Chỉ chia sẻ Google Sheet cho những người cần xem dữ liệu và không đưa ID Sheet vào website.
