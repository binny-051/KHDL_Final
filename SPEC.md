# Spec: Sổ tay ôn thi Khoa học dữ liệu (KHDL_Final)

## Assumptions Made
1. Trang web chạy hoàn toàn phía client (static site HTML/CSS/JS thuần), không có backend hay build step.
2. Toàn bộ nội dung kiến thức, công thức, ví dụ code được trích xuất 100% từ 13 tệp tài liệu trong `reference/` (thông qua `graphify-out/texts/`), ưu tiên `Giáo trình.pdf` nếu có khác biệt diễn đạt nhỏ.
3. Triển khai lên GitHub Pages qua nhánh `main` của `https://github.com/binny-051/KHDL_Final.git`, loại trừ hoàn toàn `reference/` và `graphify-out/` khỏi Git.
4. Hỗ trợ trình duyệt hiện đại trên iOS Safari (iPhone/iPad), Chrome/Edge/Safari trên Laptop.

---

## 1. Objective
Xây dựng trang web **"Sổ tay ôn thi Khoa học dữ liệu (NEU)"** phục vụ ôn tập nhanh và tra cứu trước kỳ thi cuối kỳ trên **iPhone, iPad và Laptop**, bám sát **7 chuyên đề trọng tâm** trong `Review KHDL_Python.docx` và 3 tệp tổng hợp câu lệnh `.docx`, gồm 3 khu vực:
1. **Tóm tắt 7 chương** (tổng hợp cốt lõi + nhãn `Trọng tâm` trên các ý quan trọng).
2. **Bảng tra cứu nhanh (Cheat Sheet)** (3 công thức chuẩn hóa thang đo, 3 section câu lệnh Python/NumPy/Pandas, và kỹ thuật Tiền xử lý – Trực quan hóa Ch.5–7 kèm thanh chip lọc 1 chạm).
3. **Thẻ Bẫy & Đoán Output Code** (Active Recall: chạm vào thẻ để lật đáp án, bao quát toàn bộ 10 điểm dễ nhầm lẫn trong Phụ lục + bẫy trực quan hóa Ch.7).

### User Stories & Acceptance Criteria
- **Là sinh viên dùng iPhone (`375px`):** Tôi mở web bằng 1 tay, mở drawer mục lục hoặc gõ tìm kiếm mà màn hình không bị zoom hay tràn ngang, chạm trực tiếp vào thẻ bẫy để lật đáp án.
- **Là sinh viên ôn cấp tốc 10 phút trước giờ thi:** Tôi bật **Cram Mode** trên thanh công cụ để lọc ngay ~25 mục trọng tâm hay ra thi trên toàn trang.
- **Là sinh viên dùng iPad/Laptop:** Tôi xem mục lục ghim bên trái, đánh dấu chương đã ôn xong (lưu `localStorage`), copy ngữ cảnh thẻ hỏi AI (`AGENT.md`), hoặc bấm in (`Cmd/Ctrl + P`) ra PDF gọn đẹp.
- **Khi mất mạng ở phòng chờ thi:** Service Worker (`sw.js`) dùng chiến lược `network-first` giúp tải lại trang đã truy cập từ cache mà vẫn nhận bản cập nhật mới nhất khi có mạng.

---

## 2. Tech Stack
- **Markup / Styling / Logic:** HTML5, CSS3 (Custom Properties, Grid/Flexbox, `@media print`, `prefers-reduced-motion`), Vanilla JavaScript (ES2020+, zero external runtime dependencies).
- **Fonts:** `Atkinson Hyperlegible` (nội dung) + `JetBrains Mono` (code/công thức) qua Google Fonts kèm fallback `system-ui` và `monospace`.
- **Icons:** Inline Lucide-style SVG (không dùng emoji làm icon).
- **Offline:** Service Worker (`sw.js`, `network-first`).
- **Hosting & CI/CD:** GitHub Pages qua `.github/workflows/deploy-pages.yml` (Node/build-free artifact upload).

---

## 3. Commands
```powershell
# Chạy server cục bộ để kiểm tra hiển thị và Service Worker
python -m http.server 8080

# Kiểm tra không có tệp nặng/tài liệu gốc bị track trong Git
git status
git ls-files

# Đẩy mã nguồn lên GitHub Pages (nhánh main)
git add .
git commit -m "feat: build responsive KHDL exam study guide for GitHub Pages"
git push -u origin main
```

---

