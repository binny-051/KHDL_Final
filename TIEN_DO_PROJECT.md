# Tiến độ dự án: Sổ tay ôn thi Khoa học dữ liệu (`KHDL_Final`)

- **Cập nhật lần cuối:** 12/05/2026
- **Workspace cục bộ:** `c:\Users\Admin\OneDrive\Tài liệu\KHDL\Ôn_Thi_KHDL`
- **Repository GitHub:** `https://github.com/binny-051/KHDL_Final.git` (nhánh `main`, HEAD đã push: `457a0c3`)
- **GitHub Pages (Live):** `https://binny-051.github.io/KHDL_Final/` (đã xác nhận hoạt động HTTP `200 OK`)

---

## 1. Mục tiêu và yêu cầu chính của website

- Xây dựng web tĩnh **"Sổ tay ôn thi Khoa học dữ liệu (NEU)"** phục vụ ôn tập nhanh và tra cứu trước kỳ thi cuối kỳ trên **iPhone (`375px`), iPad (`768px`) và Laptop (`1440px`)**.
- Phạm vi nội dung đã chốt lại theo **`Review KHDL_Python.docx` (7 chuyên đề + Phụ lục 10 điểm bẫy)** và 3 tệp tổng hợp câu lệnh `.docx` (`[KHDL] Python.docx`, `[KHDL] Thư viện numpy.docx`, `[KHDL] Thư viện pandas.docx`):
  1. **Tóm tắt 7 chương** (Tổng quan KHDL, Python cơ bản, NumPy, Pandas, I/O & Tiền xử lý, MultiIndex/Merge/Reshaping, Matplotlib & Seaborn) + nhãn `Trọng tâm`.
  2. **Cheat Sheet** (3 công thức chuẩn hóa thang đo Ch.5, 3 section câu lệnh `Python` / `NumPy` / `Pandas`, bảng Ch.5–7, kèm thanh chip lọc nhanh 1 chạm).
  3. **Ôn thi vẹt** (đồng bộ nguyên văn từ `FORMAT_DE.md` qua `sync_exam.py` → `exam-data.js`: 122 câu tính đến thời điểm đồng bộ, lọc chéo 2 hàng AND, gom cụm Nhóm tương tự, tìm kiếm `/` và chế độ Tự dò A/B/C/D tại chỗ).
- Yêu cầu phi chức năng:
  - HTML/CSS/JS thuần, không backend, không build step, không thư viện runtime ngoài.
  - 100% nội dung học thuật đối chiếu từ `reference/` (13 PDF + 4 `.docx`, qua `graphify-out/texts/*.txt`).
  - Tuyệt đối không đưa `reference/` và `graphify-out/` lên GitHub.

---

## 2. Cấu trúc thư mục và vai trò các file quan trọng

```text
Ôn_Thi_KHDL/
├── .github/workflows/deploy-pages.yml   # GitHub Actions tự động deploy thư mục gốc lên GitHub Pages khi push main
├── .gitignore                           # Loại trừ reference/, graphify-out/, .DS_Store, Thumbs.db, desktop.ini
├── AGENT.md                             # Hướng dẫn cố vấn AI chữa đề trắc nghiệm (tra graphify-out -> đối chiếu texts -> 4 mục chuẩn)
├── FORMAT_DE.md                         # Ngân hàng câu hỏi nguyên văn ("Ôn thi vẹt")
├── sync_exam.py                         # Script đồng bộ FORMAT_DE.md -> exam-data.js kèm assert kiểm lỗi
├── SPEC.md                              # Đặc tả kỹ thuật đã duyệt của website
├── TIEN_DO_PROJECT.md                   # File tổng hợp tiến độ hiện tại
├── index.html                           # Khung HTML5 ngữ nghĩa, favicon SVG, thanh topbar, 3 tab, sidebar/drawer, main root
├── styles.css                           # Design tokens Light/Dark ("Editorial Paper"), responsive 3 breakpoint, @media print
├── data.js                              # Dữ liệu tĩnh window.STUDY_DATA (7 chương, Cheat Sheet)
├── exam-data.js                         # Dữ liệu tĩnh window.EXAM_DATA (ngân hàng câu hỏi Ôn thi vẹt từ FORMAT_DE.md)
├── app.js                               # Render DOM, chuyển tab, tìm kiếm (/), highlight <mark>, Tự dò, Copy AI, localStorage
├── sw.js                                # Service Worker chiến lược network-first (CACHE_NAME = 'khdl-study-v6')
├── reference/                           # [GITIGNORED] 13 tệp PDF gốc (~33.54 MB)
└── graphify-out/                        # [GITIGNORED] Knowledge graph (381 nodes, 502 edges) và texts/*.txt trích xuất từ 13 PDF
```

