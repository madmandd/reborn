# REBORN — Connected Knowledge Architecture v2.0

## Định vị

REBORN là cẩm nang **Applied Human Intelligence & Strategic Interaction** — khoa học hành vi ứng dụng, quan sát con người, giao tiếp, ảnh hưởng, đàm phán, an ninh con người và tư duy chiến lược.

Kiến trúc có sáu domain cốt lõi và hai nhánh chuyên biệt; khi học, các domain tương thích được gom thành năm cụm năng lực cốt lõi và hai nhánh chuyên biệt. Chi tiết nằm trong [LEARNING-SYSTEM-v2.md](LEARNING-SYSTEM-v2.md) và [DOMAIN-TAXONOMY-v2.md](DOMAIN-TAXONOMY-v2.md).

## Mô hình năng lực

1. **Behavioral Science — Khoa học hành vi:** hiểu nhận thức, thiên kiến, cảm xúc và khác biệt cá nhân.
2. **Behavioral Observation — Quan sát hành vi:** ghi nhận tín hiệu bằng mô tả trung tính, so sánh với mức nền và xét bối cảnh.
3. **Communication & Elicitation — Giao tiếp và khơi gợi thông tin:** lắng nghe, đặt câu hỏi, thiết lập quan hệ và bảo vệ dữ liệu khi tương tác.
4. **Influence & Negotiation — Ảnh hưởng và đàm phán:** dùng khung thuyết phục, định khung, lập phương án, trao đổi điều khoản và phòng vệ trước áp lực.
5. **Human Security — An ninh con người:** hiểu mối đe dọa nhắm vào con người, xác minh độc lập, tự kiểm toán dấu chân số và ứng phó sự cố.
6. **Strategic Analysis — Tư duy chiến lược:** phân tích lợi ích, quyền lực, bên liên quan, phụ thuộc và chất lượng quyết định.
7. **Commercial Application — Ứng dụng thương mại:** nhánh chuyên biệt về khám phá khách hàng và bán hàng tư vấn.
8. **Mentalism & Performance — Mentalism và trình diễn:** nhánh chuyên biệt về kỹ thuật sân khấu, cold reading và cơ chế tạo ấn tượng.

## Mô hình liên kết

Bối cảnh và lợi ích → nhu cầu và động cơ → nhận thức và cảm xúc → quan sát tín hiệu → giao tiếp và trao đổi thông tin → ảnh hưởng và lựa chọn → kết quả → xác minh và cập nhật giả thuyết.

Đây là vòng lặp phân tích, không phải quy trình tuyến tính cố định. Một dấu hiệu đơn lẻ không đủ để kết luận về động cơ hoặc ý định.

## Quy tắc kỹ năng

Mỗi kỹ năng phải có:
- Một chuyên ngành chính và một tiểu lĩnh vực.
- Cấp độ và kiến thức tiên quyết.
- Loại tri thức và nhãn nền tảng bằng chứng.
- Định nghĩa, cơ chế và điều kiện áp dụng.
- Đầu ra năng lực có thể quan sát.
- Quy trình thực hành và ứng dụng phòng vệ nếu có.
- Giới hạn, sai lầm thường gặp và nguồn tham khảo.
- Thuật ngữ tiếng Anh cùng bản dịch tiếng Việt gần nghĩa.
- Liên kết chéo bằng ID ổn định.

## Phân biệt khoa học, thực hành và trình diễn

Không đánh đồng:
- Nghiên cứu khoa học với phương pháp của người hành nghề.
- Quan sát hành vi với suy luận về ý định.
- FACS với phát hiện nói dối.
- Cold reading với phân tích tâm lý có độ tin cậy.
- Mentalism sân khấu với năng lực siêu nhiên.
- Social engineering awareness với hướng dẫn tấn công trái phép.

Tín hiệu là dữ liệu để đặt câu hỏi và kiểm tra giả thuyết. Các tuyên bố thực nghiệm phải được hỗ trợ bằng nguồn đúng phạm vi.

## Hợp đồng dữ liệu

Mỗi phần tử trong `data/skills.json` giữ ID hiện tại để không phá vỡ liên kết từ playbook. Trường mới gồm `domainId`, `domainKind`, `domainOrder`, `subdomain`, `levelId`, `skillType`, `evidenceClass`, `evidenceLabel`, `prerequisites`, `learningOutcomes` và `terms`.

`related` tiếp tục dùng làm liên kết ngang. `prerequisites` xác định thứ tự học khuyến nghị. Không dùng `related` thay cho tiên quyết.

## Mở rộng thư viện

Chỉ bổ sung kỹ năng mới khi:
1. Có năng lực hoặc vấn đề cụ thể cần giải quyết.
2. Xác định được chuyên ngành chính và tiểu lĩnh vực.
3. Có nguồn phù hợp với từng tuyên bố.
4. Mô tả được đầu ra năng lực và giới hạn.
5. Không trùng với kỹ năng đã tồn tại; nếu trùng, mở rộng bài hiện có.


## Hệ thống học tập v2.1

Lộ trình học chính thức gồm sáu giai đoạn, 30 bài cốt lõi; hai chuyên đề tự chọn; thư viện bài học để tra cứu; và phần thực hành tình huống. Phân bổ mới tách phân tích chiến lược khỏi kỹ năng đàm phán, đồng thời nhóm bài theo quan hệ tiên quyết. Xem [Hệ thống học tập v2.1](LEARNING-SYSTEM-v2.md).
