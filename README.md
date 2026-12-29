# REBORN — Personal Field Manual

**Hiểu người. Hiểu cuộc chơi. Chọn cách hành động.**

REBORN là hệ thống kiến thức liên kết về Marketing, Sales, Tâm lý học & Hành vi, Cảm xúc và tín hiệu phi ngôn ngữ, Giao tiếp, Đàm phán, Khác biệt cá nhân và Chiến lược.

> REBORN là repository độc lập, không liên quan đến LOSTPROJECT.

## Website

https://madmandd.github.io/reborn/

## Tư duy tổ chức

Không xem các lĩnh vực là những ngăn kiến thức biệt lập. REBORN nối chúng thành chuỗi tương tác: **bối cảnh và lợi ích → nhu cầu và động cơ → nhận thức và đánh giá → cảm xúc → tín hiệu quan sát được → giao tiếp và ảnh hưởng → quyết định và hành vi → kết quả và phản hồi**.

Đây là mô hình tư duy có vòng lặp, không phải quy luật dự đoán máy móc. Mỗi chủ đề mới phải được gắn vào lớp cơ chế phù hợp, kết nối với chủ đề lân cận, kèm giới hạn và bằng chứng.

Chi tiết: [Knowledge Architecture](docs/KNOWLEDGE-ARCHITECTURE.md) · [Research & Editorial Standards](docs/RESEARCH-STANDARDS.md).

## Nội dung hiện có

- Marketing và nghiên cứu insight khách hàng.
- Kinh tế học hành vi, thiên kiến và ảnh hưởng có đạo đức.
- Sales tư vấn, SPIN, xử lý từ chối.
- Giao tiếp, lắng nghe, ranh giới và đàm phán BATNA.
- OCEAN / Big Five và giới hạn của việc suy luận tính cách.
- Paul Ekman, microexpressions, FACS và giới hạn khi diễn giải tín hiệu khuôn mặt.
- Case thực tế: bán xe cũ, lốp và dịch vụ chăm sóc xe.
- Sổ thực hành lưu cục bộ và xuất Markdown.

## Microexpressions: nguyên tắc quan trọng

Microexpressions được đặt tại giao điểm giữa cảm xúc, biểu hiện khuôn mặt và nhận thức xã hội. Đây không phải công cụ tự đủ để phát hiện nói dối. Một biểu hiện có thể gợi ý cần hỏi thêm, nhưng không tự xác định nguyên nhân, ý định hay sự thật. Đọc thêm trong [RB–011 trên trang chủ](https://madmandd.github.io/reborn/#library) và [Research Standards](docs/RESEARCH-STANDARDS.md).

## Chạy thử trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000.

## Triển khai GitHub Pages

Workflow tại `.github/workflows/pages.yml` triển khai tự động mỗi khi có push lên nhánh `main`. Theo dõi kết quả tại tab Actions. Nếu Pages chưa được cấu hình, vào Settings → Pages → Build and deployment → Source và chọn GitHub Actions.

## Ghi chú và dữ liệu cá nhân

Sổ thực hành lưu bằng `localStorage` trong trình duyệt hiện tại. Dữ liệu không tự đồng bộ giữa thiết bị và không được gửi lên GitHub. Dùng chức năng xuất Markdown để sao lưu. Không lưu thông tin nhạy cảm của người khác.

## Biên tập và mở rộng

- Không gộp dữ kiện, diễn giải và giả thuyết vào cùng một kết luận.
- Không dùng một tín hiệu phi ngôn ngữ để kết luận nói dối hoặc suy đoán ý định.
- Không xem OCEAN hay bất kỳ mô hình tính cách nào là nhãn cố định.
- Nối bài mới với các khái niệm liên quan và ghi rõ điều bài đó không thể chứng minh.
- Ưu tiên nghiên cứu gốc, tổng quan hệ thống, meta-analysis và tài liệu chuyên môn có phương pháp.