## 4. Project Structure
```text
.
├── .github/
│   └── workflows/
│       └── deploy-pages.yml   # GitHub Actions deploy tĩnh lên GitHub Pages
├── .gitignore                 # Loại trừ reference/, graphify-out/, .DS_Store, Thumbs.db
├── AGENT.md                   # Cố vấn chữa đề trắc nghiệm (đã tạo)
├── SPEC.md                    # Tài liệu đặc tả này
├── index.html                 # Khung HTML5 ngữ nghĩa, viewport-fit=cover
├── styles.css                 # Design tokens Light/Dark, layout 3 breakpoint, @media print
├── data.js                    # Dữ liệu 12 chương, Cheat Sheet, Thẻ Bẫy & Output Code (100% từ reference/)
├── app.js                     # Render, chuyển tab, tìm kiếm (/), Cram Mode, lật thẻ, localStorage
├── sw.js                      # Service Worker network-first
├── reference/                 # [GITIGNORED] 13 PDF gốc (~33.54 MB)
└── graphify-out/              # [GITIGNORED] Knowledge graph & văn bản trích xuất
```

---

## 5. Code Style
- JS thuần rõ ràng, tách dữ liệu (`data.js`) khỏi logic DOM (`app.js`), mọi chuỗi render từ dữ liệu động phải escape HTML khi cần hoặc tạo DOM an toàn để tránh XSS.
- CSS dùng biến ngữ nghĩa (`--bg-page`, `--bg-surface`, `--text-primary`, `--accent`, `--warn`), không hardcode màu rải rác.

```javascript
// Ví dụ quy ước viết code trong app.js
function toggleRevealCard(cardEl) {
  const isOpen = cardEl.getAttribute('data-revealed') === 'true';
  cardEl.setAttribute('data-revealed', String(!isOpen));
  cardEl.setAttribute('aria-expanded', String(!isOpen));
}
```

---

## 6. Testing Strategy
1. **Kiểm tra dữ liệu & cú pháp:** Tải trang qua `python -m http.server 8080`, xác nhận Console = 0 lỗi, Network = 0 lỗi 404, tất cả 12 chương, bảng Cheat Sheet và thẻ Bẫy render đầy đủ.
2. **Kiểm tra Responsive thực tế (3 kích thước chuẩn):**
   - **iPhone (`375×812`):** `document.documentElement.scrollWidth <= window.innerWidth` (không tràn ngang), nút/thẻ chạm >= `44×44px`, drawer mục lục đóng/mở được, ô tìm kiếm `font-size >= 16px`.
   - **iPad (`768×1024`):** Sidebar/drawer và bảng cuộn ngang hiển thị cân đối.
   - **Laptop (`1440×900`):** Sidebar trái ghim cố định, cột đọc giới hạn `65–72ch`, phím tắt `/` focus vào ô tìm kiếm.
3. **Kiểm tra tương tác:** Bật/tắt Cram Mode, chạm lật đáp án thẻ bẫy, copy ngữ cảnh hỏi AI, chuyển Dark/Light mode, tích "Đã ôn xong" rồi reload trang xác nhận `localStorage` giữ nguyên trạng thái.
4. **Kiểm tra Git & Deploy:** `git ls-files` không chứa `reference/` hay `graphify-out/`; `git push -u origin main` thành công.

---

## 7. Boundaries
- **Always do:**
  - Đối chiếu 100% nội dung học thuật với `graphify-out/texts/*.txt`.
  - Giữ thanh công cụ tối giản (Tìm kiếm, Cram Mode, Dark/Light, Mục lục).
  - Kiểm tra responsive cả 3 kích thước màn hình và kiểm tra `git ls-files` trước khi push.
- **Ask first:**
  - Nếu muốn thêm thư viện ngoài (như KaTeX/Chart.js) hoặc thêm tính năng quiz chấm điểm.
  - Nếu muốn đẩy thêm tệp nào ngoài thư mục gốc lên GitHub.
- **Never do:**
  - Không commit thư mục `reference/` hay `graphify-out/` lên GitHub.
  - Không tự bịa ví dụ code, công thức hay kiến thức ngoài `reference/`.
  - Không dùng gradient tím, glassmorphism, glow, hoặc emoji thay cho SVG icon.

---

## 8. Success Criteria
- [x] Trang tải hoàn chỉnh không lỗi console/404 tại `http://localhost:8080`.
- [x] Không tràn ngang ở `375px`, `768px`, `1440px`; Cram Mode, Tìm kiếm (`/`), Lật thẻ, Copy AI, Dark Mode, `localStorage` và `@media print` đều hoạt động.
- [x] Toàn bộ 12 chương + Cheat Sheet + Thẻ Bẫy khớp 100% kiến thức trong `reference/`.
- [x] `git ls-files` sạch (không có `reference/` và `graphify-out/`), push thành công lên `https://github.com/binny-051/KHDL_Final.git` nhánh `main`.

---

## Open Questions
1. Bạn có muốn giữ `AGENT.md` và `SPEC.md` trong repo GitHub (nhẹ, chỉ vài KB) hay đưa luôn vào `.gitignore`?
2. Bạn đã bật sẵn *Settings → Pages → Source: GitHub Actions* trên repo `KHDL_Final` chưa, hay để tôi nhắc bước bật 1 lần sau khi push?
