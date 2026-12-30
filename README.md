# REBORN — Cẩm nang trí tuệ ứng dụng

**Cẩm nang học tập và thực hành về hành vi con người, quan sát, giao tiếp, tư duy chiến lược, đàm phán và an ninh cá nhân.**

Website: https://madmandd.github.io/reborn/

## Định vị

REBORN giúp người học hiểu hành vi, quan sát có kỷ luật, giao tiếp và đàm phán có chiến lược, nhận diện kỹ nghệ xã hội, bảo vệ quyền tự chủ và cải thiện chất lượng quyết định.

Đây không phải bộ sưu tập mẹo thao túng hoặc công thức đọc vị. Nội dung phân biệt nghiên cứu khoa học, khung thực hành, lăng kính diễn giải và kỹ thuật trình diễn.

## Hệ thống học tập

- **Lộ trình cốt lõi:** sáu giai đoạn, 30 bài học.
- **Chuyên đề tự chọn:** ứng dụng thương mại và nghệ thuật trình diễn (Mentalism), tổng cộng sáu bài.
- **Thư viện bài học:** tìm theo tên, thuật ngữ hoặc chuyên ngành.
- **Thực hành tình huống:** kết hợp các kỹ năng trong bối cảnh cụ thể.
- **Nhật ký thực địa:** lưu dữ kiện, giả thuyết, hành động và kết quả trên trình duyệt hiện tại.

Chi tiết: [Hệ thống học tập v2.1](docs/LEARNING-SYSTEM-v2.md).

## Chuẩn biên tập

- Tiếng Việt là ngôn ngữ chính; thuật ngữ tiếng Anh được giữ trong ngoặc khi cần thiết.
- Mỗi bài có chuyên ngành, tiểu lĩnh vực, cấp độ, kiến thức cần học trước và năng lực đầu ra.
- Dùng ít nhất ba nguồn có thẩm quyền khi có thể cho các bài nghiên cứu chuyên sâu; nguồn phải hỗ trợ đúng tuyên bố.
- Không suy đoán nói dối, ý định hoặc tính cách từ một cử chỉ, nét mặt hay thay đổi giọng nói.
- Kỹ nghệ xã hội tập trung vào nhận diện, xác minh và phòng vệ; mô phỏng tấn công phải có ủy quyền.
- Đọc nguội và Mentalism phải được phân biệt với khoa học đánh giá con người và có giới hạn rõ về đồng thuận.

## Cấu trúc

- `index.html`: khung giao diện.
- `css/styles.css`: giao diện và thiết kế thích ứng.
- `js/app.js`: tìm kiếm, lọc chuyên ngành, lộ trình, tình huống, thuật ngữ, bài đã lưu và nhật ký.
- `data/skills.json`: thư viện bài học.
- `data/scenarios.json`: tình huống thực hành.
- `docs/LEARNING-SYSTEM-v2.md`: phân bổ lộ trình và cấu trúc bài học.
- `docs/DOMAIN-TAXONOMY-v2.md`: hệ thống chuyên ngành.
- `docs/KNOWLEDGE-ARCHITECTURE.md`: kiến trúc liên kết tri thức.
- `docs/RESEARCH-STANDARDS.md`: tiêu chuẩn nghiên cứu và kiểm chứng.
- `docs/OPERATING-MANUAL.md`: quy tắc sử dụng.

## Chạy trên máy cá nhân

Chạy `python3 -m http.server 8000`, sau đó mở http://localhost:8000.

Ghi chú và bài đã lưu nằm trong bộ nhớ cục bộ của trình duyệt hiện tại; không tự đồng bộ giữa thiết bị và không gửi lên GitHub. Có thể xuất nhật ký thành tệp Markdown.
