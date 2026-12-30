# REBORN — Cẩm nang trí tuệ ứng dụng

Website: https://madmandd.github.io/reborn/

## Các route

- / — Trang chủ và cổng điều hướng.
- /learning/ — Lộ trình cốt lõi: 6 giai đoạn, 30 bài học.
- /specializations/ — Hai chuyên đề tự chọn.
- /library/ — Thư viện 36 bài học; ?skill=<skill-id> mở trực tiếp bài, ?saved=1 lọc bài đã lưu.
- /field-lab/ — Tám tình huống thực hành.
- /field-notes/ — Nhật ký thực địa lưu cục bộ.
- /research/ — Nguồn nghiên cứu và nguyên tắc kiểm chứng.

## Kiến trúc

Website tĩnh nhiều trang trên GitHub Pages. Mỗi route là một thư mục có index.html. Hệ thống giao diện dùng chung nằm trong css/styles.css, logic tương tác dùng chung trong js/app.js, dữ liệu được lưu trong data/.

Ứng dụng chỉ khởi tạo module tương ứng với các thành phần có mặt trên route. Dấu trang và nhật ký dùng localStorage của trình duyệt.

## Chuyển động

Có hiệu ứng mở trang, hiện dần khi cuộn và tương tác hover có kiểm soát. Hệ thống tôn trọng prefers-reduced-motion; không có cuộn cưỡng bức hay chỉ số tiến độ giả.

## Nguồn ảnh

Xem docs/IMAGE-CREDITS.md.

## Triển khai

GitHub Pages xuất bản thư mục gốc qua .github/workflows/pages.yml.