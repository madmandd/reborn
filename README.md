# REBORN — Personal Field Manual

**Applied Human Intelligence & Strategic Interaction**  
*Cẩm nang về khoa học hành vi, quan sát con người, giao tiếp, ảnh hưởng, đàm phán, an ninh con người và tư duy chiến lược.*

Website: https://madmandd.github.io/reborn/

## Định vị

REBORN là hệ thống tri thức và thực hành giúp người học hiểu hành vi, quan sát có kỷ luật, giao tiếp và đàm phán có chiến lược, nhận diện kỹ nghệ xã hội, bảo vệ quyền tự chủ và cải thiện chất lượng quyết định.

REBORN không phải bộ sưu tập mẹo thao túng hoặc công thức đọc vị. Nội dung phải phân biệt nghiên cứu khoa học, khung thực hành, lăng kính diễn giải và kỹ thuật trình diễn.

## Chuyên ngành

**Sáu chuyên ngành cốt lõi**
1. Khoa học hành vi (Behavioral Science).
2. Quan sát hành vi (Behavioral Observation).
3. Giao tiếp & tương tác (Communication & Interaction).
4. Ảnh hưởng & đàm phán (Influence & Negotiation).
5. An ninh con người (Human Security).
6. Tư duy chiến lược (Strategic Analysis).

**Hai nhánh chuyên biệt**
7. Ứng dụng thương mại (Commercial Application).
8. Mentalism & trình diễn (Mentalism & Performance).

Các domain được đóng gói thành năm cụm năng lực cốt lõi và hai nhánh chuyên biệt; mỗi kỹ năng có định nghĩa, trường hợp sử dụng và bài tập có tiêu chí hoàn thành. Xem [Learning Packages](docs/LEARNING-PACKAGES-v1.md) và [Domain Taxonomy](docs/DOMAIN-TAXONOMY-v2.md).

## Chuẩn biên tập

- Tên tiếng Việt đi trước, thuật ngữ tiếng Anh giữ trong ngoặc hoặc trong phần giải nghĩa.
- Mỗi kỹ năng có chuyên ngành, tiểu lĩnh vực, cấp độ, kiến thức tiên quyết, đầu ra năng lực và liên kết chéo.
- Nhãn bằng chứng mô tả loại nền tảng tri thức, không phải điểm số độ đúng.
- Dùng ít nhất ba nguồn có thẩm quyền khi có thể cho các bài nghiên cứu chuyên sâu; nguồn phải hỗ trợ đúng tuyên bố.
- Không suy đoán nói dối, ý định hoặc tính cách từ một cử chỉ, nét mặt hay thay đổi giọng nói.
- Social engineering tập trung vào threat model, nhận diện, xác minh và phòng vệ; mô phỏng tấn công phải có ủy quyền.
- Cold reading và mentalism phải được phân biệt với khoa học đánh giá con người và giới hạn rõ về đồng thuận.

## Cấu trúc

- `index.html`: khung website.
- `css/styles.css`: giao diện và responsive.
- `js/app.js`: tìm kiếm, lọc chuyên ngành, playbook, thuật ngữ song ngữ, tiên quyết, bookmark và field notes.
- `data/skills.json`: thư viện kỹ năng với schema phân loại v2.
- `data/scenarios.json`: playbook theo tình huống.
- `docs/DOMAIN-TAXONOMY-v2.md`: taxonomy và chuẩn phân loại.
- `docs/KNOWLEDGE-ARCHITECTURE.md`: kiến trúc tri thức.
- `docs/RESEARCH-STANDARDS.md`: chuẩn nghiên cứu và kiểm chứng.
- `docs/OPERATING-MANUAL.md`: quy tắc sử dụng.
- `docs/TACTICAL-PLAYBOOK.md`: chỉ mục xử lý tình huống.

## Chạy local

Chạy `python3 -m http.server 8000`, sau đó mở http://localhost:8000.

Ghi chú được lưu trong localStorage của trình duyệt hiện tại; không tự đồng bộ giữa thiết bị và không gửi lên GitHub. Có thể xuất ghi chú thành Markdown.


## Learning System v2.0

REBORN dùng một lộ trình cốt lõi sáu giai đoạn (30 bài học), hai nhánh chuyên sâu, thư viện tra cứu và Field Lab. Domain là phân loại tri thức, không phải từng khóa học độc lập. Xem [Learning System v2.0](docs/LEARNING-SYSTEM-v2.md).
