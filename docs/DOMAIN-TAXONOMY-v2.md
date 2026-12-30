# REBORN — Domain Taxonomy v2.0

## Định vị chuyên môn

REBORN là cẩm nang về **Applied Human Intelligence & Strategic Interaction** — năng lực hiểu hành vi con người, quan sát có kỷ luật, giao tiếp và đàm phán có chiến lược, nhận diện kỹ nghệ xã hội và bảo vệ quyền tự chủ.

REBORN không phải khóa học "đọc vị" con người, cũng không phải bộ sưu tập chiêu thao túng. Hệ thống ưu tiên năng lực phân tích và ứng dụng có kiểm chứng, với hai nhánh chuyên biệt dành cho ứng dụng thương mại và nghệ thuật trình diễn.

## Cấu trúc chuyên ngành

Elicitation Awareness được xếp vào An ninh con người vì chương trình hiện tại tập trung nhận diện dò hỏi dữ liệu và phòng vệ. Lắng nghe, rapport, đặt câu hỏi, đồng cảm và ranh giới thuộc Giao tiếp & tương tác.

| Mã | Chuyên ngành | Phạm vi | Trạng thái |
|---|---|---|---|
| 01 | Khoa học hành vi (Behavioral Science) | Tâm lý học nhân cách, thiên kiến nhận thức, cảm xúc và cơ chế đánh giá | Cốt lõi |
| 02 | Quan sát hành vi (Behavioral Observation) | Ngôn ngữ cơ thể, mức nền, cụm tín hiệu, vi biểu cảm/FACS và cận ngôn ngữ | Cốt lõi |
| 03 | Giao tiếp & tương tác (Communication & Interaction) | Lắng nghe, rapport, đặt câu hỏi, đồng cảm chiến thuật, ranh giới và giao tiếp quyết đoán | Cốt lõi |
| 04 | Ảnh hưởng & đàm phán (Influence & Negotiation) | Ảnh hưởng xã hội, định khung, hoạch định, BATNA/ZOPA, đề nghị, nhượng bộ và phòng vệ | Cốt lõi |
| 05 | An ninh con người (Human Security) | Mô hình đe dọa con người, Elicitation Awareness, xác minh, OSINT phòng vệ và ứng phó sự cố | Cốt lõi |
| 06 | Tư duy chiến lược (Strategic Analysis) | Động cơ và quyền lực, phân tích bên liên quan, lý thuyết trò chơi, hiệu chỉnh quyết định | Cốt lõi |
| 07 | Ứng dụng thương mại (Commercial Application) | Khám phá khách hàng, bán hàng tư vấn, xử lý phản đối và định vị | Nhánh chuyên biệt |
| 08 | Mentalism & trình diễn (Mentalism & Performance) | Cold reading và nghệ thuật trình diễn tạo ấn tượng đọc suy nghĩ | Nhánh chuyên biệt |

### Tỷ trọng thư viện hiện tại

- Khoa học hành vi: 4 kỹ năng.
- Quan sát hành vi: 3 kỹ năng.
- Giao tiếp & tương tác: 5 kỹ năng.
- Ảnh hưởng & đàm phán: 9 kỹ năng.
- An ninh con người: 5 kỹ năng.
- Tư duy chiến lược: 4 kỹ năng.
- Ứng dụng thương mại: 4 kỹ năng.
- Mentalism & trình diễn: 2 kỹ năng.

Sáu nhóm đầu là năng lực cốt lõi. Hai nhóm cuối là nhánh ứng dụng, không được dùng để định nghĩa toàn bộ chuyên môn của REBORN.

## Quy tắc phân loại

1. Mỗi kỹ năng có đúng một `domainId` và một `domain` chính.
2. `subdomain` xác định tiểu lĩnh vực trực tiếp; không dùng tên tình huống làm chuyên ngành.
3. `related` là liên kết kiến thức ngang; không làm thay đổi chuyên ngành chính.
4. `prerequisites` là kiến thức nên học trước. Đây là lộ trình khuyến nghị, không phải hệ thống khóa nội dung.
5. `domainKind` nhận một trong hai giá trị: `core` hoặc `specialization`.
6. `skillType` mô tả loại nội dung: khái niệm, mô hình, phương pháp quan sát, kỹ thuật giao tiếp, khung đàm phán, quy trình phòng vệ, mô hình chiến lược, khung thương mại hoặc kỹ thuật trình diễn.
7. Tên bài ưu tiên tiếng Việt, giữ thuật ngữ tiếng Anh chính xác trong ngoặc hoặc ngay sau tên tiếng Việt. Từ viết tắt chuyên ngành được giữ nguyên và giải nghĩa ở `terms`.

## Chuẩn cấp độ

