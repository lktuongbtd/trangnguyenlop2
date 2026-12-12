# Luyện thi Trạng Nguyên Tiếng Việt lớp 2

Website luyện thi Tiếng Việt lớp 2 mô phỏng phòng thi trực tuyến — **không cần đăng nhập**.

- 20 bộ đề × 16 câu (320 câu khác nhau): trắc nghiệm, điền từ, chính tả, ghép cặp, sắp xếp câu, đọc hiểu, nghe hiểu, câu đố.
- Đồng hồ 30 phút, tự lưu bài làm, tự nộp khi hết giờ, xác nhận trước khi nộp, khóa đáp án sau khi nộp.
- Kết quả: điểm, số câu đúng/sai, thời gian, đáp án + lời giải, nhận xét theo 6 nhóm kiến thức.
- Lịch sử thi lưu bằng localStorage, xuất CSV (mở được bằng Excel), xóa lịch sử.
- Dữ liệu chỉ nằm trên trình duyệt của thiết bị đang dùng, **không tự đồng bộ** giữa các thiết bị.

## Cấu trúc
```
index.html      Giao diện các màn hình
css/style.css   Giao diện, tối ưu điện thoại / máy tính bảng / máy tính
js/data.js      Ngân hàng 20 bộ đề (sửa, thêm câu hỏi tại đây)
js/app.js       Bộ máy phòng thi: đồng hồ, chấm điểm, lưu trữ, CSV
.nojekyll       Để GitHub Pages phục vụ nguyên trạng
```

## Đưa lên GitHub Pages
1. Tải toàn bộ các file lên repository (giữ nguyên thư mục `css/` và `js/`).
2. Vào **Settings → Pages → Build and deployment**, chọn *Deploy from a branch*, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
3. Sau 1–2 phút, trang chạy tại `https://<tên-tài-khoản>.github.io/<tên-repo>/`.

## Phần nghe hiểu
Dùng giọng đọc tiếng Việt có sẵn của trình duyệt/thiết bị (Web Speech API). Nếu thiết bị chưa có giọng tiếng Việt, học sinh bấm “Không nghe được? Hiện lời” để đọc đoạn văn.

## Thêm hoặc sửa câu hỏi (js/data.js)
- `MC(nhóm, câu hỏi, [phương án], chỉ số đáp án đúng tính từ 0, lời giải)`
- `FI(nhóm, câu hỏi, [các đáp án chấp nhận], lời giải)`
- `MA(nhóm, yêu cầu, [[trái, phải], ...], lời giải)`
- `OR(nhóm, yêu cầu, 'thẻ|thẻ|thẻ', dấu kết câu, lời giải, [câu đúng khác])`
- `RD(tiêu đề, đoạn văn, [[câu hỏi, [phương án], đáp án, lời giải], ...])`, `LI(đoạn nghe, [...])`

Nhóm: `tv` Từ ngữ · `np` Câu và dấu câu · `ct` Chính tả · `dh` Đọc hiểu · `nh` Nghe hiểu · `cd` Câu đố và hiểu biết.

---
Website luyện tập độc lập, không phải trang thi chính thức và không dùng logo/nhận diện của cuộc thi.
Biên soạn: Lương Khánh Tường · ĐT/Zalo: 0916780807
