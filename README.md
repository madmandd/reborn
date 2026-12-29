# REBORN — Personal Field Manual

**Hiểu người. Hiểu cuộc chơi. Chọn cách hành động.**

REBORN là thư viện kiến thức cá nhân về Marketing, Sales, Tâm lý học & Hành vi, Giao tiếp & Đối nhân, và Đàm phán. Nội dung nối khung lý thuyết với tình huống thực tế, có nguồn tham khảo và bài tập ứng dụng.

> REBORN là repository độc lập, không liên quan đến LOSTPROJECT.

## Website

Sau khi GitHub Actions hoàn tất triển khai, website sẽ có tại: https://madmandd.github.io/reborn/

## Nội dung V1

- Trang thư viện có tìm kiếm và lọc theo lĩnh vực.
- 10 bài nền tảng / ứng dụng / thực chiến.
- Nguồn tham khảo được gắn theo từng bài.
- Lộ trình học theo các giai đoạn.
- Sổ thực hành lưu cục bộ trong trình duyệt (`localStorage`), có thể xuất Markdown.
- Thiết kế responsive, không cần framework hoặc bước build.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000 trong trình duyệt.

## Triển khai GitHub Pages

Repository sử dụng workflow tại `.github/workflows/pages.yml` để triển khai tự động khi có push lên nhánh `main`.

Trong GitHub, mở **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions** nếu Pages chưa được cấu hình. Theo dõi lần chạy tại tab **Actions**; chỉ coi website đã live sau khi workflow deploy thành công.

## Bổ sung bài viết

Bài viết nằm trong `data/articles.json`; nguồn tham khảo nằm trong `data/sources.json`.

Mỗi bài dùng các khối nội dung có kiểu: `paragraph`, `heading`, `list`, `steps`, `callout`, `example`, `practice`, `note`, `table`. Mỗi bài nên có `sourceIds`, `related`, tag và bài tập. Dùng `id` chữ thường, không dấu, nối bằng dấu gạch ngang.

## Sổ thực hành và dữ liệu cá nhân

Sổ thực hành lưu tại `localStorage` trên trình duyệt đang dùng, không tự đồng bộ giữa thiết bị và không gửi lên GitHub. Người dùng có thể xuất thành file Markdown để tự lưu trữ. Tránh lưu thông tin cá nhân nhạy cảm của người khác.

## Tiêu chuẩn biên tập

Xem `docs/RESEARCH-STANDARDS.md` và `docs/KNOWLEDGE-MAP.md`. Nội dung phân biệt dữ kiện, suy luận và kỹ thuật ứng dụng; không coi khung tâm lý hay chiến thuật bán hàng là công thức chắc chắn.

## Cấu trúc

```text
reborn/
├── .github/workflows/pages.yml
├── assets/favicon.svg
├── css/styles.css
├── data/articles.json
├── data/sources.json
├── docs/
│   ├── KNOWLEDGE-MAP.md
│   ├── RESEARCH-STANDARDS.md
│   └── reading-map.html
├── js/
│   ├── app.js
│   ├── article.js
│   └── practice.js
├── article.html
├── index.html
├── practice.html
└── README.md
```