| Mã | Nhãn hiển thị | Tiêu chuẩn |
|---|---|---|
| `foundation` | Nền tảng (Foundation) | Hiểu thuật ngữ, cơ chế và giới hạn; nhận diện được tình huống cơ bản. |
| `applied` | Ứng dụng (Applied) | Thực hiện được quy trình trong tình huống quen thuộc; biết kiểm tra kết quả. |
| `advanced` | Nâng cao (Advanced) | Tích hợp nhiều mô hình trong tình huống phức tạp, nhiều bên hoặc có độ bất định cao. |

Cấp độ phản ánh độ phức tạp của năng lực, không biểu thị quyền lực, độ nguy hiểm hay mức "cao siêu" của một kỹ thuật.

## Chuẩn nền tảng tri thức và bằng chứng

| Mã | Ý nghĩa |
|---|---|
| `research-literature` | Khái niệm hoặc mô hình có nền tảng từ tài liệu nghiên cứu; từng ứng dụng cụ thể vẫn cần xét điều kiện. |
| `research-and-practice` | Có nền tảng nghiên cứu và được chuyển thành nguyên tắc thực hành; không bảo đảm kết quả trong mọi bối cảnh. |
| `context-dependent` | Việc diễn giải phụ thuộc cá nhân, văn hóa, nhiệm vụ và bối cảnh; tín hiệu không phải kết luận. |
| `practitioner-framework` | Khung hoặc phương pháp do giới thực hành phát triển; cần tách tính hữu ích thực tế khỏi bằng chứng hiệu quả. |
| `security-guidance` | Nội dung dựa trên hướng dẫn, quy trình hoặc thực hành an ninh; cần cập nhật theo môi trường và hệ thống. |
| `interpretive-lens` | Lăng kính diễn giải để đặt giả thuyết; không được trình bày như mô hình khoa học đã xác nhận. |
| `performance-method` | Phương pháp biểu diễn/giải trí; không phải bằng chứng về năng lực đọc suy nghĩ hoặc chẩn đoán. |

Đây là nhãn phân loại bản chất nguồn tri thức, không phải điểm số đánh giá độ đúng. Mỗi bài vẫn cần dẫn nguồn theo từng tuyên bố cụ thể.

## Quy tắc song ngữ

- Dùng tên tiếng Việt trước, thuật ngữ tiếng Anh sau: "Thiên kiến nhận thức (Cognitive Biases)".
- Không dịch acronym thành một từ tiếng Việt khó truy nguyên. Giữ BATNA, ZOPA, FACS, OSINT, SPIN, STP và giải nghĩa đầy đủ.
- Mỗi mục `terms` có `en` và `vi`; bản dịch phải gần nghĩa trong ngữ cảnh chuyên ngành, không dịch máy móc.
- Không trộn tiếng Anh không cần thiết trong phần giải thích tiếng Việt.

## Lộ trình khuyến nghị

**Lộ trình sáu giai đoạn:** Nền tảng nhận thức & tự điều chỉnh → Hiểu con người & quan sát hành vi → Giao tiếp & tương tác → Phân tích chiến lược & ảnh hưởng → Đàm phán & bảo vệ lợi ích → An ninh con người & phòng vệ. Hai chuyên đề tự chọn là Ứng dụng thương mại và Nghệ thuật trình diễn (Mentalism).

**Nhánh thương mại:** Customer Discovery → Jobs-to-be-Done → SPIN Selling → Objection Handling → STP & Marketing Mix.

**Nhánh trình diễn:** Barnum/Forer Effect và thiên kiến nhận thức → Active Listening → Cold Reading → Mentalism. Luôn phân biệt hiệu ứng sân khấu, kỹ thuật tương tác và suy luận có bằng chứng.

## Ranh giới chuyên môn và an toàn

- Body language, vi biểu cảm, giọng nói và mức nền tạo dữ liệu để hình thành câu hỏi; không tự chứng minh nói dối, ý định hay trạng thái nội tâm.
- FACS mô tả chuyển động cơ mặt; không phải máy dò nói dối.
- Cold reading và mentalism là kỹ thuật trình diễn/hiện tượng tương tác, không được quảng bá thành khả năng siêu nhiên hoặc công cụ chẩn đoán.
- Social engineering được học theo mô hình đe dọa, nhận diện, xác minh, phòng vệ và mô phỏng có ủy quyền; không xuất bản quy trình lừa đảo hoặc xâm nhập trái phép.
- Các kỹ thuật ảnh hưởng và đàm phán phải giữ quyền lựa chọn, minh bạch điều kiện và không khai thác người dễ tổn thương.


## Vị trí trong Learning System v2.0

Chuyên ngành là nhãn phân loại kiến thức, không phải đơn vị khóa học. Các chuyên ngành được phân bổ vào sáu giai đoạn cốt lõi và hai chuyên đề tự chọn theo [Hệ thống học tập v2.1](LEARNING-SYSTEM-v2.md).
