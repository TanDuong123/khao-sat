# Anpha Human Performance Diagnostic

Trang demo tĩnh, không cần build step. URL chính sau khi deploy là:

`https://YOUR-VERCEL-DOMAIN.vercel.app/chan-doan-doanh-nghiep`

## Deploy lên Vercel

1. Đẩy repo `test-iq` lên GitHub.
2. Trong Vercel, chọn **Add New → Project**, import repo này và giữ nguyên Framework Preset là **Other**.
3. Không cần thiết lập Build Command hay Output Directory; nhấn **Deploy**.
4. Sau khi có domain Vercel, kiểm tra URL ở trên trên desktop và mobile.
5. Dùng hướng dẫn trong [WORDPRESS-EMBED.md](WORDPRESS-EMBED.md) để gắn vào trang WordPress của Mắt Bão.

## Lưu dữ liệu vào Google Sheets

Thực hiện theo [google-apps-script/README.md](google-apps-script/README.md), sau đó dán URL Web App `/exec` vào hằng số `GOOGLE_SHEETS_WEB_APP_URL` trong `diagnostic.js` và deploy lại Vercel.
