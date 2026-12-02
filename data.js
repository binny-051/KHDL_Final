window.STUDY_DATA = {
  chapters: [
    {
      id: "ch-1",
      num: 1,
      title: "Chương 1: Tổng quan Khoa học dữ liệu & Tư duy phân tích trong Kinh doanh",
      source: "Review KHDL_Python.docx — Chương 1",
      bullets: [
        {
          cram: true,
          text: "<strong>3 trụ cột Khoa học dữ liệu:</strong> Kết hợp <em>Toán học &amp; Thống kê</em>, <em>Khoa học máy tính</em> và <em>Kiến thức chuyên môn (Domain knowledge)</em>. (<em>Quản lý nhân sự</em> không thuộc 3 trụ cột này)."
        },
        {
          cram: true,
          text: "<strong>Tư duy dữ liệu &amp; Đặc thù Kinh doanh:</strong> Dữ liệu thô chỉ tạo lợi thế khi khai thác bằng tư duy phân tích (tránh cảm tính/thiên kiến). Mô hình kinh tế cần <strong>tính khả giải (interpretability)</strong> và minh bạch, tránh lạm dụng hộp đen thuần túy."
        },
        {
          cram: true,
          text: "<strong>Chu trình KHDL 6 bước:</strong> (1) Xác định bài toán → (2) Thu thập (CSDL, API, Web scraping, IoT; chú ý pháp lý/riêng tư) → (3) Xử lý &amp; Làm sạch (chiếm phần lớn thời gian) → (4) Khai phá EDA → (5) Xây dựng &amp; Đánh giá mô hình → (6) Triển khai &amp; Giám sát."
        },
        {
          cram: true,
          text: "<strong>3 vị trí nghề nghiệp:</strong> <code>Data Engineer</code> (hạ tầng, ETL/ELT, Data Warehouse/Data Lake, SQL, Python); <code>Data Analyst</code> (EDA, thống kê mô tả, trực quan hóa — nhánh Business/Product/Marketing/Financial/Operations); <code>Data Scientist</code> (toàn chu trình, ML dự đoán, Data Storytelling)."
        },
        {
          cram: false,
          text: "<strong>Phân loại dữ liệu &amp; Định dạng:</strong> <em>Structured</em> (SQL, Excel, CSV dấu <code>','</code>, TSV dấu <code>'\\t'</code>); <em>Semi-structured</em> (JSON cặp key-value với khóa chuỗi &amp; <code>null</code> ↔ <code>None</code>, XML thẻ phân cấp); <em>Unstructured</em> (PNG, MP3, video, văn bản tự do, PDF)."
        }
      ],
      textbookNote: "Mục tiêu tối hậu của phân tích dữ liệu trong Kinh tế – Kinh doanh là ra quyết định dựa trên bằng chứng, tối ưu hóa hiệu quả kinh tế và nâng cao năng suất."
    },
    {
      id: "ch-2",
      num: 2,
      title: "Chương 2: Lập trình Python cơ bản & Cấu trúc dữ liệu",
      source: "Review KHDL_Python.docx — Chương 2",
      bullets: [
        {
          cram: true,
          text: "<strong>Biến, Ép kiểu &amp; Giá trị Falsy:</strong> Tên biến bắt đầu bằng chữ cái hoặc <code>_</code>. <code>int(5.99) → 5</code> (cắt phần thập phân); <code>float('hello')</code> gây <code>ValueError</code>. Giá trị Falsy: <code>0, 0.0, False, None, '', [], (), {}, set()</code>."
        },
        {
          cram: true,
          text: "<strong>Toán tử &amp; So sánh bẫy:</strong> <code>/</code> luôn trả về <code>float</code> (<code>10 / 2 → 5.0</code>); <code>//</code> chia nguyên làm tròn xuống; <code>%</code> chia dư; <code>**</code> lũy thừa. <code>2 == 2.0</code> là <code>True</code> (giá trị), nhưng <code>2 is 2.0</code> là <code>False</code> (định danh bộ nhớ)."
        },
        {
          cram: true,
          text: "<strong>4 cấu trúc tích hợp:</strong> <code>List</code> <code>[]</code> (mutable, <code>b = a</code> chỉ tham chiếu, dùng <code>a.copy()</code>); <code>Tuple</code> <code>()</code> (immutable, nhưng <code>list</code> bên trong vẫn sửa được); <code>Set</code> <code>{}</code>/<code>set()</code> (không thứ tự, duy nhất, không index); <code>Dict</code> <code>{}</code> (key bất biến, <code>d.get('k', 0)</code> tránh <code>KeyError</code>, <code>.items()</code>)."
        },
        {
          cram: false,
          text: "<strong>Vòng lặp &amp; Điều khiển:</strong> Toán tử tam phân <code>a if cond else b</code>; <code>enumerate()</code> lấy index + giá trị; <code>zip()</code> dừng theo dãy ngắn nhất; <code>break</code>/<code>continue</code>; nhánh <code>else</code> sau vòng lặp chạy khi kết thúc bình thường (không gặp <code>break</code>)."
        },
        {
          cram: true,
          text: "<strong>Hàm &amp; Phạm vi LEGB:</strong> Thiếu <code>return</code> trả <code>None</code>. Thứ tự tham số: Bắt buộc → Mặc định → <code>*args</code> (tuple) → <code>**kwargs</code> (dict). Hàm <code>lambda</code> viết trên 1 dòng. Tìm biến theo <strong>LEGB</strong>: Local → Enclosing → Global → Built-in."
        },
        {
          cram: false,
          text: "<strong>Chuỗi, Comprehension &amp; Đọc tệp:</strong> Phương thức chuỗi (<code>strip</code>, <code>split</code>, <code>join</code>, <code>find</code>...) luôn trả chuỗi mới; f-string <code>{var:.2f}</code>. List comprehension <code>[x**2 for x in nums if x%2==0]</code> vs Generator <code>(x*x for x in range(10))</code> tiết kiệm RAM. Đọc tệp an toàn với <code>with open(...) as f:</code>."
        }
      ]
    },
    {
      id: "ch-3",
      num: 3,
      title: "Chương 3: Tính toán số học với thư viện NumPy",
      source: "Review KHDL_Python.docx — Chương 3",
      bullets: [
        {
          cram: true,
          text: "<strong>ndarray &amp; Khởi tạo:</strong> Đồng nhất kiểu dữ liệu (<code>.dtype</code>), thuộc tính <code>.ndim</code>, <code>.shape</code>, <code>.size</code>, đổi kiểu bằng <code>.astype('float64')</code>. Hàm tạo: <code>zeros</code>, <code>ones</code>, <code>empty</code>, <code>full</code>, <code>eye</code>/<code>identity</code>, <code>arange</code> (bỏ <code>stop</code>) vs <code>linspace</code> (gồm cả điểm cuối), <code>random.rand/randn/randint/choice</code>."
        },
        {
          cram: true,
          text: "<strong>Slicing (View) vs Fancy/Boolean (Copy):</strong> Truy cập 2D <code>arr[i, j]</code>, cột <code>arr[:, i]</code>, đảo ngược <code>arr[::-1]</code>. Slicing NumPy trả về <strong>View</strong> (sửa lát cắt làm đổi mảng gốc; dùng <code>.copy()</code> để tách). Boolean <code>arr[arr &gt; 5]</code>, đếm <code>(arr &gt; 5).sum()</code>, <code>np.where</code>, <code>np.isin</code>, Fancy <code>arr[[0, 2, 4]]</code>."
        },
        {
          cram: false,
          text: "<strong>Biến đổi, Ghép &amp; Lặp mảng:</strong> <code>reshape(-1, 4)</code> (<code>-1</code> tự tính), <code>.T</code>, <code>flatten()</code>/<code>ravel()</code>. Ghép: <code>vstack</code> (dọc), <code>hstack</code> (ngang), <code>concatenate(..., axis=...)</code>; tách: <code>hsplit</code>/<code>vsplit</code>. <code>np.repeat(arr, 3)</code> (<code>[1,1,1,2,2,2]</code>) khác <code>np.tile(arr, 3)</code> (<code>[1,2,1,2,1,2]</code>)."
        },
        {
          cram: true,
          text: "<strong>Vector hóa, Broadcasting &amp; Trục (axis):</strong> <code>*, +, -, /</code> tính từng phần tử (element-wise); nhân ma trận dùng <code>@</code> hoặc <code>np.dot</code>. <code>axis=0</code> tính dọc theo cột; <code>axis=1</code> tính ngang theo hàng. Có <code>NaN</code> thì <code>np.sum()</code> trả <code>nan</code> — phải dùng <code>np.nansum()</code>, <code>np.nanmean()</code>."
        }
      ],
      textbookNote: "Thống kê hay hỏi: <code>argmin</code>/<code>argmax</code> trả về chỉ số (không phải giá trị), <code>cumsum()</code> tổng tích lũy, <code>np.trace()</code> tổng đường chéo chính, <code>np.unique()</code> lọc trùng."
    },
    {
      id: "ch-4",
      num: 4,
      title: "Chương 4: Thao tác dữ liệu cốt lõi với Pandas",
      source: "Review KHDL_Python.docx — Chương 4",
      bullets: [
        {
          cram: true,
          text: "<strong>Series, DataFrame &amp; Index:</strong> Index là <strong>bất biến</strong> (gán <code>index[1] = 'd'</code> gây <code>TypeError</code>) nhưng có thể trùng nhãn (<code>.is_unique</code>). Hỗ trợ tập hợp <code>union</code>, <code>intersection</code>, <code>difference</code>, <code>isin</code>. Cộng 2 bảng tự căn chỉnh nhãn và điền <code>NaN</code>; dùng <code>df1.add(df2, fill_value=0)</code> để tránh."
        },
        {
          cram: true,
          text: "<strong>loc vs iloc vs at/iat:</strong> <code>.loc</code> theo <strong>nhãn</strong> và <strong>bao gồm cả điểm cuối</strong> (<code>'b':'d'</code> lấy cả <code>'d'</code>); <code>.iloc</code> theo <strong>vị trí nguyên</strong> và <strong>bỏ điểm cuối</strong> (<code>df.iloc[[0]]</code> → DataFrame, <code>df.iloc[0]</code> → Series). <code>.at</code>/<code>.iat</code> lấy 1 ô nhanh hơn nhiều. Tránh gán chuỗi <code>df['a'][0] = 10</code> (<code>SettingWithCopyWarning</code>)."
        },
        {
          cram: false,
          text: "<strong>Lọc &amp; Áp dụng hàm:</strong> <code>df[df['A'].isin([...])]</code>, <code>between()</code>, <code>df.query('A &gt; B')</code>. <code>df.apply(func, axis=0|1)</code> trên cột/hàng; <code>applymap</code>/<code>map</code> từng ô; <code>s.map()</code> thay giá trị Series; <code>replace()</code>; <code>transform()</code> giữ nguyên kích thước; <code>pipe()</code> nối chuỗi hàm."
        },
        {
          cram: true,
          text: "<strong>Sắp xếp, Xếp hạng &amp; Thống kê:</strong> <code>sort_index()</code>, <code>sort_values(by=..., ascending=False, na_position='first')</code>; <code>rank(method='first')</code> (mặc định <code>'average'</code>). Hàm <code>sum/mean/idxmin/idxmax</code> mặc định bỏ qua <code>NaN</code> (<code>skipna=True</code>). <code>describe()</code>, <code>corr()</code>, <code>cov()</code>, <code>value_counts()</code>, <code>pd.crosstab()</code>, <code>rolling(w).mean()</code>, <code>shift()</code>."
        }
      ]
    },
    {
      id: "ch-5",
      num: 5,
      title: "Chương 5: Nhập/Xuất dữ liệu & Tiền xử lý (Làm sạch & Biến đổi)",
      source: "Review KHDL_Python.docx — Chương 5",
      bullets: [
        {
          cram: true,
          text: "<strong>Đọc/Ghi đa nguồn (I/O):</strong> <code>read_csv</code> (<code>','</code>), <code>read_table</code> (<code>'\\t'</code>), <code>read_fwf</code>; tham số <code>header=None</code>, <code>names</code>, <code>index_col</code>, <code>skiprows</code>, <code>comment</code>, <code>sep='\\s+'</code>, <code>thousands=','</code>, <code>parse_dates</code>, <code>chunksize</code> (trả <code>TextFileReader</code>). Xuất: <code>to_csv(..., index=False)</code>."
        },
        {
          cram: false,
          text: "<strong>Excel, Web, SQL &amp; Nhị phân:</strong> <code>pd.ExcelFile().parse()</code> nhanh hơn đọc lặp <code>read_excel()</code>; <code>ExcelWriter</code> ghi nhiều sheet. <code>json.loads/dumps</code>; <code>pd.read_html()</code> trả list DataFrame; <code>requests</code> + <code>BeautifulSoup</code>; <code>SQLAlchemy</code> / <code>sqlite3</code> (<code>con.commit()</code>, <code>con.close()</code>). Nhị phân nhanh: Parquet, Feather, HDF5, Pickle."
        },
        {
          cram: true,
          text: "<strong>Dữ liệu thiếu (Missing) &amp; Trùng lặp:</strong> 3 cơ chế: <strong>MCAR</strong> (ngẫu nhiên hoàn toàn), <strong>MAR</strong> (phụ thuộc biến quan sát khác), <strong>MNAR</strong> (không ngẫu nhiên). Kiểm tra <code>.isna()</code>/<code>.isnull()</code>. Xử lý: <code>dropna(how='any'|'all', thresh=...)</code> (&lt;5%), <code>fillna()</code> (mean/median/mode/<code>ffill</code>/<code>bfill</code>), <code>interpolate()</code>, KNN/RandomForest Imputation. Trùng lặp: <code>duplicated(keep='first'|'last'|False)</code> &amp; <code>drop_duplicates()</code>."
        },
        {
          cram: true,
          text: "<strong>Scaling, Chuỗi (.str) &amp; Mã hóa:</strong> <code>MinMaxScaler</code> [0,1] (nhạy outliers), <code>StandardScaler</code> (Mean=0, Std=1), <code>RobustScaler</code> dùng Median/IQR (ưu tiên khi nhiều outliers). Regex qua <code>.str</code>: <code>\\d+</code>, <code>\\D</code>, <code>[A-Za-z]+</code>, <code>^...$</code>. Encoding: <strong>Nominal</strong> dùng One-Hot (<code>pd.get_dummies(..., drop_first=True)</code> tránh đa cộng tuyến); <strong>Ordinal</strong> giữ đúng thứ tự; kiểu <code>category</code> tiết kiệm RAM."
        }
      ]
    },
    {
      id: "ch-6",
      num: 6,
      title: "Chương 6: Chỉ số phân cấp, Gộp bảng & Tái cấu trúc dữ liệu",
      source: "Review KHDL_Python.docx — Chương 6",
      bullets: [
        {
          cram: true,
          text: "<strong>Chỉ số phân cấp (MultiIndex):</strong> Tạo bằng <code>set_index(['c1', 'c2'], drop=False)</code> hoặc <code>MultiIndex.from_tuples()</code>. Truy xuất: <code>df.loc['VPB']</code>, <code>df.loc[('VPB', '2025-08-14')]</code>, cấp trong dùng <code>.xs(..., level=...)</code> hoặc <code>pd.IndexSlice</code>. Nên <code>sort_index(level=...)</code> trước khi cắt lát; <code>swaplevel()</code> đảo cấp; <code>reset_index()</code> đưa về cột."
        },
        {
          cram: true,
          text: "<strong>Kết nối bảng (pd.merge):</strong> Giống SQL JOIN qua <code>on</code> / <code>left_on</code> / <code>right_on</code> / <code>left_index=True</code>; <code>how</code> gồm <code>'inner'</code> (giao), <code>'outer'</code> (hợp), <code>'left'</code>, <code>'right'</code>. Hỗ trợ <code>suffixes</code>, <code>indicator=True</code>, <code>validate='one_to_one'</code>. <strong>Bẫy:</strong> hai hàng có khóa <code>NaN</code> không bao giờ khớp nhau. Điền khuyết từ bảng khác: <code>df1.combine_first(df2)</code>."
        },
        {
          cram: false,
          text: "<strong>Ghép nối theo trục (pd.concat):</strong> <code>axis=0</code> nối dọc (xếp hàng), <code>axis=1</code> nối ngang (ghép cột, mặc định <code>join='outer'</code>, đặt <code>join='inner'</code> để lấy giao). Dùng <code>ignore_index=True</code> đánh lại chỉ số hoặc <code>keys=[...]</code> tạo MultiIndex."
        },
        {
          cram: true,
          text: "<strong>Tái cấu trúc (Wide ↔ Long):</strong> <code>df.melt(id_vars=..., value_vars=...)</code> chuyển Wide → Long (tidy data). <code>df.pivot(index, columns, values)</code> chuyển Long → Wide (báo lỗi nếu cặp trùng lặp); dùng <code>df.pivot_table(..., aggfunc='mean')</code> khi có trùng. Trên MultiIndex: <code>stack()</code> nén cột xuống hàng; <code>unstack()</code> xoay hàng lên cột."
        }
      ]
    },
    {
      id: "ch-7",
      num: 7,
      title: "Chương 7: Trực quan hóa dữ liệu với Matplotlib & Seaborn",
      source: "Review KHDL_Python.docx — Chương 7",
      bullets: [
        {
          cram: true,
          text: "<strong>Mục đích &amp; Nguyên tắc Wilke:</strong> <em>Exploration</em> (tìm xu hướng/ngoại lệ) vs <em>Explanation</em> (truyền đạt rõ ràng). Tránh tuyệt đối: cắt trục tung ≠ 0 trên Bar chart, hiệu ứng 3D gây méo tỷ lệ, quá nhiều màu, legend rời rạc khi gắn nhãn trực tiếp (annotation) được."
        },
        {
          cram: true,
          text: "<strong>3 bảng màu (Color Palette):</strong> Phân loại không thứ tự → <strong>Qualitative</strong>; Dữ liệu liên tục → <strong>Sequential</strong>; Hai cực âm/dương có điểm trung tâm → <strong>Diverging</strong>. In ấn đen trắng dùng <code>Greys_r</code> hoặc <code>plt.style.use('grayscale')</code>."
        },
        {
          cram: true,
          text: "<strong>Chọn biểu đồ theo mục đích:</strong> So sánh danh mục → <em>Bar chart / Dot plot</em> (khi nhiều mục); Phân bố 1 biến → <em>Histogram, KDE (làm mượt), Boxplot, Violin (= Box + KDE)</em>; 2 biến liên tục → <em>Scatter / Regplot</em> (thêm <code>hue</code>, <code>size</code>, <code>style</code>); Thời gian → <em>Line chart</em>; Thành phần/Ma trận → <em>Stacked bar 100%, Heatmap, Small multiples (facet)</em> (hạn chế Pie chart)."
        },
        {
          cram: false,
          text: "<strong>Matplotlib &amp; Pandas Plot:</strong> <code>fig, axes = plt.subplots(2, 3, sharex=True, sharey=True)</code>; <code>plt.tight_layout()</code>; <code>fig.savefig('chart.png', dpi=400)</code> (hỗ trợ PDF, SVG, PNG, JPG); <code>%matplotlib inline</code>. Gọi trên Axes: <code>ax.plot()</code>, <code>ax.annotate()</code>, <code>ax.legend(loc='best')</code>. Pandas: <code>df.plot.bar(stacked=True)</code>, <code>s.value_counts().plot.bar()</code>."
        },
        {
          cram: true,
          text: "<strong>Seaborn &amp; Tương tác web:</strong> <code>sns.barplot()</code> tự tính trung bình + thanh khoảng tin cậy 95%; <code>sns.histplot(kde=True)</code>; <code>sns.regplot()</code>; <code>sns.pairplot(diag_kind='kde')</code>; <code>sns.catplot(kind='box'|'violin'|'bar', col=..., row=..., hue=...)</code>. Biểu đồ tương tác web thuộc về <em>Plotly, Bokeh, Altair</em>."
        }
      ]
    }
  ],

  cheatsheet: {
    formulas: [
      {
        group: "Chuẩn hóa thang đo (Ch.5)",
        name: "Min-Max Normalization (MinMaxScaler)",
        formula: "X_norm = (X - X_min) / (X_max - X_min)",
        note: "Đưa dữ liệu về đoạn [0, 1]; rất nhạy cảm với ngoại lai (outliers).",
        cram: true
      },
      {
        group: "Chuẩn hóa thang đo (Ch.5)",
        name: "Z-score Standardization (StandardScaler)",
        formula: "Z = (X - Mean) / Std",
        note: "Đưa về phân phối có Mean = 0, Std = 1; ít nhạy outliers hơn Min-Max.",
        cram: true
      },
      {
        group: "Chuẩn hóa thang đo (Ch.5)",
        name: "Robust Scaling & IQR (RobustScaler)",
        formula: "IQR = Q3 - Q1;  X_robust = (X - Median) / IQR",
        note: "Ưu tiên hàng đầu khi dữ liệu có nhiều outliers mà không muốn xóa bỏ.",
        cram: true
      }
    ],
    commandSections: [
      {
        id: "cs-python",
        chipKey: "python",
        tocLabel: "Câu lệnh Python",
        title: "Tổng hợp câu lệnh quan trọng: Python",
        intro: "Python tự nhận diện kiểu dữ liệu khi gán giá trị, dùng thụt lề (4 dấu cách) để phân khối lệnh thay cho ngoặc nhọn {}.",
        groups: [
          {
            title: "1. Khai báo biến & Kiểu dữ liệu cơ bản",
            columns: ["Nội dung", "Cú pháp / Ví dụ", "Giải thích & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Gán biến & Kiểu cơ bản (int, float, str, bool)", ["x = 10; diem = 8.5", "ten = \"An\"; ok = True"], "int (nguyên), float (thực), str (nháy đơn/kép), bool (chỉ nhận True hoặc False)."],
              ["Kiểm tra kiểu dữ liệu", "type(x)", { text: "Trả về kiểu hiện tại của biến.", trap: "Định dạng output chuẩn: <class 'int'>, <class 'float'>." }],
              ["Ép kiểu thủ công", "int(\"5\"), float(3), str(10)", "Chuyển đổi tường minh giữa số nguyên, số thực và chuỗi."]
            ]
          },
          {
            title: "2. Các kiểu dữ liệu cấu trúc (Collection Data Types)",
            columns: ["Kiểu dữ liệu", "Cú pháp / Thao tác cơ bản", "Đặc điểm & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["List (Danh sách)", ["my_list = [1, \"An\", 3.5, 1]", "my_list[0]; my_list.append(4); my_list.remove(\"An\")"], "Có thứ tự, thay đổi được (mutable), cho phép trùng lặp."],
              ["Tuple (Bộ dữ liệu)", ["my_tuple = (1, 2, \"An\")", "my_tuple[1]"], { text: "Có thứ tự, bất biến (immutable) — không thể thêm/sửa/xóa trực tiếp phần tử.", trap: "Bẫy: Nếu tuple chứa list (vd t = ([1,2], 3)), sửa bên trong list t[0][1] = 4 vẫn hợp lệ; gán t[1] = 4 mới báo TypeError." }],
              ["Set (Tập hợp)", ["my_set = {1, 2, 3, 3}  # → {1, 2, 3}", "my_set.add(4); my_set.remove(2)"], "Không thứ tự, không chỉ mục (my_set[0] báo TypeError), tự loại bỏ trùng lặp."],
              ["Dictionary (Từ điển)", ["my_dict = {\"ten\": \"An\", \"tuoi\": 20}", "my_dict[\"ten\"]; my_dict[\"tuoi\"] = 21; del my_dict[\"tuoi\"]"], "Lưu cặp key: value; khóa (key) phải duy nhất. Dùng {} tạo dict rỗng (không phải set)."]
            ]
          },
          {
            title: "Bảng so sánh nhanh 4 kiểu dữ liệu cấu trúc",
            columns: ["Kiểu dữ liệu", "Ký hiệu", "Thứ tự (Chỉ mục)", "Thay đổi được?", "Trùng lặp phần tử?"],
            codeCols: [1],
            rows: [
              ["List", "[ ]", "Có", "Có", "Có"],
              ["Tuple", "( )", "Có", "Không", "Có"],
              ["Set", "{ }", "Không", "Có (thêm/xóa)", "Không"],
              ["Dict", "{k: v}", "Có (từ bản 3.7+)", "Có", "Khóa: Không / Giá trị: Có"]
            ]
          },
          {
            title: "3. Toán tử số học",
            columns: ["Phép toán", "Cú pháp ví dụ", "Kết quả & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Cộng / Trừ / Nhân", "5 + 3;  5 - 3;  5 * 3", "Cho 8, 2, 15 (giữ int nếu hai toán hạng là int)."],
              ["Chia số thực (/)", "5 / 2;  10 / 2", { text: "Cho 2.5 và 5.0.", trap: "Bẫy: Toán tử / luôn trả về float (<class 'float'>), kể cả khi chia hết." }],
              ["Chia lấy phần nguyên (//)", "5 // 2", "Cho 2 — luôn làm tròn xuống số nguyên gần nhất; giữ int nếu cả hai là int."],
              ["Chia lấy dư (%) & Lũy thừa (**)", "5 % 2;  2 ** 3", { text: "5 % 2 → 1 (modulo); 2 ** 3 → 8 (tương đương 2³).", trap: "Bẫy so sánh: 2 == 2.0 là True (giá trị), nhưng 2 is 2.0 là False (định danh bộ nhớ)." }]
            ]
          },
          {
            title: "4. Nhập xuất & Câu lệnh điều kiện (If - Else)",
            columns: ["Dạng lệnh", "Cú pháp / Ví dụ", "Giải thích & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["In & Nhập dữ liệu", ["print(\"Xin chào\")", "chuoi = input(\"Nhập: \")"], { text: "print() hiển thị ra console.", trap: "Bẫy: input() luôn trả về kiểu chuỗi (str), cần ép kiểu nếu tính toán số." }],
              ["If / If - Else / If - Elif - Else", ["if dk_1: ...", "elif dk_2: ...", "else: ..."], "Kiểm tra từ trên xuống, chỉ chạy nhánh đúng đầu tiên; sai hết mới vào else."],
              ["If rút gọn (Ternary)", "kq = x1 if dieu_kien else x2", "Gán x1 nếu điều kiện True, ngược lại gán x2."]
            ]
          },
          {
            title: "5. Vòng lặp (For & While) & Lệnh kiểm soát",
            columns: ["Dạng vòng lặp / Lệnh", "Cú pháp / Ví dụ", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Vòng lặp for với range", "for i in range(5): print(i)", "i chạy từ 0 đến 4 (range(n) chạy từ 0 đến n - 1, không gồm n)."],
              ["Vòng lặp for duyệt tập hợp", "for item in my_list: print(item)", "Lần lượt lấy từng phần tử trong List, Tuple, Set, String."],
              ["Vòng lặp while", "while dieu_kien: ...", "Tiếp tục lặp chừng nào điều kiện còn True."],
              ["Ngắt & Bỏ qua lượt lặp", "break  /  continue", "break thoát hẳn khỏi vòng lặp; continue bỏ qua phần còn lại của lượt hiện tại để sang lượt tiếp."]
            ]
          },
          {
            title: "6. Định nghĩa & Gọi hàm (Functions)",
            columns: ["Thành phần hàm", "Cú pháp / Ví dụ", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Hàm cơ bản & Tham số", ["def xin_chao(): print(\"Hello!\")", "def chao_ten(ten): print(\"Chào\", ten)"], "Đóng gói code tái sử dụng; truyền đối số qua tham số."],
              ["Tham số mặc định & Trả về", ["def tinh_luong(luong, thuong=0): ...", "def tinh_tong(a, b): return a + b"], "Không truyền thuong thì lấy mặc định 0; dùng return để trả kết quả ra ngoài."],
              ["Hàm ẩn danh (lambda)", ["binh_phuong = lambda x: x ** 2", "binh_phuong(5)  # → 25"], "Viết nhanh hàm ngắn trên một dòng."]
            ]
          }
        ]
      },
      {
        id: "cs-numpy",
        chipKey: "numpy",
        tocLabel: "Câu lệnh NumPy",
        title: "Tổng hợp câu lệnh quan trọng: NumPy",
        intro: "Import chuẩn: import numpy as np. Mảng ndarray lưu dữ liệu đồng nhất, thao tác vector hóa nhanh hơn vòng lặp Python.",
        groups: [
          {
            title: "1. Khai báo & Tạo mảng (Array Creation)",
            columns: ["Chức năng", "Cú pháp / Ví dụ", "Giải thích & Kết quả"],
            codeCols: [1],
            rows: [
              ["Tạo mảng từ List", ["np.array([1, 2, 3])", "np.array([[1, 2], [3, 4]])"], "Tạo mảng 1 chiều hoặc đa chiều (ma trận) từ danh sách Python."],
              ["Mảng toàn 0 / toàn 1 / đơn vị", ["np.zeros(5); np.zeros((2, 3))", "np.ones((3, 3)); np.eye(3)"], "zeros/ones tạo số thực 0.0 hoặc 1.0 theo tuple (hàng, cột); eye(3) tạo ma trận đơn vị 3×3."],
              ["Mảng tăng dần (arange)", "np.arange(0, 10, 2)", "Từ start đến sát stop theo step → [0, 2, 4, 6, 8] (không gồm 10)."],
              ["Mảng chia đều (linspace)", "np.linspace(0, 1, 5)", "Chia đoạn [0, 1] thành 5 điểm đều → [0., 0.25, 0.5, 0.75, 1.] (gồm cả điểm cuối)."],
              ["Mảng số ngẫu nhiên", ["np.random.rand(2, 3)", "np.random.randint(1, 10, size=(2, 2))"], "rand: số thực trong [0, 1); randint: số nguyên từ 1 đến sát 10."]
            ]
          },
          {
            title: "2. Kiểm tra thông tin cấu trúc mảng",
            columns: ["Chức năng", "Thuộc tính / Lệnh", "Ý nghĩa & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Kích thước mảng", "arr.shape", { text: "Trả về Tuple (số_hàng, số_cột), vd (2, 3).", trap: "Bẫy: np.array([[1, 2], [3, 4]]).shape → (2, 2), phân biệt với mảng 1D (4,)." }],
              ["Số chiều & Kiểu phần tử", "arr.ndim;  arr.dtype", "ndim trả số chiều (1, 2, 3...); dtype trả kiểu phần tử (int64, float64...)."],
              ["Thay đổi hình dạng", "arr.reshape(hàng, cột)", "Biến đổi sang kích thước mới (tổng số phần tử phải giữ nguyên)."]
            ]
          },
          {
            title: "3. Trích xuất dữ liệu & Phần tử (Indexing & Slicing)",
            columns: ["Phương pháp", "Cú pháp / Ví dụ", "Giải thích & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Truy cập & Cắt mảng 1D", ["arr[0];  arr[-1]", "arr[1:5];  arr[:3];  arr[::2]"], "Index bắt đầu từ 0 (-1 là cuối). Slicing [start:stop:step] lấy từ start đến sát stop."],
              ["Đảo ngược mảng (Slicing âm)", "arr[::-1]", { text: "Bước nhảy step = -1 duyệt từ cuối về đầu mảng.", trap: "Lưu ý: Slicing NumPy trả về View (sửa view làm đổi mảng gốc)." }],
              ["Truy cập & Cắt mảng 2D", ["arr[0, 2]", "arr[0, :];  arr[:, 1];  arr[0:2, 1:3]"], "Cú pháp arr[hàng, cột]: lấy ô đơn lẻ, nguyên hàng 0, nguyên cột 1, hoặc khối con."],
              ["Lọc điều kiện (Boolean Indexing)", "arr[arr > 5]", "Trả về mảng 1D gồm các phần tử > 5 (luôn tạo bản sao Copy)."],
              ["Lọc theo vị trí (Fancy Indexing)", "arr[[0, 2, 4]]", "Truyền List chỉ mục để lấy các phần tử tại vị trí 0, 2, 4 (tạo bản sao Copy)."],
              ["Tìm vị trí thỏa mãn", "np.where(arr > 5)", { text: "Trả về Tuple chứa chỉ mục (index) các phần tử > 5.", trap: "Phân biệt với dạng 3 tham số np.where(cond, x, y) trả về giá trị." }]
            ]
          },
          {
            title: "Bảng tổng hợp nhanh cú pháp cắt mảng 2D (arr[hàng, cột])",
            columns: ["Vùng cắt mong muốn", "Cú pháp NumPy tương ứng"],
            codeCols: [1],
            rows: [
              ["Lấy nguyên một hàng i", "arr[i, :]"],
              ["Lấy nguyên một cột j", "arr[:, j]"],
              ["Lấy một vài hàng liên tiếp (h1 đến sát h2)", "arr[h1:h2, :]"],
              ["Lấy một vài cột liên tiếp (c1 đến sát c2)", "arr[:, c1:c2]"],
              ["Lấy khối ma trận con ở giữa", "arr[h1:h2, c1:c2]"]
            ]
          },
          {
            title: "4. Phép tính Element-wise & Broadcasting",
            columns: ["Phép toán", "Toán tử & Hàm tương đương", "Mô tả & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Cộng / Trừ / Chia từng phần tử", ["arr1 + arr2  |  np.add(arr1, arr2)", "arr1 - arr2  |  np.subtract(arr1, arr2)", "arr1 / arr2  |  np.divide(arr1, arr2)"], "Thực hiện Element-wise trên từng cặp phần tử cùng vị trí."],
              ["Nhân từng phần tử & Lũy thừa", ["arr1 * arr2  |  np.multiply(arr1, arr2)", "arr1 ** 2    |  np.power(arr1, 2)"], { text: "Bình phương/nhân từng phần tử tương ứng.", trap: "Bẫy: * là nhân từng phần tử, KHÔNG phải nhân ma trận (@)." }],
              ["Broadcasting (khác kích thước)", "arr_2d + arr_1d", "Mảng (3×3) + (1×3): mảng 1D tự động mở rộng lặp lại thành 3 hàng để cộng."]
            ]
          },
          {
            title: "5. Các phép tính thống kê (Statistical Functions)",
            note: "Mặc định tính trên toàn bộ mảng. Thêm axis=0 (tính theo cột) hoặc axis=1 (tính theo hàng).",
            columns: ["Phép toán", "Cú pháp cơ bản", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Tổng & Trung bình & Trung vị", ["np.sum(arr) hoặc arr.sum()", "np.mean(arr);  np.median(arr)"], { text: "sum: tổng; mean: trung bình cộng; median: trung vị sau khi sắp xếp.", trap: "Bẫy NaN: Trong NumPy, nếu mảng có NaN thì np.sum() trả về nan — phải dùng np.nansum(), np.nanmean()." }],
              ["Độ lệch chuẩn & Phương sai", "np.std(arr);  np.var(arr)", "std: độ lệch chuẩn; var: phương sai (bình phương độ lệch chuẩn)."],
              ["Giá trị vs Vị trí cực trị", ["np.max(arr) / np.min(arr)", "np.argmax(arr) / np.argmin(arr)"], "max/min trả giá trị lớn/nhỏ nhất; argmax/argmin trả chỉ mục (index) của chúng."]
            ]
          },
          {
            title: "6. Phép tính ma trận & Đại số tuyến tính",
            columns: ["Phép toán", "Cú pháp câu lệnh", "Ý nghĩa toán học & Điều kiện"],
            codeCols: [1],
            rows: [
              ["Nhân ma trận", "A @ B  hoặc  np.dot(A, B)", "Nhân ma trận đại số (Hàng × Cột). Điều kiện: Số cột A = Số hàng B."],
              ["Chuyển vị ma trận", "A.T  hoặc  np.transpose(A)", "Đổi các hàng thành cột và ngược lại."],
              ["Định thức & Ma trận nghịch đảo", "np.linalg.det(A);  np.linalg.inv(A)", "det(A): định thức ma trận vuông; inv(A): nghịch đảo A⁻¹ (đk: det(A) ≠ 0)."],
              ["Giải hệ phương trình tuyến tính", "np.linalg.solve(A, b)", "Tìm nghiệm x cho hệ phương trình dạng Ax = b."]
            ]
          }
        ]
      },
      {
        id: "cs-pandas",
        chipKey: "pandas",
        tocLabel: "Câu lệnh Pandas",
        title: "Tổng hợp câu lệnh quan trọng: Pandas",
        intro: "Import chuẩn: import pandas as pd và import numpy as np.",
        groups: [
          {
            title: "1. Khai báo & Xem thông tin cơ bản",
            columns: ["Chức năng", "Cú pháp / Ví dụ", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Tạo Series & DataFrame", ["s = pd.Series([10, 20], index=['a', 'b'])", "df = pd.DataFrame({'Tên': ['An'], 'Tuổi': [20]})"], "Series: mảng 1D có nhãn chỉ mục; DataFrame: bảng 2D từ Dictionary."],
              ["Xem dữ liệu đầu / cuối", "df.head(n);  df.tail(n)", "Hiển thị n hàng đầu tiên hoặc cuối cùng (mặc định n = 5)."],
              ["Xem cấu trúc tổng quát", "df.shape;  df.info();  df.columns", "shape: (số_hàng, số_cột); info(): kiểu dữ liệu & số dòng khác null; columns: tên các cột."]
            ]
          },
          {
            title: "2. Thao tác biến đổi cột",
            columns: ["Chức năng", "Cú pháp / Ví dụ", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Thêm cột mới", ["df['Cột_Mới'] = 0", "df['Tổng'] = df['Toán'] + df['Văn']"], "Điền hằng số hoặc tạo cột mới từ phép tính giữa các cột sẵn có."],
              ["Thêm cột 1 điều kiện", "df['KQ'] = np.where(df['Điểm'] >= 5, 'Đạt', 'Trượt')", "Đúng điều kiện điền 'Đạt', ngược lại điền 'Trượt'."],
              ["Thêm cột nhiều điều kiện", ["dk = [df['Điểm'] >= 8, df['Điểm'] >= 5]", "kq = ['Giỏi', 'Khá']", "df['Xếp_Loại'] = np.select(dk, kq, default='TB')"], "Kiểm tra từ trên xuống để gán nhãn tương ứng; không trúng nhánh nào lấy default."],
              ["Đổi tên & Xóa cột trực tiếp", ["df.rename(columns={'Cũ': 'Mới'}, inplace=True)", "df.drop(columns=['Tên_Cột'], inplace=True)"], "Tham số inplace=True sửa trực tiếp lên DataFrame gốc."],
              ["Xóa / Lọc giữ nguyên bảng gốc", ["df_moi = df.drop(columns=['Tên_Cột'])", "df_moi = df[['Cột_1', 'Cột_2']]"], "Trả về DataFrame mới df_moi, bảng df gốc không bị thay đổi."]
            ]
          },
          {
            title: "3. Lọc & Trích xuất dữ liệu",
            columns: ["Chức năng", "Cú pháp / Ví dụ", "Giải thích & Bẫy đề thi"],
            codeCols: [1],
            rows: [
              ["Chọn 1 cột vs nhiều cột", ["df['Tên_Cột']", "df[['Cột_1', 'Cột_2']]"], "1 ngoặc [] trả về Series; 2 ngoặc [[]] trả về DataFrame con."],
              ["Lọc theo Vị trí (.iloc) vs Nhãn (.loc)", ["df.iloc[0:5, 0:2]", "df.loc[0:5, 'Tên':'Tuổi']"], { text: "iloc theo vị trí nguyên (bỏ điểm cuối); loc theo tên nhãn (gồm cả điểm cuối). df.iloc[[0]] → DataFrame; df.iloc[0] → Series.", trap: "Bẫy: data.iloc[[1, 2], [3, 0, 1]] trả về DataFrame con (hàng vị trí 1, 2 × cột vị trí 3, 0, 1). Tránh gán df['a'][0] = 10 (SettingWithCopyWarning)." }],
              ["Lọc 1 điều kiện", "df[df['Tuổi'] > 20]", "Lọc các hàng thỏa điều kiện tại cột 'Tuổi'."],
              ["Lọc nhiều điều kiện (& / |)", ["df[(df['Tuổi'] > 20) & (df['Phái'] == 'Nam')]", "df[(df['Điểm'] > 8) | (df['Điểm'] < 5)]"], { text: "& là VÀ (tất cả đúng); | là HOẶC (chỉ cần 1 đúng).", trap: "Bẫy: Bắt buộc bọc từng điều kiện trong dấu ngoặc đơn ()." }],
              ["Lọc theo danh sách (.isin)", "df[df['Thành_Phố'].isin(['Hà Nội', 'HCM'])]", "Lọc các dòng có giá trị nằm trong danh sách liệt kê."]
            ]
          },
          {
            title: "4. Các phép tính toán học & Thống kê",
            note: "Mặc định Pandas tự bỏ qua NaN khi tính theo từng cột (axis=0). Muốn tính theo từng dòng thì truyền axis=1.",
            columns: ["Phép toán", "Cú pháp / Ví dụ", "Giải thích"],
            codeCols: [1],
            rows: [
              ["Tóm tắt thống kê nhanh", "df.describe()", "Trả bảng thống kê (count, mean, std, min, 25%, 50%, 75%, max) cho cột số."],
              ["Tổng / Trung bình / Trung vị", "df['Lương'].sum(); df['Tuổi'].mean(); df['Lương'].median()", "sum: tổng; mean: trung bình cộng; median: trung vị giữa dãy."],
              ["Cực trị & Tổng tích lũy", ["df['Điểm'].max() / df['Điểm'].min()", "df['Doanh_Thu'].cumsum()"], "max/min lấy cực trị cột; cumsum tính tổng cộng dồn qua từng hàng."],
              ["Đếm tần suất vs Đếm hợp lệ", ["df['Giới_Tính'].value_counts()", "df['Tên'].count()"], "value_counts() đếm số lần xuất hiện từng giá trị; count() đếm tổng dòng khác NaN."]
            ]
          },
          {
            title: "5. Đọc & Lưu trữ dữ liệu (Data I/O)",
            columns: ["Định dạng", "Cú pháp ĐỌC (Read)", "Cú pháp LƯU (Write)", "Ghi chú quan trọng"],
            codeCols: [1, 2],
            rows: [
              ["File Text (.txt)", "pd.read_csv('f.txt', sep='\\t')", "df.to_csv('f.txt', sep='\\t', index=False)", "Chỉ định ký tự phân tách sep (thường là Tab \\t)."],
              ["CSV (.csv)", "pd.read_csv('file.csv')", "df.to_csv('file.csv', index=False)", "Luôn thêm index=False khi lưu để tránh sinh thêm cột số thứ tự."],
              ["Excel (.xlsx)", "pd.read_excel('file.xlsx')", "df.to_excel('file.xlsx', index=False)", "Cần cài thư viện hỗ trợ: pip install openpyxl."],
              ["JSON (.json)", "pd.read_json('file.json')", "df.to_json('file.json', orient='records', force_ascii=False)", "force_ascii=False giữ nguyên tiếng Việt có dấu khi xuất JSON."],
              ["SQL Database", "pd.read_sql('SELECT...', con)", "df.to_sql('table', con, if_exists='replace', index=False)", "con là biến kết nối DB; if_exists='replace' ghi đè nếu bảng đã tồn tại."],
              ["Clipboard", "pd.read_clipboard()", "df.to_clipboard(index=False)", "Đọc dữ liệu vừa Ctrl+C hoặc chép DataFrame vào bộ nhớ tạm."]
            ]
          }
        ]
      }
    ],
    extraApis: [
      { area: "Làm sạch (Ch.5)", syntax: "df.dropna(how='any'|'all', thresh=3) / df.fillna(...) / df.drop_duplicates(keep='first'|'last'|False)", behavior: "Xử lý thiếu (MCAR/MAR/MNAR; mean, median, mode, ffill/bfill, interpolate) và lọc trùng.", cram: true },
      { area: "Mã hóa (Ch.5)", syntax: "pd.get_dummies(df, drop_first=True) / df['c'].astype('category')", behavior: "Nominal dùng One-Hot (drop_first tránh đa cộng tuyến); Ordinal giữ đúng thứ tự.", cram: true },
      { area: "MultiIndex & Gộp (Ch.6)", syntax: "pd.merge(..., how='inner'|'left'|'right'|'outer') / pd.concat(..., axis=0|1) / .xs()", behavior: "NaN trong khóa merge KHÔNG bao giờ khớp nhau; combine_first() lấp khuyết từ bảng khác.", cram: true },
      { area: "Tái cấu trúc (Ch.6)", syntax: "df.melt() / df.pivot() / df.pivot_table(aggfunc='mean') / stack() / unstack()", behavior: "melt/stack chuyển Wide → Long; pivot lỗi nếu cặp trùng (dùng pivot_table).", cram: true },
      { area: "Matplotlib (Ch.7)", syntax: "fig, axes = plt.subplots(r, c) / fig.savefig('c.png', dpi=400)", behavior: "Tránh cắt trục y ≠ 0, tránh 3D; 3 bảng màu Qualitative / Sequential / Diverging.", cram: true },
      { area: "Seaborn (Ch.7)", syntax: "sns.barplot() / histplot(kde=True) / regplot() / pairplot() / catplot()", behavior: "barplot kèm thanh tin cậy 95%; biểu đồ tương tác web dùng Plotly, Bokeh, Altair.", cram: true }
    ]
  },

  traps: [
    {
      id: "trap-1",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.2.1",
      title: "Phép chia <code>/</code> &amp; So sánh <code>==</code> vs <code>is</code>",
      prompt: "Kết quả của <code>type(10 / 2)</code>, <code>2 == 2.0</code> và <code>2 is 2.0</code> là gì?",
      code: "print(type(10 / 2))\nprint(2 == 2.0, 2 is 2.0)",
      answer: "<strong><code>&lt;class 'float'&gt;</code></strong> và <strong><code>True False</code></strong>. Phép chia <code>/</code> luôn trả về <code>float</code> (<code>5.0</code>); <code>==</code> so sánh giá trị nên <code>True</code>, còn <code>is</code> so sánh định danh đối tượng trong bộ nhớ nên <code>False</code>."
    },
    {
      id: "trap-2",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.2.2",
      title: "Khởi tạo rỗng <code>{}</code> vs <code>set()</code>",
      prompt: "Biến <code>a = {}</code> có phải là một tập hợp (<code>set</code>) rỗng không?",
      code: "a = {}\nb = set()\nprint(type(a), type(b))",
      answer: "<strong>KHÔNG:</strong> <code>{}</code> luôn tạo ra <strong>Dictionary rỗng</strong> (<code>&lt;class 'dict'&gt;</code>). Muốn tạo Set rỗng bắt buộc phải dùng <code>set()</code>."
    },
    {
      id: "trap-3",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.2.2",
      title: "Tuple bất biến nhưng chứa List bên trong",
      prompt: "Đoạn code <code>t = ([1, 2], 3)</code> bị lỗi ở dòng nào?",
      code: "t = ([1, 2], 3)\n# t[0] = [4]    # (1)\nt[0][1] = 4     # (2)\nprint(t)",
      answer: "Dòng <code>(1)</code> báo <strong><code>TypeError</code></strong> vì gán lại phần tử của tuple. Dòng <code>(2)</code> <strong>chạy hợp lệ</strong> và in ra <code>([1, 4], 3)</code> vì phần tử <code>t[0]</code> là một <code>list</code> (khả biến)."
    },
    {
      id: "trap-4",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.4.2",
      title: "Slicing List &amp; <code>.iloc</code> vs <code>.loc</code>",
      prompt: "Sự khác nhau về phần tử cuối khi cắt lát List / <code>.iloc</code> so với <code>.loc</code>?",
      code: "nums = [10, 20, 30, 40, 50, 60]\nnums[2:5]\ns.loc['b':'d']\ndf.iloc[[0]]  # vs df.iloc[0]",
      answer: "List <code>[2:5]</code> và Pandas <code>.iloc[2:5]</code> <strong>KHÔNG</strong> lấy phần tử cuối (chỉ lấy <code>2, 3, 4</code>). Ngược lại <code>.loc['b':'d']</code> <strong>CÓ</strong> lấy cả <code>'d'</code>. Ngoài ra <code>df.iloc[[0]]</code> trả DataFrame, còn <code>df.iloc[0]</code> trả Series."
    },
    {
      id: "trap-5",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.3.2",
      title: "NumPy Slicing (View) vs Copy",
      prompt: "Gán <code>sub[:] = 100</code> trên lát cắt mảng NumPy <code>sub = arr[1:4]</code> có làm đổi <code>arr</code> gốc không?",
      code: "arr = np.array([1, 2, 3, 4, 5])\nsub = arr[1:4]\nsub[0] = 100\nprint(arr)",
      answer: "<strong>CÓ:</strong> Kết quả <code>[1, 100, 3, 4, 5]</code>. Cắt lát NumPy trả về <strong>View</strong> dùng chung bộ nhớ với mảng gốc (muốn tách phải gọi <code>.copy()</code>)."
    },
    {
      id: "trap-6",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Phụ lục & Ch.3.3, 4.3",
      title: "Trục <code>axis=0</code> vs <code>axis=1</code> trong NumPy &amp; Pandas",
      prompt: "Khi gọi <code>arr.mean(axis=0)</code> và <code>df.sum(axis=1)</code>, phép tính chạy theo hàng hay theo cột?",
      answer: "<strong><code>axis=0</code></strong> thao tác theo chiều dọc (tính kết quả cho <strong>từng cột</strong>); <strong><code>axis=1</code></strong> thao tác theo chiều ngang (tính kết quả cho <strong>từng hàng</strong>)."
    },
    {
      id: "trap-7",
      kind: "Đoán Output Code",
      cram: true,
      source: "Phụ lục & Ch.3.3, 4.3",
      title: "Xử lý <code>NaN</code> trong NumPy vs Pandas",
      prompt: "Khi dữ liệu chứa <code>np.nan</code>, kết quả của <code>np.sum(arr)</code> khác gì <code>df.sum()</code>?",
      code: "arr = np.array([1.0, np.nan, 3.0])\nprint(np.sum(arr), np.nansum(arr))",
      answer: "<code>np.sum(arr)</code> trả về <strong><code>nan</code></strong> (phải dùng <code>np.nansum(arr) → 4.0</code>). Ngược lại <code>df.sum()</code> của Pandas mặc định tự động bỏ qua <code>NaN</code> (<code>skipna=True</code>)."
    },
    {
      id: "trap-8",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Phụ lục & Ch.2.3",
      title: "Thứ tự tham số hàm Python &amp; Thiếu <code>return</code>",
      prompt: "Thứ tự khai báo tham số nào hợp lệ trong <code>def</code>, và hàm không có <code>return</code> trả về gì?",
      code: "def f(a, b=1, *args, **kwargs):\n    pass",
      answer: "Thứ tự bắt buộc: <strong>Bắt buộc → Mặc định → <code>*args</code> (tuple) → <code>**kwargs</code> (dict)</strong>. Nếu thiếu lệnh <code>return</code>, hàm mặc định trả về <strong><code>None</code></strong>."
    },
    {
      id: "trap-9",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Phụ lục & Ch.6.3",
      title: "<code>pivot()</code> vs <code>pivot_table()</code> khi trùng khóa",
      prompt: "Chuyện gì xảy ra nếu gọi <code>df.pivot(index, columns, values)</code> trên dữ liệu có cặp <code>(index, columns)</code> lặp lại?",
      answer: "<code>df.pivot()</code> sẽ <strong>báo lỗi</strong> (<code>ValueError</code>) nếu tồn tại cặp trùng lặp. Khi đó bắt buộc dùng <strong><code>df.pivot_table(..., aggfunc='mean')</code></strong> để tổng hợp."
    },
    {
      id: "trap-10",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Phụ lục & Ch.6.2",
      title: "<code>pd.merge()</code> khi cột khóa chứa <code>NaN</code>",
      prompt: "Nếu cả bảng trái và bảng phải đều có giá trị <code>NaN</code> ở cột khóa <code>on='key'</code>, <code>pd.merge()</code> có ghép hai hàng đó lại không?",
      answer: "<strong>KHÔNG:</strong> Khi dùng <code>pd.merge()</code>, hai hàng đều có khóa là <code>NaN</code> sẽ <strong>không bao giờ được ghép cặp</strong> với nhau."
    },
    {
      id: "trap-11",
      kind: "Bẫy lý thuyết",
      cram: true,
      source: "Ch.7.1–7.2 (Nguyên tắc Wilke)",
      title: "Bẫy trục tung Bar chart, Biểu đồ 3D &amp; Pie chart",
      prompt: "Ba lỗi trình bày trực quan hóa phổ biến cần tránh tuyệt đối theo nguyên tắc Wilke là gì?",
      answer: "1) <strong>Cắt trục tung</strong> (trục y ≠ 0 trên Bar chart làm phóng đại sai lệch). 2) <strong>Hiệu ứng 3D</strong> làm méo tỷ lệ diện tích/góc. 3) <strong>Pie chart</strong> nhiều nhóm (khó so sánh góc; nên thay bằng Bar/Dot plot)."
    }
  ]
};
