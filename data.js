window.STUDY_DATA = {
  chapters: [
    {
      id: "ch-1",
      num: 1,
      title: "Chương 1: Các khái niệm cơ bản trong Khoa học dữ liệu",
      source: "1. Các khái niệm cơ bản...pdf & Giáo trình Ch.1",
      bullets: [
        {
          cram: true,
          text: "<strong>3 trụ cột KHDL:</strong> Giao thoa giữa <em>Toán học &amp; Thống kê</em>, <em>Khoa học máy tính</em> và <em>Kiến thức chuyên môn (Domain Knowledge)</em> để khai thác giá trị ra quyết định."
        },
        {
          cram: true,
          text: "<strong>Chu trình KHDL 7 bước:</strong> (1) Xác định bài toán → (2) Thu thập → (3) Khai phá → (4) Xử lý dữ liệu (~70–80% thời gian) → (5) Xây dựng mô hình → (6) Đánh giá → (7) Triển khai &amp; giám sát."
        },
        {
          cram: true,
          text: "<strong>Đặc thù trong Kinh tế &amp; Kinh doanh:</strong> Dữ liệu phản ánh hành vi con người (chủ quan, bất cân xứng thông tin), nên ưu tiên <strong>khả năng giải thích (interpretability)</strong> và minh bạch hơn mô hình hộp đen thuần túy."
        },
        {
          cram: false,
          text: "<strong>Phân loại theo cấu trúc:</strong> Có cấu trúc (bảng SQL, Excel, CSV), Bán cấu trúc (JSON, XML, Email — có thẻ phân cấp nhưng không cố định lược đồ), Phi cấu trúc (ảnh, video, PDF, văn bản mạng xã hội — lưu ở NoSQL/Data Lake)."
        },
        {
          cram: true,
          text: "<strong>ETL vs ELT:</strong> <code>ETL</code> (Extract–Transform–Load) biến đổi/làm sạch <em>trước khi</em> nạp vào kho; <code>ELT</code> nạp dữ liệu thô thẳng vào kho hiện đại (BigQuery, Redshift, Snowflake) rồi biến đổi <em>sau</em>."
        },
        {
          cram: false,
          text: "<strong>Batch vs Streaming &amp; CDC:</strong> <code>Batch</code> xử lý theo lô định kỳ; <code>Streaming</code> xử lý gần thời gian thực (Kafka, Spark Streaming). <code>CDC (Change Data Capture)</code> chỉ cập nhật thay đổi thêm/sửa/xóa qua cơ chế <em>Push</em> hoặc <em>Pull</em>."
        },
        {
          cram: false,
          text: "<strong>Vai trò nghề nghiệp:</strong> <code>Data Engineer</code> (hạ tầng, pipeline), <code>Data Analyst</code> (khai phá, dashboard, storytelling), <code>Data Scientist</code> (mô hình dự báo), <code>ML/MLOps Engineer</code> (triển khai &amp; vận hành)."
        }
      ],
      textbookNote: "Giáo trình Ch.1 nhấn mạnh 3 nhánh chuyên sâu: Kỹ thuật dữ liệu (Data Engineering), Phân tích dữ liệu (Data Analytics) và Học máy (Machine Learning: Có giám sát, Không giám sát, Tăng cường)."
    },
    {
      id: "ch-2",
      num: 2,
      title: "Chương 2: Quy trình và công cụ trong Phân tích dữ liệu",
      source: "2. Quy trình và công cụ...pdf & Giáo trình Ch.1.3",
      bullets: [
        {
          cram: true,
          text: "<strong>Chu trình Phân tích dữ liệu 4 bước:</strong> (1) Xác định dữ liệu cần phân tích → (2) Chuẩn bị và xử lý → (3) Phân tích dữ liệu → (4) Truyền đạt kết quả."
        },
        {
          cram: true,
          text: "<strong>4 cấp độ phân tích (tăng dần giá trị):</strong> <em>Mô tả (Descriptive)</em>: Chuyện gì đã xảy ra? → <em>Chẩn đoán (Diagnostic)</em>: Tại sao? (t-test, ANOVA, Pearson, hồi quy) → <em>Dự báo (Predictive)</em>: Sẽ xảy ra gì? → <em>Định hướng hành động (Prescriptive)</em>: Nên làm gì? (tối ưu hóa toán học, kịch bản)."
        },
        {
          cram: true,
          text: "<strong>5 tiêu chí chất lượng &amp; kiểm định dữ liệu:</strong> <code>Completeness</code> (đầy đủ), <code>Accuracy</code> (chính xác), <code>Consistency</code> (nhất quán), <code>Uniqueness</code> (duy nhất), <code>Timeliness</code> (kịp thời)."
        },
        {
          cram: false,
          text: "<strong>Nguồn dữ liệu &amp; Quản trị:</strong> Sơ cấp (ERP, CRM, POS, khảo sát), Thứ cấp (GSO, World Bank, IMF), Bên thứ ba. Quản trị dữ liệu gồm tuân thủ pháp lý (GDPR), bảo mật và quyền riêng tư."
        },
        {
          cram: false,
          text: "<strong>Công cụ xử lý &amp; kiểm định trong bài:</strong> <code>groupby().agg(Tên='hàm')</code> tổng hợp theo nhóm; <code>scipy.stats.ttest_ind(g1, g2, equal_var=False)</code> thực hiện Welch's t-test khi phương sai hai nhóm khác nhau; <code>pearsonr(x, y)</code> trả về <code>(r, p_value)</code>."
        },
        {
          cram: false,
          text: "<strong>Data Storytelling:</strong> Truyền đạt kết quả phải xác định đúng đối tượng, cấu trúc top-down/bottom-up, minh bạch giả định và đảm bảo 3 yếu tố: thẩm mỹ, truyền đạt và chính xác."
        }
      ],
      textbookNote: "Quy trình xử lý dữ liệu gồm 4 bước: Khai phá → Biến đổi (JOIN/UNION/PIVOT/MELT, chuẩn hóa, làm sạch, làm giàu) → Kiểm định → Công bố (kèm metadata và nhật ký xử lý)."
    },
    {
      id: "ch-3",
      num: 3,
      title: "Chương 3: Tổng quan về xây dựng mô hình trên dữ liệu",
      source: "3. Tổng quan về xây dựng mô hình...pdf & Giáo trình Ch.1.4",
      bullets: [
        {
          cram: true,
          text: "<strong>Mô hình tổng quát:</strong> <code>Y = f(X) + ε</code> với <code>E(ε) = 0</code>, <code>V(ε) = σ²</code>. Học máy ước lượng trực tiếp <code>f(X)</code> từ dữ liệu thay cho hệ quy tắc thủ công <code>if-else</code>."
        },
        {
          cram: true,
          text: "<strong>Chia Train/Test &amp; Overfitting:</strong> Không bao giờ đánh giá trên chính dữ liệu huấn luyện. Dùng <code>train_test_split(..., random_state=...)</code> trộn ngẫu nhiên vì dữ liệu gốc có thể đang xếp theo nhãn (như bộ Iris)."
        },
        {
          cram: true,
          text: "<strong>Scikit-learn Estimator API:</strong> Đầu vào <code>X</code> bắt buộc là mảng 2D dạng <code>(n_samples, n_features)</code>. Chuẩn 3 phương thức: <code>.fit(X, y)</code>, <code>.predict(X)</code>, <code>.score(X_test, y_test)</code> (và <code>.predict_proba(X)</code> cho xác suất)."
        },
        {
          cram: false,
          text: "<strong>Đồng bộ đặc trưng Train/Test &amp; Ma trận thưa:</strong> Dùng <code>pd.get_dummies(df, drop_first=True)</code> rồi <code>align(join='left', axis=1)</code> để tập Test khớp cột tập Train. Dữ liệu nhiều số 0 lưu bằng <code>scipy.sparse.csr_matrix</code>."
        },
        {
          cram: true,
          text: "<strong>Đánh đổi Dự báo vs Giải thích:</strong> Mô hình tham số (Linear/Logistic Regression) dễ giải thích hệ số; mô hình phi tham số / ensemble (Random Forest) dự báo mạnh hơn nhưng khó diễn giải trực tiếp."
        },
        {
          cram: false,
          text: "<strong>Xử lý mất cân bằng lớp:</strong> Không chỉ dựa vào Accuracy; dùng <code>class_weight='balanced'</code>, Confusion Matrix (<code>TP, TN, FP [Loại I], FN [Loại II]</code>), Precision, Recall và F1-score."
        }
      ],
      textbookNote: "Khi làm sạch chuỗi số có dấu chấm phân cách hàng nghìn bằng pandas, phải truyền <code>.str.replace('.', '', regex=False)</code> để dấu chấm không bị hiểu là ký tự đại diện mọi ký tự."
    },
    {
      id: "ch-4",
      num: 4,
      title: "Chương 4: Python cơ bản",
      source: "4. Python cơ bản...pdf & Giáo trình Ch.2",
      bullets: [
        {
          cram: true,
          text: "<strong>Khả biến (Mutable) vs Bất biến (Immutable):</strong> <code>list</code>, <code>dict</code>, <code>set</code> là <strong>mutable</strong> (sửa tại chỗ được, truyền vào hàm dễ gây <em>side effect</em>). <code>str</code>, <code>tuple</code>, <code>int</code>, <code>float</code> là <strong>immutable</strong> (sửa phần tử gây <code>TypeError</code>)."
        },
        {
          cram: true,
          text: "<strong>Indexing &amp; Slicing:</strong> Chỉ số bắt đầu từ <code>0</code>, chỉ số âm đếm từ cuối (<code>-1</code>). Cắt lát <code>seq[start:stop]</code> <strong>lấy <code>start</code>, bỏ <code>stop</code></strong>. <code>set</code> không có thứ tự nên không hỗ trợ indexing."
        },
        {
          cram: true,
          text: "<strong>Toán tử chia &amp; So sánh:</strong> Phép <code>/</code> <strong>luôn trả về <code>float</code></strong> (vd <code>6 / 3 == 2.0</code>), <code>//</code> chia lấy phần nguyên (làm tròn xuống). <code>==</code> so sánh giá trị, <code>is</code> so sánh cùng đối tượng trong bộ nhớ."
        },
        {
          cram: false,
          text: "<strong>Truthiness &amp; Khởi tạo rỗng:</strong> Giá trị sai khi ép bool gồm <code>None</code>, <code>False</code>, <code>0</code>, <code>0.0</code> và cấu trúc rỗng <code>''</code>, <code>()</code>, <code>[]</code>, <code>{}</code>, <code>set()</code>. Lưu ý: <code>{}</code> tạo <strong>dict rỗng</strong>, phải dùng <code>set()</code> để tạo tập hợp rỗng."
        },
        {
          cram: false,
          text: "<strong>Dictionary &amp; Vòng lặp:</strong> Key của <code>dict</code> phải là kiểu bất biến (<code>tuple</code> được, <code>list</code> báo lỗi). Dùng <code>zip()</code> ghép cặp, <code>enumerate()</code> lấy chỉ số, List/Dict comprehension <code>[x*2 for x in a if x&gt;0]</code>."
        },
        {
          cram: false,
          text: "<strong>Hàm &amp; Tham số:</strong> Tham số tùy chọn (có giá trị mặc định) phải đứng <strong>sau</strong> tham số bắt buộc. Hàm không có <code>return</code> trả về <code>None</code>. Hỗ trợ <code>*args</code> (tuple), <code>**kwargs</code> (dict) và <code>lambda</code>."
        }
      ],
      textbookNote: "Giáo trình Ch.2: Python là ngôn ngữ thông dịch, kiểu động (dynamic typing), dùng thụt lề (4 dấu cách) để phân tách khối lệnh."
    },
    {
      id: "ch-5",
      num: 5,
      title: "Chương 5: Kiến thức cơ bản về NumPy",
      source: "5. Kiến thức cơ bản về NumPy...pdf & Giáo trình Ch.4.1",
      bullets: [
        {
          cram: true,
          text: "<strong><code>ndarray</code> &amp; Vectorization:</strong> Mảng N chiều bắt buộc <strong>cùng một kiểu dữ liệu (<code>dtype</code>)</strong>. Phép toán thực hiện đồng loạt không cần vòng lặp <code>for</code>, nhanh hơn Python list hàng chục lần."
        },
        {
          cram: true,
          text: "<strong>View vs Copy (Bẫy kinh điển):</strong> <strong>Slicing</strong> (<code>arr[5:8]</code>, <code>.T</code>, <code>.transpose()</code>) trả về <strong>View</strong> dùng chung bộ nhớ (sửa view làm đổi mảng gốc). <strong>Boolean indexing</strong>, <strong>Fancy indexing</strong> và <code>.astype()</code> luôn trả về <strong>Copy</strong>."
        },
        {
          cram: true,
          text: "<strong>Toán tử Boolean &amp; Broadcasting:</strong> Trên mảng NumPy bắt buộc dùng <code>&amp;</code>, <code>|</code>, <code>~</code> kèm dấu ngoặc cho từng điều kiện (không dùng <code>and</code>, <code>or</code>). Phép toán giữa mảng với vô hướng hoặc hai mảng tương thích kích thước dùng cơ chế <em>Broadcasting</em>."
        },
        {
          cram: false,
          text: "<strong>Tạo mảng &amp; Chú ý <code>empty</code>:</strong> <code>np.array</code> mặc định sao chép; <code>np.asarray</code> không sao chép nếu đã là <code>ndarray</code> cùng <code>dtype</code>; <code>np.empty</code> cấp phát bộ nhớ chưa khởi tạo (chứa giá trị rác)."
        },
        {
          cram: true,
          text: "<strong>Hàm &amp; Đại số tuyến tính:</strong> <code>np.where(cond, x, y)</code> thay <code>if-else</code> vector hóa. Nhân ma trận dùng <code>A @ B</code> hoặc <code>np.dot(A, B)</code> (toán tử <code>*</code> trên mảng 2D là nhân từng phần tử). <code>arr.sort()</code> sửa tại chỗ, <code>np.sort(arr)</code> trả bản sao."
        },
        {
          cram: false,
          text: "<strong>Thống kê theo trục &amp; Tập hợp:</strong> <code>axis=0</code> tính dọc theo cột (qua các hàng), <code>axis=1</code> tính ngang theo hàng (qua các cột). Sinh số ngẫu nhiên nên dùng <code>np.random.default_rng(seed=...)</code>."
        }
      ],
      textbookNote: "Fancy indexing với 2 mảng chỉ số (vd <code>arr[[1,5], [0,3]]</code>) trả về mảng 1 chiều gồm các cặp tọa độ; muốn lấy khối hình chữ nhật phải dùng <code>np.ix_</code>."
    },
    {
      id: "ch-6",
      num: 6,
      title: "Chương 6: Giới thiệu về pandas",
      source: "6. Giới thiệu về pandas...pdf & Giáo trình Ch.4.2–4.3",
      bullets: [
        {
          cram: true,
          text: "<strong><code>Series</code> vs <code>DataFrame</code>:</strong> <code>Series</code> là mảng 1D có nhãn chỉ số; <code>DataFrame</code> là bảng 2D trong đó <strong>mỗi cột có thể mang <code>dtype</code> khác nhau</strong> (khác NumPy đồng nhất)."
        },
        {
          cram: true,
          text: "<strong><code>loc</code> vs <code>iloc</code> &amp; Bẫy cắt lát nhãn:</strong> <code>loc</code> chọn theo <strong>nhãn</strong>, <code>iloc</code> chọn theo <strong>vị trí số nguyên</strong>. Đặc biệt: cắt lát Series theo nhãn (<code>obj['b':'c']</code>) <strong>bao gồm cả điểm cuối <code>'c'</code></strong>, ngược với cắt lát số nguyên."
        },
        {
          cram: true,
          text: "<strong>Tự động căn chỉnh chỉ số (Index Alignment):</strong> Phép cộng/trừ giữa 2 Series hoặc 2 DataFrame lấy <strong>hợp (union)</strong> các nhãn và chèn <code>NaN</code> tại nhãn không khớp (khắc phục bằng <code>.add(other, fill_value=0)</code>)."
        },
        {
          cram: false,
          text: "<strong>Broadcasting DataFrame – Series:</strong> Mặc định phép toán khớp <code>index</code> của Series với <strong><code>columns</code></strong> của DataFrame và lan truyền xuống các hàng. Muốn khớp theo hàng để trừ ngang qua các cột phải dùng <code>df.sub(s, axis='index')</code>."
        },
        {
          cram: false,
          text: "<strong><code>pd.Index</code> &amp; <code>reindex</code> / <code>apply</code>:</strong> <code>Index</code> bất biến nhưng <strong>cho phép chứa nhãn trùng lặp</strong> (chọn nhãn trùng trả về tất cả dòng khớp). <code>apply(f)</code> mặc định chạy theo từng cột (<code>axis=0</code>)."
        },
        {
          cram: false,
          text: "<strong>Sắp xếp &amp; Thống kê mô tả:</strong> Các hàm <code>sum</code>, <code>mean</code>, <code>describe</code>, <code>cov</code>, <code>corr</code> mặc định bỏ qua <code>NaN</code> (<code>skipna=True</code>). <code>sort_values</code> đặt <code>NaN</code> ở cuối (đổi lên đầu bằng <code>na_position='first'</code>); <code>idxmax()</code> trả về tên nhãn, <code>rank()</code> mặc định <code>method='average'</code>."
        }
      ],
      textbookNote: "Truy xuất cột <code>df['col']</code> trả về view tham chiếu trực tiếp đến DataFrame; nếu muốn tách riêng không ảnh hưởng bảng gốc cần gọi <code>.copy()</code>."
    },
    {
      id: "ch-7",
      num: 7,
      title: "Chương 7: Nhập và lưu trữ dữ liệu",
      source: "7. Nhập và lưu trữ dữ liệu...pdf & Giáo trình Ch.6–7",
      bullets: [
        {
          cram: true,
          text: "<strong><code>pd.read_csv</code> &amp; tham số hay thi:</strong> Mặc định dòng 0 là tên cột (<code>header=0</code>); file không có tiêu đề dùng <code>header=None</code> hoặc truyền <code>names=[...]</code>. Chọn cột chỉ số bằng <code>index_col</code>; tách khoảng trắng bất kỳ bằng regex <code>sep='\\s+'</code>."
        },
        {
          cram: true,
          text: "<strong>Xử lý NA khi đọc file:</strong> Pandas tự chuyển <code>NA</code>, <code>NaN</code>, <code>NULL</code>, ô trống thành <code>NaN</code>. Dùng <code>na_values=...</code> để bổ sung giá trị coi là thiếu; đặt <code>keep_default_na=False</code> nếu muốn tắt danh sách mặc định."
        },
        {
          cram: true,
          text: "<strong>Đọc file dung lượng lớn:</strong> Dùng <code>nrows=N</code> đọc N dòng đầu, hoặc <code>chunksize=1000</code> trả về <code>TextFileReader</code> để duyệt từng khối (kết hợp <code>.add(..., fill_value=0)</code>) tránh tràn RAM. Ghi CSV gọn bằng <code>to_csv(..., index=False)</code>."
        },
        {
          cram: false,
          text: "<strong>JSON &amp; Web Scraping:</strong> <code>json.loads()</code> chuyển chuỗi JSON thành dict/list (<code>null</code> ↔ <code>None</code>), <code>json.dumps()</code> làm ngược lại. <code>pd.read_html(url)</code> trích mọi thẻ <code>&lt;table&gt;</code> thành list các DataFrame (dùng <code>lxml</code> / <code>BeautifulSoup4</code>)."
        },
        {
          cram: false,
          text: "<strong>Excel, Web API &amp; SQL:</strong> Đọc nhiều sheet Excel nhanh hơn bằng <code>pd.ExcelFile(...).parse(sheet_name)</code>. Gọi API dùng <code>requests.get(url)</code> → <code>.raise_for_status()</code> → <code>.json()</code>. Kết nối SQL qua <code>sqlite3</code> hoặc <code>sqlalchemy.create_engine</code> + <code>pd.read_sql</code>."
        },
        {
          cram: false,
          text: "<strong>Định dạng nhị phân:</strong> HDF5, Feather, ORC, Parquet, Pickle giúp đọc/ghi nhanh hơn text và giữ nguyên kiểu dữ liệu."
        }
      ],
      textbookNote: "Giáo trình Ch.6 bao gồm thêm đọc XML / RSS Feed bằng <code>requests.get</code> kết hợp <code>BeautifulSoup(res.content, 'xml')</code>."
    },
    {
      id: "ch-8",
      num: 8,
      title: "Chương 8: Làm sạch và chuẩn bị dữ liệu",
      source: "8. Làm sạch và chuẩn bị dữ liệu...pdf & Giáo trình Ch.8–9",
      bullets: [
        {
          cram: true,
          text: "<strong>3 cơ chế dữ liệu thiếu (Giáo trình Ch.8):</strong> <code>MCAR</code> (thiếu hoàn toàn ngẫu nhiên), <code>MAR</code> (thiếu phụ thuộc vào biến khác quan sát được), <code>MNAR</code> (thiếu phụ thuộc vào chính giá trị bị thiếu)."
        },
        {
          cram: true,
          text: "<strong>Chiến lược xử lý Missing Data:</strong> <code>dropna(axis, how='any'/'all', thresh)</code>, <code>fillna(value/dict/ffill/bfill)</code>. Theo Giáo trình: thiếu &lt;5% dùng Mean/Median; 5–20% có tương quan dùng <code>KNNImputer</code>; &gt;20% cân nhắc bỏ cột."
        },
        {
          cram: true,
          text: "<strong>Chuẩn hóa thang đo (Scaling):</strong> <code>MinMaxScaler</code> đưa về <code>[0, 1]</code> (rất nhạy outliers); <code>StandardScaler</code> (Z-score: mean=0, std=1); <code>RobustScaler</code> dùng <strong>Median và IQR</strong> nên bền vững trước outliers."
        },
        {
          cram: true,
          text: "<strong><code>pd.cut</code> vs <code>pd.qcut</code>:</strong> <code>pd.cut</code> chia khoảng theo độ rộng/biên cố định (số mẫu mỗi nhóm có thể lệch); <code>pd.qcut</code> chia theo phân vị để <strong>số lượng mẫu mỗi nhóm gần bằng nhau</strong>."
        },
        {
          cram: false,
          text: "<strong>Trùng lặp, Ánh xạ &amp; Outliers:</strong> <code>duplicated()</code>, <code>drop_duplicates(subset, keep='last')</code>; biến đổi qua <code>map()</code>, <code>replace()</code>, <code>rename()</code>. Phát hiện/chặn outliers trong bài giảng bằng lọc <code>data.abs() &gt; 3</code> và chặn <code>np.sign(data) * 3</code>."
        },
        {
          cram: false,
          text: "<strong>Mã hóa phân loại, Regex &amp; Categorical:</strong> <code>LabelEncoder</code> cho biến thứ bậc (ordinal); <code>OneHotEncoder</code> / <code>pd.get_dummies(drop_first=True)</code> cho biến định danh (nominal) tránh đa cộng tuyến. Regex <code>re.search</code> (tìm mọi nơi) vs <code>re.match</code> (chỉ đầu chuỗi). Kiểu <code>category</code> lưu bằng <code>codes</code> giúp giảm RAM và tăng tốc <code>groupby</code>."
        }
      ],
      textbookNote: "Giáo trình Ch.8 giới thiệu công thức khoảng cách <code>nan_euclidean</code> trong <code>KNNImputer</code> và phương pháp Random Forest Imputation cho quan hệ phi tuyến phức tạp."
    },
    {
      id: "ch-9",
      num: 9,
      title: "Chương 9: Sắp xếp và biến đổi dữ liệu",
      source: "9. Sắp xếp và biến đổi dữ liệu...pdf & Giáo trình Ch.10–11",
      bullets: [
        {
          cram: true,
          text: "<strong>Chỉ số phân cấp (<code>MultiIndex</code>):</strong> Biểu diễn nhiều chiều trên 1 trục; hỗ trợ partial indexing (<code>data['b']</code>, <code>data.loc[:, 1]</code>), <code>swaplevel()</code>, <code>sort_index(level=0)</code> (sắp cấp ngoài cùng tăng hiệu suất). Chuyển cột ↔ index bằng <code>set_index()</code> và <code>reset_index()</code>."
        },
        {
          cram: true,
          text: "<strong><code>pd.merge</code> (SQL-style Join):</strong> Gộp theo cột khóa chung; tham số <code>how</code> gồm <code>'inner'</code> (mặc định, lấy giao), <code>'left'</code>, <code>'right'</code>, <code>'outer'</code> (lấy hợp, điền NA). Quan hệ nhiều–nhiều tạo tích Descartes. Khóa khác tên dùng <code>left_on</code>/<code>right_on</code>."
        },
        {
          cram: true,
          text: "<strong><code>pd.concat</code> vs <code>combine_first</code>:</strong> <code>concat</code> nối dọc (<code>axis='index'</code>, mặc định) hoặc ngang (<code>axis='columns'</code>), mặc định <code>join='outer'</code> (dùng <code>ignore_index=True</code> để đánh lại số <code>0..n-1</code>). <code>combine_first</code> bù giá trị <code>NaN</code> của bảng 1 bằng bảng 2."
        },
        {
          cram: true,
          text: "<strong><code>stack()</code> vs <code>unstack()</code>:</strong> <code>stack()</code> xoay nhãn cột xuống thành cấp chỉ số hàng (mặc định bỏ <code>NA</code>); <code>unstack()</code> xoay cấp chỉ số hàng lên thành cột (có thể sinh <code>NA</code>)."
        },
        {
          cram: true,
          text: "<strong>Wide ↔ Long (<code>pivot</code> &amp; <code>melt</code>):</strong> <code>df.pivot(index, columns, values)</code> chuyển Long → Wide (tương đương <code>set_index</code> + <code>unstack</code>). <code>pd.melt(df, id_vars=...)</code> gộp nhiều cột thành 2 cột <code>variable</code> và <code>value</code> (Wide → Long)."
        }
      ],
      textbookNote: "Khi <code>merge</code> hai bảng có cột trùng tên không phải khóa, pandas tự thêm hậu tố <code>_x</code>, <code>_y</code> (tùy chỉnh qua <code>suffixes=('_left', '_right')</code>)."
    },
    {
      id: "ch-10",
      num: 10,
      title: "Chương 10: Trực quan hóa dữ liệu",
      source: "10. Trực quan hóa dữ liệu...pdf & Giáo trình Ch.12–13",
      bullets: [
        {
          cram: true,
          text: "<strong>Nguyên tắc thiết kế biểu đồ tốt (Claus O. Wilke — Giáo trình Ch.12):</strong> Tránh 3D không cần thiết (làm méo tỷ lệ); <strong>trục giá trị của biểu đồ cột (Bar chart) phải bắt đầu từ 0</strong>; ưu tiên vị trí/độ dài hơn góc/diện tích (hạn chế Pie chart)."
        },
        {
          cram: true,
          text: "<strong>Chọn biểu đồ đúng mục đích:</strong> <em>So sánh</em> (Bar/Barh); <em>Phân bố</em> (Histogram, KDE/Density, Boxplot, Violin); <em>Mối quan hệ</em> (Scatter, Line cho chuỗi thời gian); <em>Ma trận/Nhóm nhỏ</em> (Heatmap, FacetGrid/<code>catplot</code>)."
        },
        {
          cram: true,
          text: "<strong>Cấu trúc API <code>matplotlib</code>:</strong> Đối tượng <code>Figure</code> (khung hình tổng) chứa một hoặc nhiều <code>Axes</code> (<code>fig, ax = plt.subplots(...)</code>). Trong Jupyter, mọi lệnh vẽ cho cùng 1 biểu đồ phải nằm trong cùng 1 cell."
        },
        {
          cram: false,
          text: "<strong>Phân biệt màu sắc dữ liệu:</strong> Dữ liệu phân loại dùng bảng màu khác biệt (<em>qualitative</em>), liên tục dùng thang nhạt→đậm (<em>sequential</em>), hai cực dùng thang đối xứng (<em>diverging</em>), tránh gây khó khăn cho người mù màu."
        },
        {
          cram: false,
          text: "<strong>Tích hợp <code>pandas</code> &amp; <code>seaborn</code>:</strong> <code>df.plot(kind=...)</code> vẽ nhanh từ DataFrame; <code>seaborn.barplot()</code> mặc định vẽ giá trị trung bình kèm khoảng tin cậy 95%; <code>pairplot(diag_kind='kde')</code> vẽ ma trận phân tán và mật độ."
        },
        {
          cram: false,
          text: "<strong>Chuẩn hóa tỷ lệ trước khi vẽ cột chồng:</strong> Kết hợp <code>pd.crosstab</code> + chia tổng hàng <code>.div(..., axis='index')</code> + <code>.plot.bar(stacked=True)</code>."
        }
      ],
      textbookNote: "Theo Giáo trình Ch.12, trên biểu đồ mật độ (KDE), trục tung biểu diễn <em>mật độ xác suất</em> chứ không phải tần số đếm tuyệt đối như Histogram."
    },
    {
      id: "ch-11",
      num: 11,
      title: "Chương 11: Các mô hình học máy có giám sát",
      source: "11. Các mô hình học máy có giám sát...pdf & Giáo trình Ch.14–15",
      bullets: [
        {
          cram: true,
          text: "<strong>Underfitting vs Overfitting:</strong> <em>Underfitting</em> (quá đơn giản, kém cả Train &amp; Test); <em>Overfitting</em> (học thuộc nhiễu, Train rất cao nhưng Test tụt mạnh). Luôn dùng <code>stratify=y</code> trong <code>train_test_split</code> cho bài toán phân loại."
        },
        {
          cram: true,
          text: "<strong>KNN (K-Nearest Neighbors):</strong> Mô hình phi tham số (<em>lazy learner</em>), dự đoán theo đa số/trung bình k láng giềng Euclid. <code>k</code> nhỏ → phức tạp, dễ overfit; <code>k</code> lớn → mượt, dễ underfit. Nhạy cảm mạnh với thang đo."
        },
        {
          cram: true,
          text: "<strong>Linear, Ridge (L2) &amp; Lasso (L1):</strong> OLS tối thiểu hóa MSE (không kiểm soát overfit). <code>Ridge</code> phạt <code>alpha * sum(w²)</code> thu nhỏ trọng số gần 0; <code>Lasso</code> phạt <code>alpha * sum(|w|)</code> có thể ép nhiều trọng số bằng <strong>0</strong> để tự chọn đặc trưng. <code>alpha</code> càng lớn → mô hình càng đơn giản."
        },
        {
          cram: true,
          text: "<strong>Logistic Regression:</strong> Dùng hàm <strong>Sigmoid</strong> (nghịch đảo Logit) ánh xạ tuyến tính thành xác suất, tối thiểu hóa Cross-Entropy. Tham số <code>C</code> <strong>nghịch đảo</strong> với <code>alpha</code>: <code>C</code> nhỏ → chính quy hóa mạnh (đơn giản); <code>C</code> lớn → linh hoạt."
        },
        {
          cram: true,
          text: "<strong>Decision Tree &amp; Random Forest:</strong> Cây phân tách tối ưu <strong>Gini</strong> / <strong>Entropy</strong> (phân loại) hoặc <strong>MSE</strong> / <strong>MAE</strong> (hồi quy); chống overfit bằng <em>pre-pruning</em> (<code>max_depth</code>, <code>min_samples_split</code>, <code>min_samples_leaf</code>). <code>Random Forest</code> dùng <strong>Bootstrapping</strong> + chọn ngẫu nhiên <code>max_features</code> đặc trưng tại mỗi nút để giảm phương sai."
        },
        {
          cram: true,
          text: "<strong>Chống Data Leakage (Giáo trình Ch.15.2.2):</strong> Chia Train/Test trước; chỉ gọi <code>scaler.fit_transform(X_train)</code> trên tập Train và <code>scaler.transform(X_test)</code> trên tập Test."
        }
      ],
      textbookNote: "Giáo trình Ch.14.5 bổ sung đường cong <strong>ROC</strong> và chỉ số <strong>AUC</strong> (<code>AUC = 0.5</code> tương đương đoán ngẫu nhiên, càng gần 1 mô hình phân biệt lớp càng tốt) cùng thuật toán tối ưu <strong>Gradient Descent</strong> cho Logistic/Ridge/Lasso."
    },
    {
      id: "ch-12",
      num: 12,
      title: "Chương 12: Các mô hình học máy không giám sát",
      source: "12. Các mô hình học máy không giám sát...pdf",
      bullets: [
        {
          cram: true,
          text: "<strong>Bản chất:</strong> Học từ dữ liệu đầu vào <strong>không có nhãn (unlabeled)</strong> hay biến mục tiêu định sẵn, nhằm tự tìm cấu trúc ẩn và quy luật nội tại."
        },
        {
          cram: true,
          text: "<strong>2 mục tiêu chính:</strong> (1) <strong>Biến đổi dữ liệu</strong> (giảm chiều để tiết kiệm tính toán, giảm dư thừa/overfit, trực quan hóa 2D/3D; trích xuất chủ đề <em>Topic Modeling</em>); (2) <strong>Phân cụm (Clustering)</strong> gom các điểm tương đồng vào cùng nhóm."
        },
        {
          cram: true,
          text: "<strong>Nhóm thuật toán tiêu biểu:</strong> Phân cụm gồm <code>k-means</code>, phân cụm phân cấp (<code>hierarchical clustering</code>), <code>DBSCAN</code>; Giảm chiều gồm <code>PCA</code>, <code>t-SNE</code> và các phương pháp phi tuyến."
        },
        {
          cram: true,
          text: "<strong>Thách thức đánh giá:</strong> Khó đánh giá khách quan vì <strong>không có nhãn đúng ('đáp án')</strong> để đối chiếu; phải kiểm tra thủ công, dùng chỉ số nội tại hoặc thử nghiệm A/B."
        },
        {
          cram: false,
          text: "<strong>Vai trò tiền xử lý:</strong> Giảm chiều giúp cải thiện mô hình có giám sát; phát hiện bất thường giúp gán nhãn dữ liệu; <strong>kỹ thuật scaling / normalization</strong> bản chất thuộc học không giám sát vì không dùng nhãn."
        }
      ],
      textbookNote: "Lưu ý phạm vi tài liệu gốc: Tệp Chương 12 trong <code>reference/</code> hiện dừng ở mục <em>12.1 Giới thiệu chung</em> (chưa có phần chi tiết công thức/code cho K-means, DBSCAN, PCA)."
    }
  ],

  cheatsheet: {
    formulas: [
      {
        group: "Chuẩn hóa & Khoảng cách (Ch.8)",
        name: "Min-Max Normalization",
        formula: "X_norm = (X - X_min) / (X_max - X_min)",
        note: "Đưa dữ liệu về đoạn [0, 1]; rất nhạy cảm với ngoại lai (outliers).",
        cram: true
      },
      {
        group: "Chuẩn hóa & Khoảng cách (Ch.8)",
        name: "Z-score Standardization (StandardScaler)",
        formula: "Z = (X - μ) / σ",
        note: "Đưa về trung bình μ = 0, độ lệch chuẩn σ = 1.",
        cram: true
      },
      {
        group: "Chuẩn hóa & Khoảng cách (Ch.8)",
        name: "Robust Scaler & IQR",
        formula: "IQR = Q3 - Q1;  X_robust = (X - Median) / IQR",
        note: "Dùng trung vị và tứ phân vị nên bền vững trước outliers.",
        cram: true
      },
      {
        group: "Chuẩn hóa & Khoảng cách (Ch.8)",
        name: "Khoảng cách Euclidean (KNN / KNNImputer)",
        formula: "d(xᵢ, xⱼ) = √( Σ (xᵢₖ - xⱼₖ)² )",
        note: "Đo khoảng cách hình học; bắt buộc cần Feature Scaling trước.",
        cram: true
      },
      {
        group: "Đánh giá Hồi quy (Ch.11 / GT Ch.14)",
        name: "MSE & RMSE",
        formula: "MSE = (1/n) Σ(yᵢ - ŷᵢ)² ;   RMSE = √MSE",
        note: "RMSE giữ nguyên đơn vị của y, nhạy với sai số lớn (outliers).",
        cram: true
      },
      {
        group: "Đánh giá Hồi quy (Ch.11 / GT Ch.14)",
        name: "MAE",
        formula: "MAE = (1/n) Σ |yᵢ - ŷᵢ|",
        note: "Ít nhạy với ngoại lai hơn MSE/RMSE.",
        cram: false
      },
      {
        group: "Đánh giá Hồi quy (Ch.11 / GT Ch.14)",
        name: "Hệ số xác định R²",
        formula: "R² = 1 - [ Σ(yᵢ - ŷᵢ)² / Σ(yᵢ - ȳ)² ]",
        note: "Đo tỷ lệ phương sai của y được mô hình giải thích; gần 1 càng tốt.",
        cram: true
      },
      {
        group: "Đánh giá Phân loại (Ch.3, 11 / GT Ch.14)",
        name: "Accuracy",
        formula: "Accuracy = (TP + TN) / (TP + TN + FP + FN)",
        note: "Dễ gây hiểu nhầm khi dữ liệu mất cân bằng lớp (imbalanced).",
        cram: true
      },
      {
        group: "Đánh giá Phân loại (Ch.3, 11 / GT Ch.14)",
        name: "Precision (Độ chuẩn)",
        formula: "Precision = TP / (TP + FP)",
        note: "Ưu tiên tối đa hóa khi cần giảm báo động giả (FP).",
        cram: true
      },
      {
        group: "Đánh giá Phân loại (Ch.3, 11 / GT Ch.14)",
        name: "Recall (Độ phủ / Độ nhạy)",
        formula: "Recall = TP / (TP + FN)",
        note: "Ưu tiên tối đa hóa khi cần giảm bỏ sót ca dương tính (FN, vd y tế/gian lận).",
        cram: true
      },
      {
        group: "Đánh giá Phân loại (Ch.3, 11 / GT Ch.14)",
        name: "F1-Score",
        formula: "F1 = 2 · (Precision · Recall) / (Precision + Recall)",
        note: "Trung bình điều hòa của Precision và Recall.",
        cram: true
      },
      {
        group: "Mô hình & Hàm mất mát (Ch.11)",
        name: "Ridge (L2) vs Lasso (L1)",
        formula: "Ridge: Σ(yᵢ - ŷᵢ)² + α·Σwⱼ²  |  Lasso: Σ(yᵢ - ŷᵢ)² + α·Σ|wⱼ|",
        note: "L1 ép trọng số về đúng 0 (chọn đặc trưng); L2 thu nhỏ đều trọng số.",
        cram: true
      },
      {
        group: "Mô hình & Hàm mất mát (Ch.11)",
        name: "Logit & Sigmoid (Logistic Regression)",
        formula: "g(p) = log(p/(1-p)) ;  P(Y=1|x) = 1 / (1 + e^-(b + w·x))",
        note: "Ranh giới quyết định P = 0.5 tương ứng b + w·x = 0.",
        cram: true
      },
      {
        group: "Mô hình & Hàm mất mát (Ch.11)",
        name: "Gini Impurity & Cross-Entropy",
        formula: "Gini = 1 - Σpᵢ² ;  Entropy = Σᵢ Σₖ yᵢ,ₖ · (-log pᵢ,ₖ)",
        note: "Tiêu chuẩn đo độ tinh khiết khi chia nút trong Decision Tree.",
        cram: true
      }
    ],
    scalingMatrix: [
      {
        algorithm: "KNN (Classifier / Regressor)",
        needsScaling: "CẦN",
        reason: "Dựa trực tiếp vào khoảng cách Euclidean giữa các điểm.",
        cram: true
      },
      {
        algorithm: "SVM & Neural Networks",
        needsScaling: "CẦN",
        reason: "Nhạy cảm với thang đo và tốc độ hội tụ tối ưu hóa (Giáo trình Ch.8).",
        cram: true
      },
      {
        algorithm: "Logistic Regression, Ridge, Lasso, SGDRegressor",
        needsScaling: "CẦN",
        reason: "Tối ưu bằng Hạ Gradient (Gradient Descent) và/hoặc có phạt độ lớn hệ số w.",
        cram: true
      },
      {
        algorithm: "Decision Tree & Random Forest",
        needsScaling: "KHÔNG CẦN",
        reason: "Chia nhánh theo ngưỡng từng đặc trưng độc lập, bất biến với co giãn đơn vị.",
        cram: true
      },
      {
        algorithm: "Linear Regression (OLS)",
        needsScaling: "KHÔNG BẮT BUỘC",
        reason: "Dự đoán OLS bất biến với phép đổi thang đo (Giáo trình 14.4.11).",
        cram: true
      }
    ],
    apis: [
      { area: "Python", syntax: "list.append() / tuple / dict / set()", behavior: "{} là dict rỗng; set() tạo set rỗng; slicing [a:b] bỏ b.", cram: false },
      { area: "NumPy", syntax: "arr[a:b] vs arr[[0,2]] vs arr[arr>0]", behavior: "Slicing trả View; Fancy & Boolean indexing trả Copy.", cram: true },
      { area: "NumPy", syntax: "A @ B / np.dot(A, B) vs A * B", behavior: "@ là nhân ma trận; * là nhân từng phần tử (element-wise).", cram: true },
      { area: "NumPy", syntax: "np.where(cond, x, y)", behavior: "Thay if-else theo vector trên toàn mảng.", cram: false },
      { area: "Pandas", syntax: "df.loc[r, c] vs df.iloc[i, j]", behavior: "loc theo nhãn (cắt lát gồm điểm cuối); iloc theo vị trí nguyên (bỏ điểm cuối).", cram: true },
      { area: "Pandas", syntax: "df.sub(s, axis='index')", behavior: "Khớp Series với chỉ số hàng DataFrame thay vì mặc định theo cột.", cram: false },
      { area: "Pandas I/O", syntax: "pd.read_csv(f, na_values=..., keep_default_na=False, chunksize=N)", behavior: "Đọc tùy chỉnh NA và đọc theo khối tránh tràn RAM.", cram: true },
      { area: "Làm sạch", syntax: "pd.cut(x, bins) vs pd.qcut(x, q)", behavior: "cut chia theo biên giá trị; qcut chia theo phân vị (đều số lượng mẫu).", cram: true },
      { area: "Biến đổi", syntax: "pd.merge(..., how='inner'|'left'|'right'|'outer')", behavior: "Nối theo cột khóa kiểu SQL JOIN; mặc định 'inner'.", cram: true },
      { area: "Biến đổi", syntax: "stack() / unstack() / pivot() / pd.melt()", behavior: "stack/melt chuyển Wide → Long; unstack/pivot chuyển Long → Wide.", cram: true },
      { area: "Sklearn", syntax: "train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)", behavior: "Trộn ngẫu nhiên và giữ tỷ lệ lớp với stratify.", cram: true },
      { area: "Sklearn", syntax: "scaler.fit_transform(X_train) -> scaler.transform(X_test)", behavior: "Học tham số chuẩn hóa chỉ trên Train để chống Data Leakage.", cram: true }
    ]
  },

  traps: [
    {
      id: "trap-1",
      kind: "Đoán Output Code",
      cram: true,
      source: "4. Python cơ bản",
      title: "Tuple bất biến nhưng chứa List bên trong",
      prompt: "Đoạn code sau có báo lỗi ở cả 2 phép gán không, và giá trị cuối của x là gì?",
      code: "x = ([1, 2, 3], 5)\nx[1] = 7\nx[0][1] = 4",
      answer: "<strong>Dòng <code>x[1] = 7</code> báo lỗi <code>TypeError</code></strong> vì tuple bất biến. Tuy nhiên dòng <code>x[0][1] = 4</code> chạy bình thường vì phần tử thứ 0 là một <code>list</code> (khả biến), kết quả <code>x = ([1, 4, 3], 5)</code>."
    },
    {
      id: "trap-2",
      kind: "Đoán Output Code",
      cram: false,
      source: "4. Python cơ bản",
      title: "Tác dụng phụ (Side effect) khi truyền List vào hàm",
      prompt: "Giá trị của <code>out</code> và biến gốc <code>l</code> sau khi gọi hàm là bao nhiêu?",
      code: "def silly_sum(my_list):\n    my_list.append(0)\n    return sum(my_list)\nl = [1, 2, 3, 4]\nout = silly_sum(l)",
      answer: "<strong><code>out = 10</code> và <code>l</code> bị biến đổi thành <code>[1, 2, 3, 4, 0]</code></strong>. Vì <code>list</code> là kiểu khả biến, <code>append(0)</code> sửa trực tiếp đối tượng gốc."
    },
    {
      id: "trap-3",
      kind: "Đoán Output Code",
      cram: true,
      source: "5. NumPy cơ bản",
      title: "Slicing trong NumPy: View hay Copy?",
      prompt: "Sau khi gán <code>arr_slice_view[1] = 12345</code>, mảng gốc <code>arr_slice_basic</code> có thay đổi không?",
      code: "arr_slice_basic = np.arange(10)\narr_slice_basic[5:8] = 12\narr_slice_view = arr_slice_basic[5:8]\narr_slice_view[1] = 12345\narr_slice_basic",
      answer: "<strong>CÓ thay đổi:</strong> <code>array([0, 1, 2, 3, 4, 12, 12345, 12, 8, 9])</code>. Lát cắt NumPy trả về <strong>View</strong> dùng chung bộ nhớ với mảng gốc (khác Python list luôn tạo bản sao)."
    },
    {
      id: "trap-4",
      kind: "Đoán Output Code",
      cram: true,
      source: "5. NumPy cơ bản",
      title: "Fancy Indexing với 2 mảng chỉ số",
      prompt: "Kết quả của biểu thức dưới đây có shape là ma trận (4, 4) hay mảng 1 chiều?",
      code: "arr = np.arange(32).reshape((8, 4))\narr[[1, 5, 7, 2], [0, 3, 1, 2]]",
      answer: "<strong>Trả về mảng 1 chiều (bản sao):</strong> <code>array([4, 23, 29, 10])</code>. Nó chọn từng cặp tọa độ <code>(1,0), (5,3), (7,1), (2,2)</code>. Muốn lấy khối chữ nhật 4×4 phải dùng <code>np.ix_</code>."
    },
    {
      id: "trap-5",
      kind: "Đoán Output Code",
      cram: true,
      source: "6. Giới thiệu về pandas",
      title: "Bẫy cắt lát Series theo nhãn vs theo số nguyên",
      prompt: "Hai biểu thức <code>obj[2:4]</code> và <code>obj['b':'c']</code> có bỏ phần tử cuối giống nhau không?",
      code: "obj = pd.Series(np.arange(4.), index=['a', 'b', 'c', 'd'])\nobj[2:4]\nobj['b':'c']",
      answer: "<strong>KHÔNG:</strong> <code>obj[2:4]</code> (số nguyên) bỏ chỉ số 4 → trả <code>c: 2.0, d: 3.0</code>. Còn <code>obj['b':'c']</code> (nhãn) <strong>bao gồm cả điểm cuối <code>'c'</code></strong> → trả <code>b: 1.0, c: 2.0</code>."
    },
    {
      id: "trap-6",
      kind: "Đoán Output Code",
      cram: false,
      source: "6. Giới thiệu về pandas",
      title: "Trừ DataFrame với Series theo hàng vs theo cột",
      prompt: "Khác biệt giữa <code>frame - series</code> và <code>frame.sub(frame['d'], axis='index')</code>?",
      code: "frame = pd.DataFrame(np.arange(12.).reshape((4, 3)),\n                     columns=list('bde'), index=['Utah','Ohio','Texas','Oregon'])\nseries = frame.iloc[0]\nframe - series\nframe.sub(frame['d'], axis='index')",
      answer: "<code>frame - series</code> mặc định khớp theo <strong>tên cột</strong> và trừ xuống các hàng (cho <code>[0,0,0], [3,3,3]...</code>). Còn <code>axis='index'</code> khớp theo <strong>chỉ số hàng</strong> và trừ ngang qua các cột (mọi hàng thành <code>[-1.0, 0.0, 1.0]</code>)."
    },
    {
      id: "trap-7",
      kind: "Đoán Output Code",
      cram: false,
      source: "7. Nhập và lưu trữ dữ liệu",
      title: "Tác dụng của <code>keep_default_na=False</code> trong <code>read_csv</code>",
      prompt: "Khi truyền <code>keep_default_na=False</code> cùng <code>na_values={'something': ['two']}</code>, ô trống <code>,,</code> trong CSV có bị biến thành <code>NaN</code> không?",
      code: "vals = {'message': ['foo', 'NA'], 'something': ['two', 'three']}\npd.read_csv('data/ex5.csv', na_values=vals, keep_default_na=False)",
      answer: "<strong>KHÔNG:</strong> Ô trống ở cột <code>c</code> vẫn giữ nguyên là khoảng trống (không thành <code>NaN</code>), chỉ những chuỗi được khai báo tường minh trong <code>na_values</code> (như <code>'two'</code>, <code>'foo'</code>, <code>'NA'</code> ở đúng cột đó) mới thành <code>NaN</code>."
    },
    {
      id: "trap-8",
      kind: "Đoán Output Code",
      cram: true,
      source: "8. Làm sạch và chuẩn bị dữ liệu",
      title: "<code>pd.cut</code> vs <code>pd.qcut</code> trên cùng dữ liệu",
      prompt: "Hàm nào đảm bảo số lượng phần tử trong mỗi nhóm (bin) xấp xỉ bằng nhau?",
      code: "pd.cut(ages, [18, 25, 35, 60, 100])\npd.qcut(data, 4, precision=2)",
      answer: "<strong><code>pd.qcut</code></strong> chia theo tứ phân vị nên mỗi nhóm có đúng <code>250</code> phần tử (trên 1000 mẫu); còn <code>pd.cut</code> chia theo biên cố định nên số lượng mỗi nhóm chênh lệch (<code>5, 3, 3, 1</code>)."
    },
    {
      id: "trap-9",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "11. Học máy có giám sát",
      title: "Tham số <code>C</code> trong LogisticRegression ngược chiều với <code>alpha</code> trong Ridge/Lasso",
      prompt: "Muốn tăng độ mạnh của chính quy hóa (giảm Overfitting), ta phải tăng hay giảm <code>C</code> và <code>alpha</code>?",
      answer: "<strong>Giảm <code>C</code></strong> (với <code>LogisticRegression</code>) nhưng <strong>tăng <code>alpha</code></strong> (với <code>Ridge</code>/<code>Lasso</code>). Vì <code>C</code> là nghịch đảo của hệ số phạt: <code>C</code> càng nhỏ, mô hình càng bị ràng buộc đơn giản hơn."
    },
    {
      id: "trap-10",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Giáo trình Ch.15.2.2",
      title: "Data Leakage khi dùng <code>StandardScaler</code>",
      prompt: "Vì sao không được gọi <code>scaler.fit_transform(X)</code> trước khi gọi <code>train_test_split</code>?",
      answer: "Vì làm vậy khiến <code>mean</code> và <code>std</code> chứa thông tin phân bố của cả tập Test, gây <strong>rò rỉ dữ liệu (Data Leakage)</strong> làm kết quả đánh giá lạc quan giả tạo. Phải chia trước, chỉ <code>fit_transform(X_train)</code> rồi <code>transform(X_test)</code>."
    },
    {
      id: "trap-11",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "10. Trực quan hóa (Giáo trình Ch.12)",
      title: "Bẫy trục tung của Biểu đồ cột (Bar chart) & Biểu đồ mật độ (KDE)",
      prompt: "Hai lỗi phổ biến nhất về trục tung khi đọc/vẽ Bar chart và Density plot là gì?",
      answer: "1) Biểu đồ cột <strong>bắt buộc bắt đầu trục giá trị từ 0</strong> (cắt trục làm phóng đại chênh lệch). 2) Biểu đồ KDE có trục tung là <strong>mật độ xác suất</strong>, không phải số lượng đếm tuyệt đối như Histogram."
    },
    {
      id: "trap-12",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "3 & 11. Đánh giá phân loại",
      title: "Dùng Accuracy cho tập dữ liệu mất cân bằng lớp",
      prompt: "Nếu 99% giao dịch là hợp lệ và 1% là gian lận, một mô hình luôn đoán 'hợp lệ' đạt Accuracy 99% có tốt không?",
      answer: "<strong>KHÔNG:</strong> Mô hình đạt Accuracy 99% nhưng Recall lớp gian lận bằng 0% (bỏ sót toàn bộ gian lận). Khi mất cân bằng lớp, phải xem <strong>Confusion Matrix, Precision, Recall, F1-score, ROC-AUC</strong> và có thể bật <code>class_weight='balanced'</code>."
    }
  ]
};
