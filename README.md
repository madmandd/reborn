# REBORN — Personal Field Manual

**Hiểu người. Hiểu cuộc chơi. Chọn cách hành động.**

REBORN là sổ tay kiến thức cá nhân về Marketing, Sales, Tâm lý học & Hành vi, Giao tiếp & Đối nhân, và Đàm phán. Mục tiêu là nối khung lý thuyết với tình huống thực tế, ghi lại điều đã thử và đánh giá kết quả.

> REBORN là repository độc lập, không liên quan đến LOSTPROJECT.

## Website

https://madmandd.github.io/reborn/

Chỉ xem website là đã triển khai khi workflow **Deploy REBORN to GitHub Pages** hoàn tất thành công trong tab Actions.

## Nội dung hiện có

- 10 chủ đề: marketing nền tảng, customer insight, kinh tế học hành vi, ảnh hưởng có đạo đức, SPIN Selling, xử lý từ chối, giao tiếp/đối nhân, BATNA, OCEAN và tình huống thực chiến.
- Tìm kiếm nội dung và lọc theo lĩnh vực.
- Nội dung mở rộng theo từng bài, kèm gợi ý tài liệu nền tảng.
- Lộ trình học ba giai đoạn.
- Sổ thực hành lưu bằng localStorage trong trình duyệt hiện tại và xuất được Markdown.
- Thiết kế responsive, không cần framework hoặc bước build.

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000.

## Triển khai GitHub Pages

Workflow tại .github/workflows/pages.yml triển khai tự động mỗi khi có push lên nhánh main.

Nếu Pages chưa được kích hoạt, vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**. Theo dõi kết quả ở tab **Actions**.

## Nguyên tắc biên tập

- Phân biệt dữ kiện, diễn giải và giả thuyết.
- Không xem một mô hình tâm lý là công cụ đọc vị chắc chắn.
- Không trình bày kỹ thuật ảnh hưởng như công thức thao túng.
- Ưu tiên nguồn gốc, giới hạn nghiên cứu và bối cảnh áp dụng.
- Với case bán hàng, ghi lại bằng chứng và kết quả thực tế; không tự tạo số liệu chuyển đổi.

## Dữ liệu thực hành

Ghi chú chỉ lưu trên trình duyệt đang sử dụng. Dữ liệu không tự đồng bộ giữa thiết bị, không được gửi lên GitHub và sẽ mất nếu người dùng xóa dữ liệu trình duyệt. Dùng chức năng **Xuất Markdown** để sao lưu định kỳ. Không lưu thông tin nhạy cảm của người khác.

## Cấu trúc hiện tại

```text
reborn/
├── .github/workflows/pages.yml
├── index.html
└── README.md
```

Giao diện và dữ liệu bài học hiện được đóng gói trong index.html để giữ bản triển khai đầu tiên đơn giản, dễ kiểm tra. Khi thư viện phát triển, có thể tách nội dung sang JSON/Markdown và giao diện sang các module riêng.