---

## 3. Những chức năng đã hoàn thành

- **Dữ liệu học thuật (`data.js`):**
  - **7 chương** bám sát `Review KHDL_Python.docx` (tách đủ **21 tiểu mục `1.1`–`7.3`**, **46 khối nội dung độc lập**, **9 khối code minh họa** và **6 bảng so sánh** đặt đúng tiểu mục).
  - **Cheat Sheet** gồm **3 công thức chuẩn hóa thang đo (Ch.5)**, **3 section câu lệnh (`Python`, `NumPy`, `Pandas`)** từ 3 tệp `.docx` kèm bẫy đề thi, và **6 dòng Tiền xử lý & Trực quan hóa (Ch.5–7)**.
  - **11 thẻ Bẫy & Đoán Code** bao quát đủ 10 điểm Phụ lục + bẫy trực quan hóa Ch.7.
- **Giao diện & tương tác (`index.html`, `styles.css`, `app.js`):**
  - Điều hướng 3 tab: `Tóm tắt 7 chương`, `Cheat Sheet`, `Bẫy & Đoán Code`.
  - Bố cục đọc thoáng (`880px` trên Laptop), mỗi điểm kiến thức tách thành card nhỏ độc lập (`point-lead` + `point-body` + `.mini-code`), thanh chip lọc 1 chạm (`Tất cả`, `Ch.1`–`Ch.7`) và mục lục tiểu mục con trên Sidebar/Drawer.
  - Thanh chip lọc 1 chạm trên Cheat Sheet (`Tất cả`, `Công thức`, `Python`, `NumPy`, `Pandas`, `Ch.5–7`); tìm kiếm (`/`) quét xuyên suốt toàn bộ tab.
  - Đã xóa nút lọc chế độ Trọng tâm trên topbar theo yêu cầu, giữ nguyên các nhãn nhỏ `Trọng tâm` trên từng ý quan trọng.
  - Active Recall lật thẻ, đánh dấu **Đã ôn** (`0 / 7`, lọc sạch ID cũ từ `localStorage`), **Copy AI**, **Light/Dark**, `In PDF`.
- **Tab 3 `Ôn thi vẹt` (`sync_exam.py`, `exam-data.js`, `app.js`, `styles.css`):**
  - Đồng bộ tự động từ `FORMAT_DE.md` qua `python sync_exam.py` (122 câu tính đến thời điểm kiểm thử: 21 Ghi nhớ, 5 nhóm = 20 câu tương tự, 38 Khả năng cao, 44 keyword lặp ≥ 2 câu).
  - Bộ lọc 2 hàng kết hợp chéo (AND): Hàng 1 (`Tất cả`, `Ghi nhớ trọng tâm`, `Câu tương tự`, `KHẢ NĂNG CAO`) + Hàng 2 (thanh cuộn ngang các chip Keyword).
  - Bấm badge `Nhóm #N` trên thẻ câu hỏi để cô lập ngay cụm 4 câu liên kết; Sidebar gom cụm nhảy nhanh theo 20 câu hoặc theo 5 Nhóm tương tự.
  - Mặc định hiện sẵn đáp án đúng; bật **Tự dò (Ẩn đáp án)** để bấm chọn A/B/C/D chấm đúng/sai tại chỗ kèm bộ đếm điểm, nút `Xem đáp án` và `Làm lại`.
- **Offline & Hạ tầng (`sw.js`, `graphify-out/`):**
  - Service Worker nâng lên `CACHE_NAME = 'khdl-study-v6'` và cache thêm `./exam-data.js`.
  - Knowledge graph `graphify-out/` đã cập nhật đủ 17 tệp (`13` PDF + `4` `.docx`) với **412 nodes · 622 edges · 16 communities**.
- **Offline & Triển khai (`sw.js`, `.github/workflows/deploy-pages.yml`):**
  - Service Worker `network-first` cache 5 tài nguyên lõi (`./`, `index.html`, `styles.css`, `data.js`, `app.js`).
  - Đã cấu hình Git cục bộ, kiểm tra `git ls-files` sạch (chỉ 9 file mã nguồn/tài liệu, không chứa `reference/` hay `graphify-out/`), và push thành công lên `origin/main`.
