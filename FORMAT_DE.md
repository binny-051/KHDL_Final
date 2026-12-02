# Phân tích Format Đề Thi & Bản Đồ Kiến Thức Trọng Tâm (KHDL)

Tài liệu này tổng hợp **cách ra đề, cơ chế gài bẫy** và **bản đồ chương/kiến thức** rút ra từ các câu hỏi trắc nghiệm mẫu người dùng đã gửi (tính đến hiện tại: **5 câu**). Không chép nguyên văn câu hỏi thi; dùng làm căn cứ để cập nhật mục `Cheat Sheet` trên web khi người dùng yêu cầu.

---

## 1. Đặc điểm trình bày & hình thức câu hỏi
- **Hình thức:** Trắc nghiệm 1 đáp án đúng (3–4 lựa chọn).
- **Xáo trộn phương án:** LMS có thể đảo thứ tự chữ cái lựa chọn (ví dụ `B, D, A, C`), cần đọc đúng nội dung đi kèm chữ cái thay vì nhớ vị trí.
- **Định dạng đoạn mã:** Code minh họa ngắn thường bị gộp trên 1 dòng do mất ký tự xuống dòng; khi phân tích cần tách câu lệnh rõ ràng trước khi đánh giá kết quả.

---

## 2. Cách triển khai câu hỏi & cơ chế gài bẫy

| Dạng triển khai | Cách đặt vấn đề | Cách tạo phương án nhiễu (Bẫy) |
|---|---|---|
| **1. Đoán Output / Kiểu dữ liệu** | Đưa đoạn code ngắn 2–3 dòng (khởi tạo biến, phép toán hoặc gọi thuộc tính/hàm) rồi hỏi kết quả `print(...)`. | • Trộn kết quả của thao tác gần giống (ví dụ `/` vs `//`, mảng 1D vs 2D).<br>• Gài bẫy **lỗi giả** (`Lỗi` / `Lỗi TypeError`) cho trường hợp thực tế chạy hợp lệ.<br>• Đổi cấu trúc kiểu trả về (`tuple` vs `list`, `int` vs `float`). |
| **2. Chọn cú pháp / Tham số API** | Nêu một mục tiêu thao tác dữ liệu cụ thể, yêu cầu chọn biểu thức slicing hoặc phương thức đúng. | • Giữ nguyên khung cú pháp, chỉ đổi dấu/tham số (`::1` vs `::-1`, `-1:` vs `::-1`, sai cú pháp `:::`). |
| **3. Đọc hiểu hành vi câu lệnh** | Trích **nguyên văn** một câu lệnh mẫu từ giáo trình/slide rồi hỏi câu lệnh đó chọn/tạo ra gì bằng tiếng Việt. | • Phương án đúng mô tả đủ **kiểu trả về + cơ chế** (`DataFrame con` + `theo vị trí`).<br>• Phương án nhiễu viết **mơ hồ thiếu từ khóa** (dễ nhầm vị trí với nhãn), **bẫy ghép cặp tọa độ** thay vì tích Descartes, hoặc gài lựa chọn `Báo lỗi`. |

---

## 3. Bản đồ Chương & Mảng kiến thức trọng tâm (theo 7 chuyên đề `Review KHDL_Python.docx`)

### Chương 2: Lập trình Python cơ bản & Cấu trúc dữ liệu *(PDF Ch.4 / Giáo trình Ch.2)* — `2 câu`
- **Toán tử số học & kiểu dữ liệu (`2.1`):**
  - Hành vi ép kiểu ngầm định của phép chia `/` (luôn trả về `float`, kể cả chia hết `int / int`) đối chiếu với `//` (giữ `int` khi cả 2 toán hạng là `int`).
  - Hàm `type(...)` và chuỗi định dạng lớp `<class '...'>`.
- **Cấu trúc tuần tự & tính bất biến (`2.2`):**
  - Phân biệt `mutable` (`list`) và `immutable` (`tuple`, `str`): sửa phần tử bên trong `list` nằm trong `tuple` là hợp lệ; gán trực tiếp phần tử của `tuple` mới sinh `TypeError`.
  - Cú pháp slicing tổng quát `[start:stop:step]`, đặc biệt bước nhảy âm `[::-1]` để đảo ngược thứ tự dãy/mảng.

### Chương 3: Tính toán số học với thư viện NumPy *(PDF Ch.5 / Giáo trình Ch.4)* — `2 câu`
- **Khởi tạo & thuộc tính `ndarray` (`3.1`):**
  - Cách ánh xạ danh sách lồng nhau thành mảng 2D và giá trị trả về của thuộc tính `.shape` (dạng `tuple` `(số_hàng, số_cột)` phân biệt với mảng 1D `(n,)`).
- **Slicing trên mảng (`3.2`):**
  - Đảo ngược thứ tự phần tử mảng bằng slicing bước nhảy âm `[::-1]` *(lưu ý: slicing NumPy trả View)*.

### Chương 4: Thao tác dữ liệu cốt lõi với Pandas *(PDF Ch.6 / Giáo trình Ch.5)* — `1 câu`
- **Truy xuất dữ liệu DataFrame với `.loc` và `.iloc` (`4.2`):**
  - `.iloc[rows, cols]` chọn theo **vị trí số nguyên** (`0`-based), khác `.loc` chọn theo nhãn tên.
  - Truyền 2 danh sách chỉ số (ví dụ `[r1, r2], [c1, c2, c3]`) trả về **DataFrame con** là giao của toàn bộ các hàng và cột được chọn theo đúng thứ tự liệt kê (không phải ghép từng cặp tọa độ, và không báo lỗi).

### Các chương chưa có mẫu câu hỏi trong tập đã gửi
- `CH 01` (Tổng quan KHDL), `CH 05` (I/O & Tiền xử lý), `CH 06` (MultiIndex, Merge, Reshaping), `CH 07` (Trực quan hóa Matplotlib & Seaborn) — sẽ cập nhật bổ sung ngay khi có câu hỏi mới.

---

## 4. Trạng thái đồng bộ lên `Cheat Sheet`
- Đã cập nhật lên tab `Cheat Sheet` trong `data.js`: 3 công thức chuẩn hóa thang đo (Ch.5), 3 section câu lệnh (`Python`, `NumPy`, `Pandas` kèm bẫy kiểu trả về & tính khả biến), mục `Tiền xử lý, Tái cấu trúc & Trực quan hóa (Ch.5–7)` và thanh chip lọc nhanh 1 chạm.
