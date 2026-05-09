# 📚 Thư Viện Đề Thi Tiếng Việt Lớp 1 – Học Kỳ 2 (Cánh Diều)

## 🎯 Mục tiêu
Ứng dụng web luyện thi Tiếng Việt lớp 1 học kỳ 2 theo chương trình **Sách giáo khoa Cánh Diều**. Thiết kế thân thiện cho học sinh tiểu học, phụ huynh và giáo viên sử dụng trên cả máy tính lẫn điện thoại.

---

## ✅ Tính năng đã hoàn thành

### 📋 Ngân hàng đề thi (100 câu hỏi / 5 đề)
| Đề | Tên | Mức độ | Thời gian |
|----|-----|--------|-----------|
| Đề 1 | Cuối HK2 – Cơ bản | Cơ bản | 35 phút |
| Đề 2 | Cuối HK2 – Nâng cao | Nâng cao | 40 phút |
| Đề 3 | Ôn tập Bốn mùa | Trung bình | 30 phút |
| Đề 4 | Giữa HK2 | Trung bình | 30 phút |
| Đề 5 | Vần và Chính tả | Chuyên sâu | 25 phút |

### 🖥️ Màn hình & chức năng
- **Trang chủ**: Nhập thông tin học sinh (họ tên, lớp, trường)
- **Thư viện đề**: Danh sách 5 bộ đề với thông tin chi tiết
- **Giao diện thi**:
  - Đếm ngược thời gian thực
  - Bản đồ câu hỏi (nhảy nhanh đến bất kỳ câu nào)
  - Thanh tiến trình
  - Tự động chuyển câu sau khi chọn đáp án
  - Modal xác nhận nộp bài
- **Kết quả**:
  - Vòng tròn điểm số động
  - Xếp loại theo Thông tư 27 (Xuất sắc / Tốt / Hoàn thành / Chưa hoàn thành)
  - Thống kê: câu đúng/sai/bỏ trống/thời gian
  - Nhận xét cá nhân theo điểm số
  - Chi tiết từng câu kèm giải thích đáp án
- **Lịch sử**: Lưu và hiển thị kết quả các lần thi trước (localStorage)

### 📱 Responsive
- Tương thích đầy đủ với: máy tính, máy tính bảng, điện thoại

---

## 📂 Cấu trúc file

```
index.html          ← Trang chính (tất cả màn hình)
css/
  style.css         ← Toàn bộ stylesheet (responsive)
js/
  questions.js      ← Ngân hàng câu hỏi (5 đề × 20 câu)
  app.js            ← Logic ứng dụng (thi, chấm điểm, lịch sử)
```

---

## 📖 Nội dung kiến thức (theo SGK Cánh Diều Tập 2)

Mỗi đề gồm **4 phần**, mỗi phần **5 câu × 0.5 điểm = 10 điểm**:

| Phần | Nội dung | Màu nhận biết |
|------|----------|---------------|
| Phần 1 | Đọc hiểu (đoạn văn, bài thơ ngắn) | 🔵 Xanh dương |
| Phần 2 | Luyện từ và câu (từ loại, điền từ, dấu câu) | 🟢 Xanh lá |
| Phần 3 | Chính tả – Vần (nhận biết vần, quy tắc âm đầu) | 🟠 Cam |
| Phần 4 | Tập làm văn (viết câu, hội thoại, lời chào) | 🟣 Tím |

---

## 🔗 Entry Points

| URL | Mô tả |
|-----|-------|
| `/` hoặc `/index.html` | Trang chủ – nhập thông tin học sinh |

---

## 🚧 Chưa triển khai (gợi ý phát triển tiếp)

- [ ] **Thêm đề thi**: Có thể mở rộng lên 10–15 đề
- [ ] **Chế độ flashcard**: Luyện vần/từ riêng lẻ
- [ ] **In phiếu kết quả**: Xuất PDF có thể in
- [ ] **Bảng xếp hạng lớp**: Nhiều học sinh cùng thi
- [ ] **Chế độ giáo viên**: Thêm/sửa câu hỏi trực tiếp
- [ ] **Âm thanh**: Đọc to câu hỏi cho học sinh nhỏ
- [ ] **Hình ảnh minh họa**: Thêm tranh minh họa cho câu hỏi

---

## 🏫 Tiêu chuẩn xếp loại

| Điểm | Xếp loại | Biểu tượng |
|------|----------|-----------|
| 9–10 | Hoàn thành xuất sắc | 🥇 |
| 7–8.5 | Hoàn thành tốt | 🥈 |
| 5–6.5 | Hoàn thành | 🥉 |
| < 5 | Chưa hoàn thành | 📚 |

> Căn cứ Thông tư 27/2020/TT-BGDĐT về đánh giá học sinh tiểu học.