- **Kiểm thử trình duyệt & Live GitHub Pages (sau commit `1d8ef92`):**
  - Đã xác nhận trang live tại `https://binny-051.github.io/KHDL_Final/` trả về HTTP `200 OK`, tải đủ 12 chương, 14 công thức, 12 thẻ Bẫy và `sw.js`.
  - Đã kiểm tra trực quan và tương tác bản `1d8ef92` trên `http://localhost:8080/` ở 3 kích thước `1440×900`, `768×1024`, `375×812` (Light & Dark): 0 lỗi console, 0 lỗi 404, không tràn ngang, masthead/SVG/badge `CH 01`–`CH 12` hiển thị đúng, drawer mobile + nút chạm `44px`, chuyển 3 tab, Cram Mode (`71` → `46` mục), tìm kiếm + `<mark>`, lật thẻ bẫy, và lưu bền vững `localStorage` qua reload.
  - Đã cập nhật hoàn tất các checkbox ở mục `8. Success Criteria` trong `SPEC.md`.
- **Hạ tầng chữa đề (`AGENT.md`, `graphify-out/`):**
  - Đã xây dựng xong knowledge graph và trích xuất toàn bộ 13 PDF ra `graphify-out/texts/*.txt`; `AGENT.md` sẵn sàng dùng để chữa đề trắc nghiệm.

---

## 4. Những chức năng đang làm dở hoặc chưa hoàn thành

- **Tối ưu hiệu năng (`/performance-optimization` — tùy chọn):** Phiên đo đạc Core Web Vitals trước đây đã dừng theo yêu cầu; có thể chạy lại nếu muốn tối ưu thêm.
- **Xác minh thực tế 2 hạng mục phụ (chưa kiểm tra được trực tiếp trong sandbox trình duyệt tự động):**
  - Chưa xuất thử bản in `@media print` ra file PDF thật (đã xác nhận CSS `@media print` trong `styles.css`).
  - Chưa kiểm tra trực tiếp chế độ ngắt mạng (offline) và `caches.keys()` trong DevTools cho `sw.js` (`khdl-study-v2`, đã xác nhận đăng ký và trả về HTTP `200`).

---

## 5. Các quyết định thiết kế và logic đã thống nhất

- **Kiến trúc tĩnh tối giản:** Pure HTML/CSS/JS, tách dữ liệu (`data.js`) khỏi logic DOM (`app.js`), không thêm framework hay thư viện ngoài; giữ `AGENT.md` và `SPEC.md` trên repo GitHub.
- **Phong cách UI ("Editorial Paper"):**
  - Font `Atkinson Hyperlegible` (nội dung) + `JetBrains Mono` (code/công thức) kèm fallback hệ thống.
  - Dùng inline SVG cho toàn bộ icon và brand mark; **không** dùng emoji làm icon, không dùng gradient tím, glassmorphism hay glow.
  - Dùng CSS Custom Properties ngữ nghĩa (`--bg-page`, `--bg-surface`, `--text-primary`, `--accent`, `--warn`).
- **Quy tắc dữ liệu 100% bám `reference/`:**
  - Chương 12 (`04_12...txt`) trong tài liệu gốc chỉ có mục `12.1 Giới thiệu chung` (không có công thức/code K-means, DBSCAN, PCA); `Giáo trình.pdf` dừng ở Chương 15 (Học máy có giám sát) → website và `AGENT.md` phản ánh đúng phạm vi này, không tự bịa thêm.
  - Quy tắc `1.5 * IQR` và công thức cập nhật Gradient Descent tường minh không xuất hiện trong `reference/`; `RobustScaler` dùng `IQR = Q3 - Q1`, còn Chương 8 cắt ngoại lai bằng `data.abs() > 3` và `np.sign(data) * 3`.
  - Ma trận Feature Scaling bám Chương 8 & 14.4.11 của `Giáo trình.pdf` (KNN, SVM, Neural Networks, Logistic Regression, Ridge, Lasso, SGDRegressor cần chuẩn hóa; Decision Tree & Random Forest không cần; LinearRegression OLS bất biến về dự đoán).
- **Nguyên tắc làm việc:** Áp dụng chế độ gọn nhẹ (thay đổi tối thiểu nhưng đủ dùng, không thêm tính năng/abstraction thừa).

---

