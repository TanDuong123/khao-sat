# Gắn bài chẩn đoán vào WordPress/Mắt Bão

Sau khi deploy Vercel, thay `https://YOUR-VERCEL-DOMAIN.vercel.app` bằng domain thực tế.

## Cách khuyến nghị: nút mở bài test toàn màn hình

Trong WordPress, thêm block **Custom HTML** và dán:

```html
<a href="https://YOUR-VERCEL-DOMAIN.vercel.app/chan-doan-doanh-nghiep"
   target="_blank" rel="noopener"
   style="display:inline-block;padding:14px 24px;border-radius:999px;background:#1a5fa8;color:#fff;font-weight:700;text-decoration:none">
  Làm bài chẩn đoán miễn phí →
</a>
```

Đây là phương án nên dùng: bài test có không gian riêng, tránh xung đột CSS/JavaScript của WordPress và tốt hơn trên mobile.

## Cách nhúng trực tiếp vào một trang WordPress

Tạo trang mới, ví dụ `/chan-doan-doanh-nghiep/`, thêm block **Custom HTML** rồi dán:

```html
<div style="width:100%;overflow:hidden;border-radius:16px">
  <iframe
    src="https://YOUR-VERCEL-DOMAIN.vercel.app/chan-doan-doanh-nghiep"
    title="Chẩn đoán Human Performance"
    loading="eager"
    style="display:block;width:100%;height:100svh;min-height:720px;border:0">
  </iframe>
</div>
```

`vercel.json` chỉ cho phép nhúng từ `anpha-co.vn` và `www.anpha-co.vn`. Nếu WordPress đang dùng domain khác, thêm chính xác domain đó vào `frame-ancestors` rồi deploy lại Vercel.
