# Ôn tập Kinh tế chính trị Mác - Lênin (DUT)

Ứng dụng web ôn tập trắc nghiệm **Đúng / Sai** cuối kỳ môn **Kinh tế chính trị Mác - Lênin** dành cho sinh viên **Trường Đại học Bách khoa - Đại học Đà Nẵng (DUT)**, tổng hợp từ bộ **190 câu bài tập của cô Nguyễn Thị Kiều Trinh** và **6 đề thi mẫu cuối kỳ các năm tại DUT**.

## Tính năng chính

1. **Ôn tập 190 câu Đúng / Sai (tách biệt với đề thi thử)**:
   - Chọn **ôn theo từng chương** (Chương 1 đến Chương 6) hoặc **ôn tổng hợp cả 190 câu** (theo thứ tự hoặc xáo trộn ngẫu nhiên).
   - Giao diện chỉ gồm **2 đáp án: ĐÚNG hoặc SAI**.
   - **Giải thích chi tiết ngay sau khi chọn**, hiển thị đầy đủ cả khi bạn trả lời đúng lẫn khi trả lời sai.
   - Tự động lưu tiến độ học trên trình duyệt (`localStorage`), hỗ trợ chế độ **ôn lại các câu làm sai**.
   - Hỗ trợ phím tắt: `1` hoặc `D` (Đúng), `2` hoặc `S` (Sai), `←` / `→` hoặc `Enter` (chuyển câu).

2. **Thi thử cuối kỳ (6 Đề mẫu DUT)**:
   - Gồm **6 đề thi mẫu các năm** tại Trường ĐH Bách khoa - ĐH Đà Nẵng (mỗi đề 7 câu Đúng/Sai, Đề kỳ hè 2025-2026 - Đề 01 có kèm phần xem tham khảo câu tính toán trong đề gốc).
   - Có **đồng hồ đếm ngược 15 phút**, đánh dấu câu phân vân, phiếu trả lời nhanh.
   - Nộp bài để xem **điểm quy đổi thang 10** và **giải thích chi tiết cho toàn bộ 7 câu**.
   - Hỗ trợ thêm chế độ **Thi thử ngẫu nhiên (14 câu)** từ ngân hàng 190 câu.

3. **Giao diện thân thiện**:
   - Hỗ trợ **Dark Mode / Light Mode**, tương thích tốt trên điện thoại và máy tính.

## Cách đưa lên GitHub Pages để chia sẻ

1. Tạo một repository mới trên GitHub (ví dụ: `on-tap-ktct-dut`).
2. Chạy các lệnh sau trong thư mục dự án:
   ```bash
   git init
   git add index.html styles.css app.js data.js README.md .gitignore
   git commit -m "Initial commit: Web on tap KTCT Mac-Lenin DUT"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** trên GitHub repo → ở mục **Source**, chọn **Deploy from a branch** → chọn nhánh `main` và thư mục `/ (root)` → nhấn **Save**.
4. Sau 1–2 phút, trang web sẽ hoạt động tại `https://<ten-tai-khoan>.github.io/<ten-repo>/`.
