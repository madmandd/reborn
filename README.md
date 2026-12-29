# REBORN — Personal Field Manual

**Hiểu cuộc chơi. Đọc tình huống. Giữ quyền lựa chọn.**

REBORN là cẩm nang năng lực cá nhân liên kết các kỹ năng về đàm phán, quan sát con người, microexpressions/FACS, cold reading/mentalism, giao tiếp, ảnh hưởng, human security/social engineering defense, marketing, sales, chiến lược và tự chủ.

Website: https://madmandd.github.io/reborn/

## Cách tổ chức

Không dùng danh sách môn học biệt lập. Nội dung được nối theo cơ chế: **Bối cảnh & lợi ích → nhu cầu & động cơ → nhận thức → cảm xúc → tín hiệu quan sát → tương tác → quyết định & hành vi → kết quả & phản hồi.**

## Thư viện

- Negotiation: BATNA, ZOPA, chuẩn bị, tactical empathy, calibrated questions, anchoring, nhượng bộ có điều kiện, MESO, tiêu chí khách quan và phòng vệ hardball.
- Human reading: body language, baseline/clusters, microexpressions/FACS, giọng nói, cold reading, Barnum/Forer effect, mentalism và OCEAN.
- Communication & influence: active listening, rapport, influence principles, framing/rhetoric, xung đột và ranh giới.
- Human Security: social engineering, elicitation awareness, OSINT self-audit, xác minh độc lập và ứng phó sự cố.
- Marketing & Sales: customer discovery, JTBD, SPIN, objection handling, STP và định vị.
- Strategy: human nature, power mapping và game theory.
- Self-mastery: emotion regulation, cognitive bias và decision journal.

## Ethical and security boundaries

Human hacking được tổ chức theo hướng hiểu threat model, nhận diện lạm dụng niềm tin, tự kiểm toán và phòng vệ. Mọi mô phỏng red-team cần có ủy quyền, phạm vi và quy tắc rõ ràng. Không dùng REBORN để thu thập trái phép thông tin xác thực, xâm nhập, lừa đảo hoặc doxxing.

Cold reading và mentalism phân biệt rõ biểu diễn có đồng thuận với hành vi giả mạo năng lực để trục lợi. Tín hiệu khuôn mặt và body language là dữ liệu cần kiểm tra, không phải máy phát hiện nói dối.

## Chạy local

Chạy lệnh `python3 -m http.server 8000`, sau đó mở http://localhost:8000.

## Cấu trúc

- `index.html`: khung giao diện.
- `css/styles.css`: giao diện responsive.
- `js/app.js`: tìm kiếm, lọc, playbooks, bookmark và field notes.
- `data/skills.json`: thư viện kỹ năng.
- `data/scenarios.json`: playbook theo tình huống.
- `docs/KNOWLEDGE-ARCHITECTURE.md`: mô hình liên kết.
- `docs/RESEARCH-STANDARDS.md`: chuẩn biên tập và kiểm chứng.
- `docs/OPERATING-MANUAL.md`: quy tắc sử dụng.
- `docs/TACTICAL-PLAYBOOK.md`: chỉ mục xử lý tình huống.

Ghi chú lưu cục bộ trong trình duyệt bằng localStorage; không tự đồng bộ thiết bị và không gửi lên GitHub. Dùng chức năng xuất Markdown để sao lưu.