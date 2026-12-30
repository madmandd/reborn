# REBORN — Sổ tay phòng vệ giao dịch

Website: https://madmandd.github.io/reborn/

## Phạm vi nội dung

REBORN tập trung vào **một chủ đề nghiên cứu duy nhất**: phòng vệ trước giả mạo nhà cung cấp hoặc chiếm quyền tài khoản đối tác để yêu cầu đổi tài khoản thụ hưởng và chuyển hướng thanh toán.

Đây không phải bộ sưu tập kỹ năng rời rạc. Năm bài học, lộ trình, tình huống diễn tập, nhật ký và hồ sơ nghiên cứu đều phục vụ cùng một quy trình.

## Các trang

- / — Trang chủ, giới thiệu vấn đề và công cụ học tập.
- /learning/ — Lộ trình năm bài học theo chuỗi xử lý.
- /specializations/ — Hồ sơ chuyên sâu về một tình huống giao dịch.
- /library/ — Năm bài học trụ cột, có tìm kiếm và lưu bài.
- /field-lab/ — Một tình huống mô phỏng tổng hợp có checklist xử lý.
- /field-notes/ — Nhật ký xác minh, lưu cục bộ trên trình duyệt.
- /research/ — Hồ sơ nghiên cứu, phân tích thủ đoạn, quy trình kiểm soát và nguồn tham khảo.

## Dữ liệu

- data/skills.json: năm bài học đang được sử dụng trên website.
- data/skills-archive.json: các bài cũ được lưu lại để không mất nội dung đã xây dựng, nhưng không hiển thị trong phạm vi hiện tại.
- data/scenarios.json: một tình huống diễn tập duy nhất.

## Nguyên tắc biên soạn

- Dùng tiếng Việt làm ngôn ngữ chính; giữ thuật ngữ viết tắt cần thiết và giải nghĩa ở lần xuất hiện đầu.
- Phân biệt cảnh báo chính thức, mô hình rủi ro và tình huống mô phỏng.
- Không xem nét mặt, giọng nói hay sự tự tin là công cụ phát hiện nói dối.
- Ưu tiên xác minh độc lập, phân tách nhiệm vụ, bảo toàn chứng cứ và giảm thiệt hại.
- Chỉ mô phỏng trong phạm vi được phép; nội dung tập trung vào phòng vệ.

## Nguồn trọng tâm

- Bộ Công an — Công an Lạng Sơn, cảnh báo giao dịch điện tử của doanh nghiệp, 13/10/2026.
- FBI — Business Email Compromise.
- FinCEN — Advisory FIN-2016-A003, 06/09/2016.
- NIST — SP 800-61 Revision 3, 04/2025.
- FBI IC3 — Business Email Compromise, PSA 170504.

## Kiến trúc và triển khai

Website tĩnh nhiều trang trên GitHub Pages. Giao diện dùng chung ở css/styles.css, logic tương tác ở js/app.js, dữ liệu ở data/. Dấu trang và nhật ký dùng localStorage của trình duyệt.

Hiệu ứng cuộn tôn trọng prefers-reduced-motion.
