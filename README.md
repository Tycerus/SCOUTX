# ScoutX — MVP v1 (Launch UEH)

Nền tảng mô phỏng & xếp hạng độ tín nhiệm cộng đồng (thử nghiệm quy mô sinh viên UEH, dưới 1.000 người dùng thường xuyên).

## Live Demo
- Link chạy thử: https://tycerus.github.io/SCOUTX/

## Nguyên tắc cốt lõi
- **100% không tiền thật:** Không nạp tiền, không rút tiền mặt, không quy đổi điểm ra voucher/hiện vật trực tiếp.
- **100% User ↔ Hệ thống (Không P2P):** Không có sổ lệnh khớp hay chuyển/tặng credit giữa 2 tài khoản.
- **Kiến trúc 2 lớp:** Ví `100 credit` mô phỏng và bảng xếp hạng khóa cứng `1.000.000` điểm.
- **Chống thao túng (MVP):** Trần `40%` mỗi ví / 1 mã và cấm chính chủ tự phân bổ (`0%`).
- **Pháp lý & Riêng tư:** Opt-in 100%, không chat/comment trong ứng dụng, có watermark trên Share Card.
