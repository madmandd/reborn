# Hồ sơ nghiên cứu: Giả mạo nhà cung cấp và đổi tài khoản nhận tiền

**Phạm vi:** Phòng vệ trước yêu cầu đổi người thụ hưởng trong một quy trình thanh toán doanh nghiệp.  
**Ngày rà soát nguồn:** 30/12/2026.  
**Lưu ý:** Tình huống minh họa là mô phỏng tổng hợp, không phải mô tả một vụ án cụ thể.

## 1. Cơ sở nghiên cứu

Ngày 13/10/2026, Bộ Công an đăng cảnh báo về giả mạo và chiếm quyền tài khoản trong giao dịch điện tử của doanh nghiệp. Cảnh báo đề cập việc thu thập dữ liệu doanh nghiệp, giả mạo email/tài khoản mạng xã hội, yêu cầu đổi tài khoản thụ hưởng, các khoản phí bất thường và sức ép xử lý khẩn cấp trong bối cảnh logistics, vận tải và giao nhận.

FBI mô tả biến thể Business Email Compromise (BEC), trong đó nhà cung cấp gửi hóa đơn với địa chỉ hoặc thông tin thanh toán đã thay đổi. FBI khuyến nghị tự tìm số điện thoại chính thức của doanh nghiệp và xác minh yêu cầu qua kênh độc lập.

FinCEN Advisory FIN-2016-A003 (06/09/2016) có ví dụ kẻ gian giả danh nhà cung cấp để yêu cầu doanh nghiệp cập nhật tài khoản nhận tiền rồi thực hiện chuyển khoản tới tài khoản do kẻ gian kiểm soát.

NIST SP 800-61 Rev. 3 (04/2025) cung cấp khung tổ chức ứng phó sự cố, nối kết quản trị rủi ro, phát hiện, ứng phó và khôi phục.

## 2. Mô hình tình huống

Một doanh nghiệp nhận hóa đơn từ nhà cung cấp vận tải quen thuộc. Trước kỳ thanh toán, người gửi thông báo tài khoản nhận tiền đã đổi, đính kèm thông tin mới và thúc giục chuyển tiền để không ảnh hưởng lịch giao hàng. Thông điệp có thông tin giao dịch chính xác.

Hai giả thuyết phải được giữ song song:
1. Địa chỉ hoặc tài khoản người gửi bị giả mạo.
2. Tài khoản trao đổi thật của nhà cung cấp đã bị chiếm quyền.

Không thể phân biệt chắc chắn hai giả thuyết chỉ bằng tên hiển thị, văn phong hoặc việc người gửi biết thông tin nội bộ. Trả lời ngay trong cùng một chuỗi email cũng không tạo ra xác minh độc lập nếu hộp thư đã bị xâm nhập.

## 3. Chuỗi rủi ro

1. Thu thập dữ liệu công khai và thông tin giao dịch.
2. Giả mạo địa chỉ hoặc chiếm quyền một tài khoản trao đổi.
3. Theo dõi hóa đơn và thời điểm thanh toán.
4. Gửi yêu cầu đổi tài khoản, phí hoặc đầu mối liên hệ.
5. Tạo áp lực bằng lịch giao hàng, hạn chót hoặc uy quyền.
6. Khiến nhân viên cập nhật hồ sơ và phát lệnh chi thiếu kiểm chứng.
7. Tiền được chuyển tới người thụ hưởng không hợp pháp.

## 4. Quy trình xác minh

- Tạm giữ lệnh chi; không cập nhật dữ liệu thụ hưởng.
- Lấy đầu mối từ hợp đồng hoặc hồ sơ đã xác minh trước đó.
- Gọi lại qua số đã lưu; nếu nghi ngờ đầu mối đó cũng bị chiếm quyền, dùng tổng đài hoặc đại diện khác qua nguồn chính thức.
- Đối chiếu pháp nhân, tên chủ tài khoản, ngân hàng, số tài khoản, hợp đồng và hóa đơn.
- Yêu cầu xác nhận bằng văn bản qua địa chỉ đã đăng ký.
- Phân tách người tiếp nhận, người xác minh, người sửa hồ sơ, người lập lệnh và người phê duyệt.
- Chỉ thanh toán khi toàn bộ bước xác minh đạt yêu cầu.

## 5. Ứng phó khi đã chuyển tiền

- Liên hệ ngay ngân hàng chuyển tiền qua kênh chính thức để yêu cầu tra soát khẩn và hỏi khả năng ngăn chặn/thu hồi.
- Thông báo người có thẩm quyền và cơ quan chức năng theo quy trình.
- Bảo toàn email gốc, tiêu đề thư, tệp đính kèm, tin nhắn, nhật ký cuộc gọi, chứng từ, tài khoản thụ hưởng và mốc thời gian.
- Nếu hộp thư bị xâm nhập, dùng thiết bị sạch để đổi mật khẩu, thu hồi phiên, kiểm tra quy tắc chuyển tiếp, phương thức xác thực và ứng dụng được cấp quyền.
- Rà soát các hóa đơn và lệnh thanh toán khác; thông báo đối tác qua kênh độc lập.
- Khôi phục hoạt động và cập nhật kiểm soát.

Không thể cam kết ngân hàng sẽ thu hồi được tiền; kết quả tùy trạng thái giao dịch và quy trình của các tổ chức liên quan.

## 6. Nguồn tham khảo

- Bộ Công an — Công an Lạng Sơn: https://bocongan.gov.vn/chinh-sach-phap-luat/bai-viet/cong-an-lang-son-canh-bao-nguy-co-vi-pham-phap-luat-trong-giao-dich-dien-tu-cua-doanh-nghiep-1791864907 — 13/10/2026.
- FBI — Business Email Compromise: https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise.
- FinCEN — Advisory FIN-2016-A003: https://www.fincen.gov/resources/advisories/fincen-advisory-fin-2016-a003 — 06/09/2016.
- NIST — SP 800-61 Revision 3: https://csrc.nist.gov/pubs/sp/800/61/r3/final — 04/2025.
- FBI IC3 — Business Email Compromise PSA: https://www.ic3.gov/PSA/2017/PSA170504.

Tuyên bố trong hồ sơ được giới hạn theo phạm vi từng nguồn. Đây là tài liệu học tập và kiểm soát nội bộ, không thay thế tư vấn pháp lý, chỉ dẫn của ngân hàng hoặc quy trình ứng cứu chuyên nghiệp.