## 6. Những lỗi đã gặp, cách xử lý và lỗi còn tồn tại

### Đã gặp và đã xử lý
1. **Banner trạng thái không ẩn khi có thuộc tính `hidden`:** `.status-banner` đặt `display: flex` ghi đè `[hidden]` → thêm `[hidden] { display: none !important; }` trong `styles.css`.
2. **Thẻ `<code>` hiển thị nguyên văn ở tiêu đề/đề bài thẻ Bẫy:** Do bọc `escapeHtml()` lên `t.title`/`t.prompt` → bỏ `escapeHtml` ở 2 trường HTML nội bộ này và dùng `stripTags(t.title)` cho mục lục sidebar.
3. **Ô tìm kiếm bị ép hẹp (`75.65px`) trên iPhone `375px`:** Cho `.topbar-inner` xuống 2 hàng ở `< 768px` để `.search-wrap` rộng 100%.
4. **Nút chạm nhỏ hơn chuẩn cảm ứng (`36px < 44px`):** Tăng `min-height: 44px` cho `.done-toggle` và `.copy-ai-btn`.
5. **Bảng công thức Cheat Sheet tràn ngang trên Laptop/iPad:** Bỏ `white-space: nowrap` trên `.formula-cell`, đặt `min-width: 190px`.
6. **Tab thứ 3 bị cắt mép trên `375px`:** Điều chỉnh `.tab-btn { flex: 1 1 auto; padding: 8px 8px; font-size: 0.84rem; }` ở `< 768px`.
7. **Thay thế nhầm trong `app.js` khi thêm masthead:** `renderTraps()` vô tình nhận thêm `masthead` do trùng chuỗi mục tiêu → đã hoàn tác ngay về `els.root.innerHTML = intro + html;` và kiểm tra `node --check app.js`.
8. **Lỗi `Author identity unknown` khi commit lần đầu:** Đã cấu hình `user.name` và `user.email` cục bộ cho repo rồi commit/push thành công.

### Lỗi / rủi ro còn tồn tại
- Không phát hiện lỗi hiển thị hoặc chức năng chặn trên `375px`, `768px`, `1440px`.
- Ở màn hình siêu hẹp dưới `375px` (ví dụ `323px`), nhãn tab thứ 3 (`Bẫy & Đoán Code`) hơi chạm mép phải thanh tab cuộn ngang; từ `375px` trở lên hiển thị đủ cả 3 tab không bị cắt.
- Chưa test runtime ngắt mạng thực tế cho Service Worker (`khdl-study-v2`) và chưa xuất thử PDF thật từ `@media print`.

---

## 7. Các file đã chỉnh sửa gần đây

- **Commit `1d8ef92`** (`style: polish editorial paper palette, SVG brand mark, masthead and card elevation` — gần nhất):
  - `index.html`: thêm favicon SVG, brand mark SVG, cập nhật `theme-color` (`#F9F9F7` / `#0C111D`).
  - `styles.css`: tinh chỉnh bảng màu Editorial Paper, masthead, pill `CH 01`–`CH 12`, elevation & hover thẻ.
  - `app.js`: render masthead ở tab `chapters` và badge số chương.
  - `sw.js`: nâng `CACHE_NAME` từ `khdl-study-v1` lên `khdl-study-v2`.
- **Commit `58ee0ee`** (`feat: build responsive KHDL exam study guide for GitHub Pages`):
  - Khởi tạo toàn bộ 9 file được track (`.github/workflows/deploy-pages.yml`, `.gitignore`, `AGENT.md`, `SPEC.md`, `index.html`, `styles.css`, `data.js`, `app.js`, `sw.js`).
- **Chưa commit:** `TIEN_DO_PROJECT.md` (vừa tạo tại thư mục gốc).

---

## 8. Bước tiếp theo cần thực hiện

1. **Kiểm tra thủ công 2 mục cuối trên thiết bị thật (nếu cần):** Thử `Ctrl/Cmd + P` để xem trước bản in PDF và thử bật chế độ Offline trong DevTools (hoặc chế độ máy bay trên iPhone) để xác nhận `sw.js` (`khdl-study-v2`) phục vụ từ cache.
2. **Tùy chọn theo nhu cầu:** Chạy `/performance-optimization` để đo/tối ưu Core Web Vitals, bổ sung nội dung ôn thi mới, hoặc gửi câu hỏi trắc nghiệm KHDL để chữa đề theo `AGENT.md`.
