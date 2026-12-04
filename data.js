window.STUDY_DATA = {
  chapters: [
    {
      "id": "ch-1",
      "num": 1,
      "title": "Chương 1: Tổng quan Khoa học dữ liệu & Tư duy phân tích trong Kinh doanh",
      "source": "Review KHDL_Python.docx — Chương 1",
      "sections": [
        {
          "id": "ch-1-1",
          "title": "1.1. Khái niệm, Trụ cột & Tư duy phân tích dữ liệu",
          "points": [
            {
              "cram": false,
              "lead": "Dữ liệu là tài sản chiến lược",
              "body": "Dữ liệu thô (sự kiện, con số, ký tự) chỉ tạo lợi thế cạnh tranh khi được khai thác qua <em>tư duy phân tích dữ liệu (data-analytic thinking)</em> để ra quyết định dựa trên bằng chứng, tránh thiên kiến nhận thức và cảm tính."
            },
            {
              "cram": true,
              "lead": "3 trụ cột Khoa học dữ liệu",
              "body": "Lĩnh vực liên ngành kết hợp: <strong>(1) Toán học &amp; Thống kê</strong>, <strong>(2) Khoa học máy tính</strong>, và <strong>(3) Kiến thức chuyên môn (Domain knowledge)</strong>. <em>(Lưu ý bẫy: Quản lý nhân sự không thuộc 3 trụ cột này).</em>"
            },
            {
              "cram": true,
              "lead": "Đặc thù dữ liệu Kinh tế – Kinh doanh",
              "body": "Phản ánh hành vi con người trong tiêu dùng, đầu tư nên biến động cao. Ngoài độ chính xác, mô hình cần <strong>tính khả giải (interpretability)</strong> và minh bạch kinh tế học (tránh lạm dụng hộp đen thuần túy), hướng tới tối ưu hiệu quả kinh tế và nâng cao năng suất."
            }
          ]
        },
        {
          "id": "ch-1-2",
          "title": "1.2. Chu trình Khoa học dữ liệu & Các vị trí nghề nghiệp",
          "points": [
            {
              "cram": true,
              "lead": "Chu trình KHDL 6 bước chuẩn",
              "body": "<strong>(1) Xác định bài toán</strong> (gắn mục tiêu chiến lược) → <strong>(2) Thu thập dữ liệu</strong> (CSDL nội bộ, API, Web scraping, IoT; chú ý pháp lý và quyền riêng tư) → <strong>(3) Xử lý &amp; Làm sạch</strong> (chiếm phần lớn thời gian dự án) → <strong>(4) Khai phá EDA</strong> (tìm xu hướng, tương quan, ngoại lệ) → <strong>(5) Xây dựng &amp; Đánh giá mô hình</strong> (chỉ số thống kê &amp; ý nghĩa kinh doanh) → <strong>(6) Triển khai &amp; Giám sát</strong> (dashboard, báo cáo, theo dõi hiệu suất)."
            }
          ],
          "table": {
            "columns": [
              "Vai trò / Vị trí",
              "Trọng tâm công việc & Công cụ đặc trưng"
            ],
            "codeCols": [],
            "rows": [
              [
                "Data Engineer (Kỹ sư dữ liệu)",
                "Thiết kế, xây dựng hạ tầng dữ liệu, quy trình ETL/ELT (Extract – Transform – Load), Data Warehouse (dữ liệu có cấu trúc phục vụ truy vấn hiệu suất cao) và Data Lake (dữ liệu thô đa định dạng). Thành thạo SQL, Python."
              ],
              [
                "Data Analyst (Chuyên viên phân tích)",
                "Khai phá dữ liệu (EDA), đánh giá chất lượng dữ liệu, diễn giải xu hướng bằng thống kê mô tả và trực quan hóa. Phân nhánh: Business, Product (hành vi nền tảng số), Marketing (chi phí quảng cáo), Financial (dự báo tài chính), Operations (chuỗi cung ứng)."
              ],
              [
                "Data Scientist (Nhà khoa học dữ liệu)",
                "Tham gia toàn bộ chu trình từ thu thập đến triển khai, tập trung vào Học máy (Machine Learning) để dự đoán, điền giá trị thiếu/ngoại lệ và kỹ năng kể chuyện bằng dữ liệu (Data Storytelling)."
              ]
            ]
          }
        },
        {
          "id": "ch-1-3",
          "title": "1.3. Phân loại dữ liệu & Định dạng tệp",
          "points": [
            {
              "cram": true,
              "lead": "Dữ liệu có cấu trúc (Structured)",
              "body": "Tuân theo lược đồ cố định dạng bảng hàng – cột: CSDL quan hệ <code>SQL</code>, bảng tính <code>Excel</code>, <code>CSV</code> (phân tách dấu phẩy <code>','</code>), <code>TSV</code> (phân tách tab <code>'\\t'</code>)."
            },
            {
              "cram": true,
              "lead": "Dữ liệu bán cấu trúc (Semi-structured)",
              "body": "Không có bảng cố định nhưng có thẻ hoặc cặp khóa–giá trị để tổ chức dữ liệu: <code>JSON</code> (cặp key-value, khóa phải là chuỗi, <code>null</code> tương ứng <code>None</code> trong Python) và <code>XML</code> (thẻ tự định nghĩa dạng phân cấp)."
            },
            {
              "cram": false,
              "lead": "Dữ liệu phi cấu trúc (Unstructured)",
              "body": "Hình ảnh (<code>PNG</code>), âm thanh (<code>MP3</code>), video, văn bản tự do, tệp <code>PDF</code> (dùng để trình bày thống nhất)."
            }
          ]
        }
      ],
      "textbookNote": "Mục tiêu tối hậu của phân tích dữ liệu trong Kinh tế – Kinh doanh là ra quyết định dựa trên bằng chứng, tối ưu hóa hiệu quả kinh tế và nâng cao năng suất."
    },
    {
      "id": "ch-2",
      "num": 2,
      "title": "Chương 2: Lập trình Python cơ bản & Cấu trúc dữ liệu",
      "source": "Review KHDL_Python.docx — Chương 2",
      "sections": [
        {
          "id": "ch-2-1",
          "title": "2.1. Biến, Kiểu dữ liệu & Toán tử",
          "points": [
            {
              "cram": false,
              "lead": "Quy tắc đặt tên biến & 4 kiểu cơ bản",
              "body": "Tên hợp lệ bắt đầu bằng chữ cái hoặc <code>_</code> (vd <code>_my_variable</code>); không bắt đầu bằng số, không trùng từ khóa (<code>for</code>, <code>while</code>). 4 kiểu cơ bản: <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code> (<code>True</code>/<code>False</code>). Dùng <code>type()</code> để kiểm tra kiểu."
            },
            {
              "cram": true,
              "lead": "Ép kiểu & Giá trị Falsy",
              "body": "<code>int(5.99)</code> cắt phần thập phân trả về <code>5</code> (làm tròn xuống); chuyển chuỗi không phải số như <code>float('hello')</code> gây <code>ValueError</code>. Các giá trị bị coi là <code>False</code> (Falsy): <code>0</code>, <code>0.0</code>, <code>False</code>, <code>None</code> và các cấu trúc rỗng (<code>''</code>, <code>[]</code>, <code>()</code>, <code>{}</code>, <code>set()</code>)."
            },
            {
              "cram": true,
              "lead": "Toán tử số học, so sánh (== vs is) & logic",
              "body": "<code>/</code> luôn trả về <code>float</code>; <code>//</code> chia nguyên làm tròn xuống; <code>%</code> chia lấy dư; <code>**</code> lũy thừa. So sánh: <code>==</code> kiểm tra <strong>giá trị</strong>, còn <code>is</code> kiểm tra <strong>định danh bộ nhớ</strong>. Toán tử logic: <code>and</code>, <code>or</code>, <code>not</code>.",
              "code": "10 / 2          # 5.0 (<class 'float'>)\n7 % 3; 2 ** 4   # 1 và 16\n2 == 2.0        # True (cùng giá trị)\n2 is 2.0        # False (khác đối tượng trong bộ nhớ)"
            }
          ]
        },
        {
          "id": "ch-2-2",
          "title": "2.2. Bốn cấu trúc dữ liệu tích hợp (Built-in Data Structures)",
          "points": [
            {
              "cram": true,
              "lead": "Tham chiếu vs Bản sao & Tuple chứa List",
              "body": "Gán <code>b = a</code> trên <code>list</code> chỉ tạo tham chiếu cùng đối tượng (cần dùng <code>a.copy()</code> để tách). <code>tuple</code> bất biến nhưng nếu chứa <code>list</code> bên trong thì phần tử của <code>list</code> vẫn sửa được. Dùng <code>{}</code> tạo <code>dict</code> rỗng (không phải <code>set</code>); dùng <code>d.get('c', 0)</code> để tránh <code>KeyError</code>.",
              "code": "t = ([1, 2], 3)\nt[0][1] = 4   # Hợp lệ → ([1, 4], 3)\n# t[0] = [9]  # Báo TypeError (tuple bất biến)\ns, _ = (1, 2) # Bỏ qua phần tử khi giải nén"
            }
          ],
          "table": {
            "columns": [
              "Cấu trúc",
              "Ký hiệu & Khởi tạo rỗng",
              "Đặc điểm cốt lõi",
              "Lưu ý & Thao tác thường gặp"
            ],
            "codeCols": [
              1
            ],
            "rows": [
              [
                "List (Danh sách)",
                [
                  "[1, 2, 3]",
                  "Rỗng: [] hoặc list()"
                ],
                "Có thứ tự, khả biến (mutable), cho phép trùng lặp.",
                "Chỉ số từ 0; âm -1 là cuối. Slicing [2:5] lấy 2, 3, 4. Gán b = a chỉ tham chiếu; dùng a.copy()."
              ],
              [
                "Tuple (Bộ)",
                [
                  "(1, 2, 3)",
                  "Rỗng: () hoặc tuple()"
                ],
                "Có thứ tự, bất biến (immutable — không sửa sau khi tạo).",
                "Sửa trực tiếp gây TypeError; nhưng list bên trong tuple vẫn sửa được. Dùng _ bỏ qua khi giải nén."
              ],
              [
                "Set (Tập hợp)",
                [
                  "{1, 2, 3}",
                  "Rỗng: set() ({} là dict rỗng)"
                ],
                "Không thứ tự, phần tử duy nhất (tự loại trùng) & bất biến.",
                "Không hỗ trợ indexing (s[0] gây TypeError). Dùng lọc trùng nhanh."
              ],
              [
                "Dictionary (Từ điển)",
                [
                  "{'a': 1, 'b': 2}",
                  "Rỗng: {} hoặc dict()"
                ],
                "Cặp key: value. Key duy nhất và phải bất biến (không dùng list làm key).",
                "d['c'] gây KeyError nếu thiếu; dùng d.get('c', 0). for mặc định duyệt keys; .items() duyệt cả key & value."
              ]
            ]
          }
        },
        {
          "id": "ch-2-3",
          "title": "2.3. Vòng lặp, Hàm, Chuỗi & Xử lý tệp",
          "points": [
            {
              "cram": false,
              "lead": "Điều khiển & Vòng lặp (for / while / else)",
              "body": "Phân khối bằng thụt lề; tam phân <code>val_true if cond else val_false</code>. Dùng <code>range(start, stop, step)</code>, <code>enumerate()</code> (lấy index + giá trị), <code>zip()</code> (dừng theo dãy ngắn nhất). <code>break</code> thoát hẳn; <code>continue</code> bỏ qua lượt hiện tại; nhánh <code>else</code> sau vòng lặp chạy khi <strong>không gặp <code>break</code></strong>."
            },
            {
              "cram": true,
              "lead": "Hàm (def / lambda) & Phạm vi biến LEGB",
              "body": "Hàm thiếu <code>return</code> trả về <code>None</code>. Thứ tự tham số bắt buộc: <strong>Bắt buộc → Mặc định (<code>c=1</code>) → <code>*args</code> (tuple) → <code>**kwargs</code> (dict)</strong>. Hàm ẩn danh <code>lambda x, y: x + y</code> viết 1 dòng. Quy tắc tìm biến <strong>LEGB</strong>: Local → Enclosing → Global → Built-in.",
              "code": "def fn(a, b=1, *args, **kwargs):\n    return a + b\nf = lambda x, y: x + y"
            },
            {
              "cram": false,
              "lead": "Chuỗi, Comprehension & Đọc tệp an toàn",
              "body": "Chuỗi là bất biến: <code>.upper()</code>, <code>.lower()</code>, <code>.strip()</code>, <code>.replace()</code>, <code>.split()</code>, <code>.join()</code>, <code>.startswith()</code>, <code>.endswith()</code>, <code>.find()</code> luôn trả chuỗi mới; f-string <code>{var:.2f}</code>. List comprehension <code>[x**2 for x in nums if x%2==0]</code> vs Generator <code>(x*x for x in range(10))</code> (tính lười, tiết kiệm RAM). Đọc tệp dùng <code>with open('file.txt') as f:</code> và <code>for line in f:</code>."
            }
          ]
        }
      ]
    },
    {
      "id": "ch-3",
      "num": 3,
      "title": "Chương 3: Tính toán số học với thư viện NumPy",
      "source": "Review KHDL_Python.docx — Chương 3",
      "sections": [
        {
          "id": "ch-3-1",
          "title": "3.1. Mảng đa chiều ndarray & Các hàm khởi tạo",
          "points": [
            {
              "cram": true,
              "lead": "Đặc điểm & Thuộc tính ndarray",
              "body": "Xử lý nhanh, tốn ít RAM hơn Python list; mọi phần tử cùng 1 kiểu (<code>.dtype</code>). Thuộc tính: <code>.ndim</code> (số chiều), <code>.shape</code> (tuple kích thước), <code>.size</code> (tổng phần tử), <code>.dtype</code>. Đổi kiểu bằng <code>.astype('float64')</code>."
            },
            {
              "cram": true,
              "lead": "Các hàm khởi tạo mảng chuẩn & ngẫu nhiên",
              "body": "<code>np.array([...])</code>, <code>zeros((2,3))</code>, <code>ones((2,3))</code>, <code>empty()</code> (chưa khởi tạo), <code>full((3,3), 9)</code>, <code>eye(3)</code>/<code>identity(3)</code> (đơn vị), <code>zeros_like(arr)</code>. Dãy số: <code>np.arange(start, stop, step)</code> (<strong>không</strong> gồm <code>stop</code>) vs <code>np.linspace(0, 1, 10)</code> (chia đều 10 điểm, <strong>gồm cả</strong> điểm cuối <code>1</code>). Ngẫu nhiên: <code>rand()</code> <code>[0,1)</code>, <code>randn()</code> (chuẩn), <code>randint(5, 10, size=4)</code> (5 đến 9), <code>choice()</code>."
            }
          ]
        },
        {
          "id": "ch-3-2",
          "title": "3.2. Chỉ số (Indexing), Cắt lát (Slicing) & Biến đổi hình dạng",
          "points": [
            {
              "cram": true,
              "lead": "Slicing trả về View (không phải Copy)",
              "body": "Mảng 2D truy cập bằng <code>arr[i, j]</code>, cột thứ <code>i</code> bằng <code>arr[:, i]</code>, đảo ngược bằng <code>arr[::-1]</code>. <strong>Cảnh báo:</strong> Slicing NumPy tạo <em>view</em> dùng chung bộ nhớ — sửa lát cắt làm đổi mảng gốc (dùng <code>arr.copy()</code> để tách độc lập).",
              "code": "sub = arr[5:8]\nsub[:] = 100  # Làm thay đổi trực tiếp mảng arr gốc!"
            },
            {
              "cram": true,
              "lead": "Boolean & Fancy Indexing",
              "body": "Lọc điều kiện <code>arr[arr &gt; 5]</code>; đếm phần tử thỏa <code>(arr &gt; 5).sum()</code>; tìm chỉ số <code>np.where(arr &lt; 0)</code>; kiểm tra thuộc tập <code>np.isin(arr, vals)</code>; Fancy indexing <code>arr[[0, 2, 4]]</code>."
            },
            {
              "cram": false,
              "lead": "Biến đổi, Ghép/Tách & Lặp mảng (repeat vs tile)",
              "body": "<code>reshape(-1, 4)</code> (<code>-1</code> tự tính), <code>.T</code> (chuyển vị), <code>flatten()</code> &amp; <code>ravel()</code> (duỗi 1D). Ghép: <code>vstack()</code> (dọc), <code>hstack()</code> (ngang), <code>concatenate(..., axis=...)</code>; tách: <code>hsplit()</code>, <code>vsplit()</code>.",
              "code": "a = np.array([1, 2])\nnp.repeat(a, 3)  # array([1, 1, 1, 2, 2, 2])\nnp.tile(a, 3)    # array([1, 2, 1, 2, 1, 2])"
            }
          ]
        },
        {
          "id": "ch-3-3",
          "title": "3.3. Phép toán Vector hóa, Broadcasting & Thống kê",
          "points": [
            {
              "cram": true,
              "lead": "Phép toán Element-wise, Nhân ma trận & Broadcasting",
              "body": "<code>*, +, -, /</code> tính theo từng phần tử (<em>element-wise</em>); nhân ma trận / tích vô hướng dùng <code>np.dot(a, b)</code> hoặc <code>@</code>. Broadcasting tự động mở rộng mảng nhỏ (vd <code>(3,)</code>) để tính với mảng lớn (vd <code>(2, 3)</code>)."
            },
            {
              "cram": true,
              "lead": "Trục (axis) & Xử lý NaN trong thống kê",
              "body": "<code>axis=0</code> tính dọc theo cột (cho từng cột); <code>axis=1</code> tính ngang theo hàng (cho từng hàng). Hàm: <code>sum, mean, std, var, min, max, argmin, argmax</code> (trả chỉ số), <code>cumsum</code>, <code>np.trace()</code> (đường chéo chính), <code>np.unique()</code>. <strong>Bẫy NaN:</strong> <code>np.sum()</code> trả về <code>nan</code> nếu có <code>NaN</code> — phải dùng <code>np.nansum()</code>, <code>np.nanmean()</code>.",
              "code": "arr = np.array([1.0, np.nan, 3.0])\nnp.sum(arr)     # nan\nnp.nansum(arr)  # 4.0"
            }
          ]
        }
      ]
    },
    {
      "id": "ch-4",
      "num": 4,
      "title": "Chương 4: Thao tác dữ liệu cốt lõi với Pandas",
      "source": "Review KHDL_Python.docx — Chương 4",
      "sections": [
        {
          "id": "ch-4-1",
          "title": "4.1. Series, DataFrame & Đối tượng Index",
          "points": [
            {
              "cram": false,
              "lead": "Series & DataFrame",
              "body": "<code>Series</code> là mảng 1D có nhãn chỉ số; <code>DataFrame</code> là bảng 2D gồm nhiều cột có thể khác kiểu dữ liệu. Xem nhanh dùng <code>.head()</code> (5 dòng đầu), <code>.tail()</code> (5 dòng cuối); tạo bản sao an toàn bằng <code>df.copy()</code>."
            },
            {
              "cram": true,
              "lead": "Đặc điểm bất biến của Index",
              "body": "Đối tượng <code>Index</code> là <strong>bất biến</strong> (gán <code>index[1] = 'd'</code> gây <code>TypeError</code>) nhưng cho phép nhãn trùng lặp (kiểm tra bằng <code>.is_unique</code>). Hỗ trợ tập hợp: <code>.union()</code>, <code>.intersection()</code>, <code>.difference()</code>, <code>.isin()</code>."
            },
            {
              "cram": true,
              "lead": "Căn chỉnh dữ liệu tự động (Auto Alignment)",
              "body": "Cộng hai Series/DataFrame khác chỉ số sẽ tự căn chỉnh theo nhãn và điền <code>NaN</code> vào vị trí không khớp. Dùng <code>df1.add(df2, fill_value=0)</code> để lấp <code>0</code> trước khi cộng."
            }
          ]
        },
        {
          "id": "ch-4-2",
          "title": "4.2. Truy xuất dữ liệu: loc, iloc, at, iat",
          "points": [
            {
              "cram": true,
              "lead": "Phân biệt cắt lát điểm cuối & Kiểu trả về của .iloc",
              "body": "<code>.loc</code> cắt theo nhãn <strong>gồm cả điểm cuối</strong>, còn <code>.iloc</code> theo vị trí số nguyên <strong>bỏ điểm cuối</strong>. Chú ý dấu ngoặc kép vuông khi truyền vào <code>.iloc</code> để tránh nhầm Series vs DataFrame, và tránh gán chuỗi gây <code>SettingWithCopyWarning</code>.",
              "code": "obj.loc['b':'d']   # Lấy cả 'b', 'c', 'd'\ndf.iloc[[0]]       # Trả về DataFrame (1 hàng)\ndf.iloc[0]         # Trả về Series\n# df['a'][0] = 10  # Cảnh báo SettingWithCopyWarning → dùng df.loc[0, 'a'] = 10"
            }
          ],
          "table": {
            "columns": [
              "Phương thức",
              "Cơ chế truy xuất",
              "Quy tắc cắt lát (Slicing) & Lưu ý quan trọng"
            ],
            "codeCols": [
              0
            ],
            "rows": [
              [
                ".loc[nhãn_hàng, nhãn_cột]",
                "Truy xuất theo TÊN (nhãn)",
                "Cắt lát theo nhãn BAO GỒM CẢ ĐIỂM CUỐI (vd obj['b':'d'] lấy cả 'b', 'c', 'd'). Dùng gán an toàn, tránh SettingWithCopyWarning."
              ],
              [
                ".iloc[vị_trí_hàng, vị_trí_cột]",
                "Truy xuất theo VỊ TRÍ SỐ NGUYÊN (từ 0)",
                "Cắt lát số nguyên KHÔNG gồm điểm cuối. df.iloc[[0]] trả DataFrame; df.iloc[0] trả Series."
              ],
              [
                ".at[...] / .iat[...]",
                "Truy xuất 1 GIÁ TRỊ VÔ HƯỚNG duy nhất",
                ".at dùng nhãn, .iat dùng vị trí số nguyên. Nhanh hơn nhiều so với .loc/.iloc khi chỉ lấy 1 ô."
              ],
              [
                "Lọc điều kiện & .query()",
                "Boolean indexing hoặc biểu thức chuỗi",
                "df[df['A'].isin(['foo','bar'])], df['A'].between(l, r), df.query('A > B'). Tránh gán chuỗi df['a'][0] = 10."
              ]
            ]
          }
        },
        {
          "id": "ch-4-3",
          "title": "4.3. Áp dụng hàm, Sắp xếp, Xếp hạng & Thống kê mô tả",
          "points": [
            {
              "cram": false,
              "lead": "Áp dụng hàm linh hoạt (apply / map / transform / pipe)",
              "body": "<code>df.apply(func, axis=0|1)</code> trên từng cột/hàng; <code>df.applymap(func)</code> (hoặc <code>.map()</code>) trên từng phần tử; <code>s.map()</code> thay giá trị Series; <code>df.replace()</code>; <code>df.transform()</code> giữ cùng kích thước đầu vào; <code>df.pipe()</code> nối chuỗi nhiều hàm."
            },
            {
              "cram": true,
              "lead": "Sắp xếp & Xếp hạng",
              "body": "<code>sort_index()</code> theo nhãn; <code>sort_values(by=['a','b'], ascending=False, na_position='first')</code> theo giá trị. <code>rank(method='first')</code> xếp hạng theo thứ tự xuất hiện (mặc định <code>method='average'</code> chia trung bình khi đồng hạng)."
            },
            {
              "cram": true,
              "lead": "Thống kê mô tả, Tương quan & Cửa sổ trượt",
              "body": "<code>.sum()</code>, <code>.mean()</code>, <code>.idxmin()</code>, <code>.idxmax()</code> mặc định <strong>bỏ qua <code>NaN</code></strong> (<code>skipna=True</code>). <code>describe()</code> trả phân vị cho số, và <code>count, unique, top, freq</code> cho chuỗi. Tương quan: <code>.corr()</code>, <code>.cov()</code>, <code>.corrwith()</code>. Tần suất: <code>s.value_counts()</code>, <code>pd.crosstab(c1, c2)</code>. Cửa sổ trượt: <code>.rolling(w).mean()</code>, <code>.expanding().sum()</code>, <code>.shift()</code>."
            }
          ]
        }
      ]
    },
    {
      "id": "ch-5",
      "num": 5,
      "title": "Chương 5: Nhập/Xuất dữ liệu & Tiền xử lý (Làm sạch & Biến đổi)",
      "source": "Review KHDL_Python.docx — Chương 5",
      "sections": [
        {
          "id": "ch-5-1",
          "title": "5.1. Đọc và Ghi dữ liệu đa nguồn (I/O)",
          "points": [
            {
              "cram": true,
              "lead": "Tệp văn bản (CSV / TSV / FWF)",
              "body": "<code>read_csv()</code> tách bằng <code>','</code>; <code>read_table()</code> tách bằng tab <code>'\\t'</code>; <code>read_fwf()</code> cột cố định. Tham số: <code>header=None</code>, <code>names=[...]</code>, <code>index_col=...</code>, <code>skiprows</code>, <code>comment='#'</code>, <code>sep='\\\\s+'</code>, <code>thousands=','</code>, <code>parse_dates</code>, <code>encoding='utf-8'</code>. Tệp lớn hơn RAM dùng <code>chunksize=1000</code> (trả <code>TextFileReader</code>) hoặc <code>nrows=10</code>. Xuất: <code>df.to_csv('out.csv', index=False, header=False, na_rep='NULL')</code>."
            },
            {
              "cram": false,
              "lead": "Excel, JSON, HTML/XML, SQL & Nhị phân",
              "body": "<strong>Excel:</strong> <code>pd.ExcelFile().parse('Sheet1')</code> nhanh hơn đọc lặp <code>read_excel()</code>; ghi nhiều sheet dùng <code>pd.ExcelWriter</code>. <strong>JSON:</strong> <code>json.loads()</code> / <code>json.dumps()</code>, <code>pd.read_json()</code>. <strong>Web:</strong> <code>pd.read_html(url)</code> trả list DataFrame từ thẻ <code>&lt;table&gt;</code>; <code>requests</code> (<code>resp.json()</code>, <code>resp.raise_for_status()</code>); <code>BeautifulSoup</code>. <strong>SQL:</strong> <code>SQLAlchemy</code> + <code>read_sql_query/table</code>; <code>sqlite3.connect(':memory:')</code> (nhớ <code>con.commit()</code>, <code>con.close()</code>). <strong>Nhị phân nhanh:</strong> Parquet, Feather, HDF5, Pickle."
            }
          ]
        },
        {
          "id": "ch-5-2",
          "title": "5.2. Xử lý dữ liệu thiếu (Missing Data) & Trùng lặp",
          "points": [
            {
              "cram": true,
              "lead": "Phân loại & Cơ chế thiếu dữ liệu",
              "body": "<code>NaN</code>/<code>None</code> (số/đối tượng), <code>NaT</code> (thời gian). 3 cơ chế: <strong>MCAR</strong> (ngẫu nhiên hoàn toàn), <strong>MAR</strong> (phụ thuộc biến quan sát khác), <strong>MNAR</strong> (thiếu không ngẫu nhiên). Kiểm tra bằng <code>.isna()</code> / <code>.isnull()</code> và <code>df.isna().sum()</code>."
            },
            {
              "cram": true,
              "lead": "3 chiến lược xử lý thiếu",
              "body": "<strong>(1) Loại bỏ:</strong> <code>dropna(axis=0/1, how='any'/'all', subset=[...], thresh=3)</code> khi thiếu ít (&lt;5%) và ngẫu nhiên. <strong>(2) Điền thế:</strong> <code>fillna()</code> bằng <code>mean</code> (nhạy outliers), <code>median</code> (ưu tiên khi lệch/outliers), <code>mode()[0]</code> (phân loại), <code>ffill</code>/<code>bfill</code>, <code>interpolate()</code>. <strong>(3) ML Imputation:</strong> KNN (K láng giềng gần nhất), RandomForestRegressor (số) / RandomForestClassifier (phân loại)."
            },
            {
              "cram": false,
              "lead": "Xử lý trùng lặp",
              "body": "<code>df.duplicated(subset=['col1'], keep='first'/'last'/False)</code> đánh dấu dòng trùng (<code>keep=False</code> đánh dấu <strong>tất cả</strong> dòng thuộc nhóm trùng). Xóa bằng <code>df.drop_duplicates()</code>."
            }
          ]
        },
        {
          "id": "ch-5-3",
          "title": "5.3. Chuẩn hóa thang đo, Xử lý chuỗi & Mã hóa biến phân loại",
          "points": [
            {
              "cram": false,
              "lead": "Xử lý chuỗi (.str) & Regex",
              "body": "Accessor <code>.str</code>: <code>.lower()</code>, <code>.strip()</code>, <code>.replace('old','new', regex=True)</code>, <code>.contains('pat', case=False)</code>, <code>.split(',')</code>, <code>.extract(pat)</code>, <code>.findall()</code>, <code>.len()</code>. Regex: <code>\\d+</code> (chữ số), <code>\\D</code> (không phải số), <code>[A-Za-z]+</code> (chữ cái), <code>.</code> (ký tự bất kỳ), <code>^...$</code> (đầu đến cuối)."
            },
            {
              "cram": true,
              "lead": "Mã hóa biến phân loại (Nominal vs Ordinal)",
              "body": "<strong>Nominal</strong> (không thứ tự: Màu sắc, Thành phố) dùng One-Hot Encoding (<code>pd.get_dummies(..., drop_first=True)</code> tránh đa cộng tuyến; tránh <code>LabelEncoder</code> vì tạo thứ tự giả). <strong>Ordinal</strong> (có thứ tự: S, M, L) dùng Ordinal Encoding giữ đúng thứ tự. Kiểu <code>.astype('category')</code> tiết kiệm RAM &amp; tăng tốc <code>groupby</code>."
            }
          ],
          "table": {
            "columns": [
              "Kỹ thuật Scaling",
              "Công thức / Cơ chế",
              "Đặc điểm & Khi nào sử dụng"
            ],
            "codeCols": [
              1
            ],
            "rows": [
              [
                "Min-Max Normalization (MinMaxScaler)",
                "(X - X_min) / (X_max - X_min)",
                "Đưa dữ liệu về đoạn [0, 1]. Nhược điểm: Rất nhạy cảm với outliers."
              ],
              [
                "Z-score Standardization (StandardScaler)",
                "(X - mean) / std",
                "Đưa về phân phối có Mean = 0, Std = 1. Ít nhạy outliers hơn Min-Max."
              ],
              [
                "Robust Scaling (RobustScaler)",
                "(X - Median) / IQR  (IQR = Q3 - Q1)",
                "Ưu tiên hàng đầu khi dữ liệu có nhiều outliers mà không muốn loại bỏ."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch-6",
      "num": 6,
      "title": "Chương 6: Chỉ số phân cấp, Gộp bảng & Tái cấu trúc dữ liệu",
      "source": "Review KHDL_Python.docx — Chương 6",
      "sections": [
        {
          "id": "ch-6-1",
          "title": "6.1. Chỉ số phân cấp (MultiIndex)",
          "points": [
            {
              "cram": true,
              "lead": "Tạo, Truy xuất & Đảo cấp MultiIndex",
              "body": "Tạo bằng <code>set_index(['col1','col2'], drop=False)</code> hoặc <code>pd.MultiIndex.from_tuples()</code>. Truy xuất cấp ngoài <code>df.loc['VPB']</code>, kết hợp <code>df.loc[('VPB','2025-08-14')]</code>, cấp trong dùng <code>.xs('2025-08-14', level='Ngay')</code> hoặc <code>pd.IndexSlice</code> / <code>slice(None)</code>. Nên <code>.sort_index(level=...)</code> trước khi cắt lát; <code>.swaplevel(0, 1)</code> đảo cấp; <code>.reset_index()</code> đưa về cột."
            }
          ]
        },
        {
          "id": "ch-6-2",
          "title": "6.2. Kết nối (Merge) và Ghép nối (Concat) DataFrame",
          "points": [
            {
              "cram": true,
              "lead": "pd.merge() (SQL JOIN) & Bẫy khóa NaN",
              "body": "Nối qua <code>on</code>, <code>left_on</code>/<code>right_on</code>, <code>left_index=True</code> với <code>how</code>: <code>'inner'</code> (giao), <code>'outer'</code> (hợp), <code>'left'</code>, <code>'right'</code>. Tham số: <code>suffixes=('_x','_y')</code>, <code>indicator=True</code>, <code>validate='one_to_one'</code>. <strong>Bẫy:</strong> Các giá trị <code>NaN</code> ở cột khóa <strong>không bao giờ khớp nhau</strong>. Điền khuyết từ bảng khác dùng <code>df1.combine_first(df2)</code>."
            },
            {
              "cram": false,
              "lead": "pd.concat() ghép theo trục",
              "body": "<code>axis=0</code> nối dọc (xếp chồng hàng); <code>axis=1</code> nối ngang (ghép cột, mặc định <code>join='outer'</code>, đặt <code>join='inner'</code> lấy giao). Dùng <code>ignore_index=True</code> đánh lại chỉ số từ 0, hoặc <code>keys=['HN','SG']</code> tạo MultiIndex phân biệt nguồn."
            }
          ]
        },
        {
          "id": "ch-6-3",
          "title": "6.3. Tái cấu trúc dữ liệu (Reshaping): Wide ↔ Long",
          "points": [
            {
              "cram": true,
              "lead": "Phân biệt pivot() vs pivot_table() khi trùng lặp",
              "body": "<code>df.pivot()</code> sẽ <strong>báo lỗi</strong> nếu tồn tại cặp <code>(index, columns)</code> trùng lặp; bắt buộc chuyển sang <code>df.pivot_table(..., aggfunc='mean')</code> để tổng hợp bằng hàm gộp.",
              "code": "df.melt(id_vars=['id'], var_name='kỳ', value_name='giá_trị')  # Wide → Long\ndf.pivot_table(index='id', columns='kỳ', values='giá_trị', aggfunc='mean')"
            }
          ],
          "table": {
            "columns": [
              "Chiều biến đổi",
              "Phương thức sử dụng",
              "Cơ chế hoạt động & Phân biệt"
            ],
            "codeCols": [
              1
            ],
            "rows": [
              [
                "Wide → Long (Rộng sang dài)",
                "df.melt(id_vars=[...], value_vars=[...], var_name=..., value_name=...)",
                "Giữ cột định danh (id_vars), unpivot các cột còn lại thành 2 cột tên biến & giá trị. Rất tiện cho groupby và Seaborn."
              ],
              [
                "Long → Wide (Dài sang rộng)",
                [
                  "df.pivot(index=..., columns=..., values=...)",
                  "df.pivot_table(..., aggfunc='mean')"
                ],
                "pivot() xoay giá trị duy nhất thành cột mới (lỗi nếu trùng cặp). pivot_table() xử lý trùng lặp bằng aggfunc."
              ],
              [
                "Xoay trên MultiIndex",
                [
                  "df.stack(level=...)",
                  "df.unstack(level=...)"
                ],
                "stack() nén 1 cấp chỉ số cột xuống thành hàng (bảng cao hơn). unstack() xoay 1 cấp hàng lên thành cột (bảng rộng hơn)."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch-7",
      "num": 7,
      "title": "Chương 7: Trực quan hóa dữ liệu với Matplotlib & Seaborn",
      "source": "Review KHDL_Python.docx — Chương 7",
      "sections": [
        {
          "id": "ch-7-1",
          "title": "7.1. Mục đích & Nguyên tắc thiết kế trực quan hóa",
          "points": [
            {
              "cram": false,
              "lead": "2 mục đích chính",
              "body": "<strong>Exploration (Khám phá):</strong> vẽ nhanh, giản lược để tìm xu hướng, mẫu hình, ngoại lệ. <strong>Explanation (Giải thích):</strong> truyền đạt thông điệp rõ ràng, cô đọng cho người xem."
            },
            {
              "cram": true,
              "lead": "Nguyên tắc cốt lõi (Claus O. Wilke)",
              "body": "Ưu tiên nội dung và sự rõ ràng trước hình thức. <strong>Tránh tuyệt đối:</strong> cắt trục tung ≠ 0 trên Bar chart (phóng đại sai lệch), hiệu ứng 3D không cần thiết (méo diện tích/góc), quá nhiều màu, legend rời rạc khi gắn nhãn trực tiếp (<em>annotation</em>) được."
            },
            {
              "cram": true,
              "lead": "Chọn 3 bảng màu (Color Palette)",
              "body": "Phân loại không thứ tự → <strong>Qualitative</strong>; Liên tục → <strong>Sequential</strong> (nhạt đến đậm); Hai cực âm/dương có điểm trung tâm → <strong>Diverging</strong> (xanh – trắng – đỏ). In ấn đen trắng dùng <code>Greys_r</code> hoặc <code>plt.style.use('grayscale')</code>."
            }
          ]
        },
        {
          "id": "ch-7-2",
          "title": "7.2. Hướng dẫn chọn biểu đồ theo mục đích phân tích",
          "points": [
            {
              "cram": true,
              "lead": "Quy tắc chọn nhanh biểu đồ & tránh Pie chart",
              "body": "Hạn chế dùng <em>Pie chart</em> vì mắt người khó so sánh góc/diện tích; ưu tiên Bar/Dot plot hoặc Stacked bar 100%, và dùng <em>Small multiples (facet)</em> để so sánh nhiều nhóm song song."
            }
          ],
          "table": {
            "columns": [
              "Mục đích phân tích",
              "Biểu đồ khuyến nghị",
              "Đặc điểm & Lưu ý sử dụng"
            ],
            "codeCols": [],
            "rows": [
              [
                "So sánh danh mục",
                "Bar chart (cột dọc/ngang), Dot plot (biểu đồ chấm)",
                "Bar chart cho ít danh mục; khi có quá nhiều danh mục, Dot plot gọn và dễ đọc hơn."
              ],
              [
                "Phân bố 1 biến liên tục",
                "Histogram, Density plot (KDE), Boxplot, Violin plot",
                "Histogram phụ thuộc bin width; KDE làm mượt Histogram; Boxplot hiện trung vị, tứ phân vị & outliers; Violin = Boxplot + KDE."
              ],
              [
                "Mối quan hệ 2 biến liên tục",
                "Scatter plot (phân tán), Regplot (kèm hồi quy)",
                "Mã hóa thêm biến thứ 3 bằng màu (hue), kích thước (size) hoặc hình dạng (style)."
              ],
              [
                "Xu hướng theo thời gian",
                "Line chart (biểu đồ đường)",
                "Dùng cho dữ liệu có thứ tự liên tục hoặc chuỗi thời gian."
              ],
              [
                "Thành phần & Ma trận",
                "Stacked bar chart 100%, Heatmap",
                "Hạn chế Pie chart; Heatmap dùng cường độ màu hiển thị ma trận 2D; Small multiples (facet) chia biểu đồ nhỏ song song."
              ]
            ]
          }
        },
        {
          "id": "ch-7-3",
          "title": "7.3. Kỹ thuật vẽ với Matplotlib, Pandas & Seaborn",
          "points": [
            {
              "cram": true,
              "lead": "Cấu trúc Figure / Axes & Lưu ảnh Matplotlib",
              "body": "<code>Figure</code> là khung tổng thể; <code>Axes</code> (Subplot) là từng vùng vẽ. Tạo lưới <code>fig, axes = plt.subplots(2, 3, sharex=True, sharey=True)</code>; căn chỉnh <code>plt.tight_layout()</code> hoặc <code>fig.subplots_adjust(wspace=..., hspace=...)</code>; lưu ảnh <code>fig.savefig('chart.png', dpi=400)</code> (vector PDF/SVG &amp; raster PNG/JPG); Jupyter dùng <code>%matplotlib inline</code>.",
              "code": "fig, axes = plt.subplots(2, 3, sharex=True, sharey=True)\nfig.savefig('chart.png', dpi=400)"
            },
            {
              "cram": false,
              "lead": "Thao tác trên Axes & Pandas Plot",
              "body": "Ưu tiên gọi trên Axes: <code>ax.plot(x, y, color='k', linestyle='--', marker='o', alpha=0.5)</code>, <code>ax.set_title()</code>, <code>ax.set_xlabel()</code>, <code>ax.set_xlim()</code>, <code>ax.legend(loc='best')</code>, <code>ax.annotate()</code>, <code>ax.add_patch()</code>. Pandas: <code>df.plot.bar(stacked=True)</code>, <code>df.plot.barh()</code>, <code>s.value_counts().plot.bar()</code>."
            },
            {
              "cram": true,
              "lead": "Thư viện Seaborn & Thư viện tương tác web",
              "body": "Seaborn cấp cao trên nền Matplotlib: <code>sns.barplot()</code> (tự tính trung bình + thanh khoảng tin cậy 95%), <code>sns.histplot(kde=True)</code>, <code>sns.regplot()</code>, <code>sns.pairplot(diag_kind='kde')</code>, <code>sns.catplot(kind='box'|'violin'|'bar', col=..., row=..., hue=...)</code>. <em>(Lưu ý: biểu đồ tương tác web thuộc về Plotly, Bokeh, Altair).</em>"
            }
          ]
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
  }
};
