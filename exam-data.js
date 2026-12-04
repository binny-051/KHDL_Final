// Auto-generated from FORMAT_DE.md by sync_exam.py
window.EXAM_DATA = {
  "total": 126,
  "groups": [
    {
      "id": 1,
      "title": "Đối tượng trả về (`TextFileReader` / `list[DataFrame]` / `generator` / `DataFrame`)"
    },
    {
      "id": 2,
      "title": "4 cấu trúc dữ liệu Python (`list` / `tuple` / `dict` / `set`)"
    },
    {
      "id": 3,
      "title": "NumPy & cấu trúc cơ bản (`ndarray` / `np.array` / `list` / `tuple`)"
    },
    {
      "id": 4,
      "title": "Kho lưu trữ & mục đích (`Data Warehouse` / `Data Lake` / `Học máy` / `Trực quan hóa`)"
    },
    {
      "id": 5,
      "title": "Phương thức trên Series (`nlargest` / `idxmax` / `sort_values` / `max`)"
    }
  ],
  "keywords": [
    {
      "label": "DataFrame",
      "count": 19
    },
    {
      "label": "NumPy",
      "count": 18
    },
    {
      "label": "Đọc/ghi dữ liệu",
      "count": 15
    },
    {
      "label": "Trực quan hóa",
      "count": 14
    },
    {
      "label": "NaN",
      "count": 9
    },
    {
      "label": "read_csv",
      "count": 9
    },
    {
      "label": "Series",
      "count": 8
    },
    {
      "label": "vòng lặp",
      "count": 8
    },
    {
      "label": "axis",
      "count": 6
    },
    {
      "label": "tuple",
      "count": 5
    },
    {
      "label": "iloc",
      "count": 4
    },
    {
      "label": "JSON",
      "count": 4
    },
    {
      "label": "HTML/XML",
      "count": 3
    },
    {
      "label": "học máy",
      "count": 3
    },
    {
      "label": "list",
      "count": 3
    },
    {
      "label": "làm sạch dữ liệu",
      "count": 3
    },
    {
      "label": "mean",
      "count": 3
    },
    {
      "label": "merge",
      "count": 3
    },
    {
      "label": "One-Hot Encoding",
      "count": 3
    },
    {
      "label": "outliers",
      "count": 3
    },
    {
      "label": "read_html",
      "count": 3
    },
    {
      "label": "Seaborn",
      "count": 3
    },
    {
      "label": "sum",
      "count": 3
    },
    {
      "label": "truy xuất",
      "count": 3
    },
    {
      "label": "tổng quan KHDL",
      "count": 3
    },
    {
      "label": "biến phân loại",
      "count": 2
    },
    {
      "label": "boolean indexing",
      "count": 2
    },
    {
      "label": "bất biến",
      "count": 2
    },
    {
      "label": "chunksize",
      "count": 2
    },
    {
      "label": "data warehouse",
      "count": 2
    },
    {
      "label": "dict",
      "count": 2
    },
    {
      "label": "ExcelWriter",
      "count": 2
    },
    {
      "label": "groupby",
      "count": 2
    },
    {
      "label": "header=None",
      "count": 2
    },
    {
      "label": "idxmax",
      "count": 2
    },
    {
      "label": "index_col",
      "count": 2
    },
    {
      "label": "IQR",
      "count": 2
    },
    {
      "label": "khả biến",
      "count": 2
    },
    {
      "label": "MultiIndex",
      "count": 2
    },
    {
      "label": "Robust Scaling",
      "count": 2
    },
    {
      "label": "shape",
      "count": 2
    },
    {
      "label": "slicing",
      "count": 2
    },
    {
      "label": "sort_values",
      "count": 2
    },
    {
      "label": "toán tử in",
      "count": 2
    },
    {
      "label": "tái cấu trúc",
      "count": 2
    },
    {
      "label": "while",
      "count": 2
    },
    {
      "label": "zeros",
      "count": 2
    }
  ],
  "questions": [
    {
      "num": 1,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "t = ([1, 2], 3)\nt[0][1] = 4\nprint(t)",
      "options": [
        {
          "label": "A",
          "text": "`([1, 4], 3)`"
        },
        {
          "label": "B",
          "text": "`Lỗi TypeError`"
        },
        {
          "label": "C",
          "text": "`([1, 2], 3)`"
        },
        {
          "label": "D",
          "text": "`[1, 4, 3]`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "tuple",
        "list",
        "mutable"
      ]
    },
    {
      "num": 2,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "x = 10\nprint(type(x / 2))",
      "options": [
        {
          "label": "B",
          "text": "`<class 'float'>`"
        },
        {
          "label": "D",
          "text": "`<class 'int'>`"
        },
        {
          "label": "A",
          "text": "`<class 'str'>`"
        },
        {
          "label": "C",
          "text": "`<class 'bool'>`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "chia /",
        "float",
        "type()"
      ]
    },
    {
      "num": 3,
      "stem": "Để đảo ngược thứ tự các phần tử trong một mảng, bạn có thể sử dụng cú pháp slicing nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`arr[::1]`"
        },
        {
          "label": "B",
          "text": "`arr[:::],arr[-1:]`"
        },
        {
          "label": "C",
          "text": "`arr[::-1]`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "slicing",
        "NumPy"
      ]
    },
    {
      "num": 4,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "import numpy as np\narr = np.array([[1, 2], [3, 4]])\nprint(arr.shape)",
      "options": [
        {
          "label": "A",
          "text": "`(4,)`"
        },
        {
          "label": "B",
          "text": "`(2, 2)`"
        },
        {
          "label": "C",
          "text": "`(2,)`"
        },
        {
          "label": "D",
          "text": "`Lỗi`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "shape"
      ]
    },
    {
      "num": 5,
      "stem": "Câu lệnh `data.iloc[[1, 2], [3, 0, 1]]` sẽ chọn ra những gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Báo lỗi"
        },
        {
          "label": "B",
          "text": "Một DataFrame con gồm các hàng ở vị trí 1, 2 và các cột ở vị trí 3, 0, 1"
        },
        {
          "label": "C",
          "text": "Các hàng 1, 2 và các cột 3, 0, 1"
        },
        {
          "label": "D",
          "text": "Hàng 1 và cột 3, hàng 2 và cột 0, v.v."
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "iloc",
        "DataFrame"
      ]
    },
    {
      "num": 6,
      "stem": "Làm thế nào để xếp hạng các giá trị trong mỗi hàng của DataFrame frame một cách độc lập?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`frame.rank(axis='rows')`"
        },
        {
          "label": "B",
          "text": "`frame.rank_rows()`"
        },
        {
          "label": "C",
          "text": "`frame.rank(axis=1)`"
        },
        {
          "label": "D",
          "text": "Không thể xếp hạng theo hàng"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "axis",
        "rank",
        "DataFrame"
      ]
    },
    {
      "num": 7,
      "stem": "Làm thế nào để thực hiện phép trừ một Series series3 cho mỗi cột của DataFrame frame (khớp theo chỉ số hàng)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Không thể thực hiện được"
        },
        {
          "label": "B",
          "text": "`frame.sub(series3, axis=1)`"
        },
        {
          "label": "C",
          "text": "`frame.sub(series3, axis=0)`"
        },
        {
          "label": "D",
          "text": "`frame - series3`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "axis",
        "sub",
        "Series",
        "DataFrame"
      ]
    },
    {
      "num": 8,
      "stem": "Làm thế nào để thay thế giá trị thiếu trong cột dữ liệu phân loại 'Phòng ban' bằng giá trị phổ biến nhất (mode)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df['Phòng ban'].fillna(df['Phòng ban'].mode())`"
        },
        {
          "label": "B",
          "text": "`df['Phòng ban'].fillna(df['Phòng ban'].mean())`"
        },
        {
          "label": "C",
          "text": "`df['Phòng ban'].fillna(df['Phòng ban'].mode()[0])`"
        },
        {
          "label": "D",
          "text": "`df['Phòng ban'].fillna('Unknown')`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NaN",
        "fillna",
        "mode"
      ]
    },
    {
      "num": 9,
      "stem": "Vòng lặp nào có thể dẫn đến vòng lặp vô hạn nếu điều kiện luôn đúng?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Không có loại nào"
        },
        {
          "label": "B",
          "text": "Cả hai loại trên"
        },
        {
          "label": "C",
          "text": "`while loop`"
        },
        {
          "label": "D",
          "text": "`for loop`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "vòng lặp",
        "while"
      ]
    },
    {
      "num": 10,
      "stem": "Phương thức nào được dùng để truy xuất dữ liệu từ một cấp chỉ số không phải là cấp đầu tiên một cách tường minh?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.get(key='2025-08-14', level='Ngay')`"
        },
        {
          "label": "B",
          "text": "`df.select(key='2025-08-14', level='Ngay')`"
        },
        {
          "label": "C",
          "text": "`df.xs(key='2025-08-14', level='Ngay')`"
        },
        {
          "label": "D",
          "text": "`df.loc[level='Ngay', key='2025-08-14']`"
        }
      ],
      "answerIdx": 2,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "MultiIndex",
        "xs"
      ]
    },
    {
      "num": 11,
      "stem": "Tham số nào trong read_csv cho phép chỉ định một cột làm chỉ số (index) của DataFrame",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`row_index='column_name'`"
        },
        {
          "label": "B",
          "text": "`index_col='column_name'`"
        },
        {
          "label": "C",
          "text": "`index=True`"
        },
        {
          "label": "D",
          "text": "`set_index='column_name'`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "read_csv",
        "index_col"
      ]
    },
    {
      "num": 12,
      "stem": "Thư viện nào KHÔNG được liệt kê là thư viện Python để đọc và ghi dữ liệu HTML/XML?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`lxml`"
        },
        {
          "label": "B",
          "text": "`html5lib`"
        },
        {
          "label": "C",
          "text": "`Beautiful Soup`"
        },
        {
          "label": "D",
          "text": "`requests`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "HTML/XML"
      ]
    },
    {
      "num": 13,
      "stem": "Làm thế nào để sắp xếp DataFrame frame theo cột 'a' trước, sau đó theo cột 'b'?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`frame.sort_values(by=\"a\", then_by=\"b\")`"
        },
        {
          "label": "B",
          "text": "`frame.sort_values(by=\"a\").sort_values(by=\"b\")`"
        },
        {
          "label": "C",
          "text": "`frame.sort_values(by=(\"a\", \"b\"))`"
        },
        {
          "label": "D",
          "text": "`frame.sort_values(by=[\"a\", \"b\"])`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "sort_values",
        "DataFrame"
      ]
    },
    {
      "num": 14,
      "stem": "Đâu là cú pháp List Comprehension đúng để tạo danh sách số từ 0 đến 4?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`[i for i in range(5)]`"
        },
        {
          "label": "B",
          "text": "`(i for i in range(5))`"
        },
        {
          "label": "C",
          "text": "`[0 to 4 for i]`"
        },
        {
          "label": "D",
          "text": "`[for i in range(5)]`"
        }
      ],
      "answerIdx": 0,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "List Comprehension",
        "vòng lặp"
      ]
    },
    {
      "num": 15,
      "stem": "Lệnh nào dùng để hoán đổi vị trí của hai cấp chỉ số đầu tiên (level 0 và level 1) trong một DataFrame df?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.transpose_levels(0, 1)`"
        },
        {
          "label": "B",
          "text": "`df.switch_levels(0, 1)`"
        },
        {
          "label": "C",
          "text": "`df.swaplevel(0, 1)`"
        },
        {
          "label": "D",
          "text": "`df.exchange(0, 1)`"
        }
      ],
      "answerIdx": 2,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "MultiIndex",
        "swaplevel"
      ]
    },
    {
      "num": 16,
      "stem": "Để tính tổng của mỗi cột trong một mảng 2 chiều arr, bạn sẽ sử dụng cú pháp nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`arr.sum(axis=1)`"
        },
        {
          "label": "B",
          "text": "`np.sum(arr, axis=1)`"
        },
        {
          "label": "C",
          "text": "`arr.sum()`"
        },
        {
          "label": "D",
          "text": "`arr.sum(axis=0)`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "axis",
        "NumPy",
        "sum"
      ]
    },
    {
      "num": 17,
      "stem": "Thuộc tính shape của một ndarray cho biết điều gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Kích thước của mảng trên mỗi chiều"
        },
        {
          "label": "B",
          "text": "Kiểu dữ liệu của mảng"
        },
        {
          "label": "C",
          "text": "Số chiều của mảng"
        },
        {
          "label": "D",
          "text": "Tổng số phần tử của mảng"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "shape"
      ]
    },
    {
      "num": 18,
      "stem": "Kỹ thuật mã hóa nào phù hợp hơn cho dữ liệu phân loại không có thứ tự (Nominal) như Màu sắc, Thành phố?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Binary Scaling"
        },
        {
          "label": "B",
          "text": "Ordinal Encoding"
        },
        {
          "label": "C",
          "text": "One-Hot Encoding"
        },
        {
          "label": "D",
          "text": "Label Encoding"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "One-Hot Encoding",
        "Nominal"
      ]
    },
    {
      "num": 19,
      "stem": "Để lặp qua các hàng của một DataFrame, phương thức nào được khuyến nghị vì hiệu suất tốt hơn?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`for i in range(len(df))`"
        },
        {
          "label": "B",
          "text": "`df.items()`"
        },
        {
          "label": "C",
          "text": "`df.iterrows()`"
        },
        {
          "label": "D",
          "text": "`df.itertuples()`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "vòng lặp",
        "DataFrame",
        "itertuples"
      ]
    },
    {
      "num": 20,
      "stem": "Khi đọc một tệp CSV không có dòng tiêu đề (header), tham số nào cần được sử dụng trong read_csv để pandas không coi dòng đầu tiên là tên cột?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`columns=None`"
        },
        {
          "label": "B",
          "text": "`header=None`"
        },
        {
          "label": "C",
          "text": "`header=False`"
        },
        {
          "label": "D",
          "text": "`no_header=True`"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "read_csv",
        "header=None"
      ]
    },
    {
      "num": 21,
      "stem": "Hàm nào được sử dụng để tạo một mảng với các giá trị được khởi tạo bằng 0?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`np.empty()`"
        },
        {
          "label": "B",
          "text": "`np.zeros()`"
        },
        {
          "label": "C",
          "text": "`np.arange()`"
        },
        {
          "label": "D",
          "text": "`np.ones()`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "zeros"
      ]
    },
    {
      "num": 22,
      "stem": "Khi merge hai DataFrame và tên cột khóa join khác nhau (ví dụ: 'customer_code' và 'code'), bạn phải sử dụng các tham số nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`left_on='customer_code'` và `right_on='code'`"
        },
        {
          "label": "B",
          "text": "`key1='customer_code'` và `key2='code'`"
        },
        {
          "label": "C",
          "text": "`columns=['customer_code', 'code']`"
        },
        {
          "label": "D",
          "text": "`on='customer_code'` và `on='code'`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "merge",
        "left_on/right_on"
      ]
    },
    {
      "num": 23,
      "stem": "Hàm nào của pandas cho phép đọc dữ liệu dễ dàng từ một kết nối cơ sở dữ liệu SQLAlchemy?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`pd.read_database()`"
        },
        {
          "label": "B",
          "text": "`pd.from_sql()`"
        },
        {
          "label": "C",
          "text": "`pd.query_sql()`"
        },
        {
          "label": "D",
          "text": "`pd.read_sql()`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "read_sql"
      ]
    },
    {
      "num": 24,
      "stem": "Kỹ thuật chuẩn hóa nào sử dụng Median và Interquartile Range (IQR) nên ít bị ảnh hưởng nhất bởi outliers?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Min-Max Scaling"
        },
        {
          "label": "B",
          "text": "Label Encoding"
        },
        {
          "label": "C",
          "text": "Z-score Standardization"
        },
        {
          "label": "D",
          "text": "Robust Scaling"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Robust Scaling",
        "IQR",
        "outliers"
      ]
    },
    {
      "num": 25,
      "stem": "Để thể hiện mối quan hệ tương quan giữa hai biến số liên tục, loại biểu đồ nào là phù hợp nhất?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Biểu đồ phân tán (Scatter plot)"
        },
        {
          "label": "B",
          "text": "Biểu đồ hộp (Boxplot)"
        },
        {
          "label": "C",
          "text": "Biểu đồ tròn (Pie chart)"
        },
        {
          "label": "D",
          "text": "Biểu đồ đường (Line chart)"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Scatter plot"
      ]
    },
    {
      "num": 26,
      "stem": "Các đường màu đen thẳng đứng được vẽ trên đỉnh các thanh của biểu đồ seaborn.barplot theo mặc định biểu thị điều gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khoảng tin cậy 95% của giá trị trung bình"
        },
        {
          "label": "B",
          "text": "Trung vị (median)"
        },
        {
          "label": "C",
          "text": "Miền giá trị (min - max)"
        },
        {
          "label": "D",
          "text": "Độ lệch chuẩn (standard deviation)"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Seaborn",
        "barplot"
      ]
    },
    {
      "num": 27,
      "stem": "Khi cắt (slicing) một Series bằng nhãn (ví dụ obj['b':'d']), chỉ số cuối có được bao gồm không?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Chỉ khi chỉ số là số"
        },
        {
          "label": "B",
          "text": "Tùy thuộc vào phiên bản pandas"
        },
        {
          "label": "C",
          "text": "Có"
        },
        {
          "label": "D",
          "text": "Không"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "slicing",
        "Series"
      ]
    },
    {
      "num": 28,
      "stem": "Để đọc một tệp lớn theo từng phần (chunk) nhằm tránh tràn bộ nhớ RAM, tham số nào của read_csv sẽ được sử dụng?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`chunksize=1000`"
        },
        {
          "label": "B",
          "text": "`nrows=1000`"
        },
        {
          "label": "C",
          "text": "`iterator=True`"
        },
        {
          "label": "D",
          "text": "`read_by=1000`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "read_csv",
        "chunksize"
      ]
    },
    {
      "num": 29,
      "stem": "Định dạng nào phù hợp với dữ liệu bán cấu trúc?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "CSV"
        },
        {
          "label": "B",
          "text": "Excel"
        },
        {
          "label": "C",
          "text": "PDF"
        },
        {
          "label": "D",
          "text": "JSON"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "JSON"
      ]
    },
    {
      "num": 30,
      "stem": "Để lặp qua cả chỉ số và giá trị của một danh sách, bạn sử dụng hàm nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`range()`"
        },
        {
          "label": "B",
          "text": "`enumerate()`"
        },
        {
          "label": "C",
          "text": "`items()`"
        },
        {
          "label": "D",
          "text": "`zip()`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "vòng lặp",
        "enumerate"
      ]
    },
    {
      "num": 31,
      "stem": "Lệnh `df.duplicated(keep=False)` sẽ trả về True cho những hàng nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Chỉ lần xuất hiện đầu tiên của các hàng trùng lặp"
        },
        {
          "label": "B",
          "text": "Chỉ các hàng trùng lặp (không bao gồm lần xuất hiện đầu tiên)"
        },
        {
          "label": "C",
          "text": "Không hàng nào cả"
        },
        {
          "label": "D",
          "text": "Tất cả các hàng tham gia vào một nhóm trùng lặp (bao gồm cả lần đầu và các lần sau)"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "duplicated",
        "keep=False"
      ]
    },
    {
      "num": 32,
      "stem": "Để tính tổng các phần tử của mảng NumPy, bỏ qua các giá trị `NaN`, bạn sử dụng hàm nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`np.nanmean()`"
        },
        {
          "label": "B",
          "text": "`np.sum()`"
        },
        {
          "label": "C",
          "text": "`np.nansum()`"
        },
        {
          "label": "D",
          "text": "`np.nancumsum()`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "NaN",
        "nansum"
      ]
    },
    {
      "num": 33,
      "stem": "Lệnh nào sau đây sẽ gây ra cảnh báo `SettingWithCopyWarning` trên `df = pd.DataFrame({'a':[1,2], 'b':[3,4]})`?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.loc[0, 'a'] = 10`"
        },
        {
          "label": "B",
          "text": "`df.iloc[0, 0] = 10`"
        },
        {
          "label": "C",
          "text": "`df['a'][0] = 10`"
        },
        {
          "label": "D",
          "text": "Không lệnh nào"
        }
      ],
      "answerIdx": 2,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "SettingWithCopyWarning",
        "iloc",
        "DataFrame"
      ]
    },
    {
      "num": 34,
      "stem": "Tham số `drop_first=True` trong `pd.get_dummies()` hoặc `OneHotEncoder` dùng để làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Loại bỏ cột đầu tiên được tạo ra cho mỗi biến phân loại gốc để tránh đa cộng tuyến (multicollinearity)."
        },
        {
          "label": "B",
          "text": "Loại bỏ cột đầu tiên trong DataFrame gốc."
        },
        {
          "label": "C",
          "text": "Bỏ qua biến phân loại đầu tiên."
        },
        {
          "label": "D",
          "text": "Chỉ giữ lại cột đầu tiên."
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "One-Hot Encoding",
        "drop_first"
      ]
    },
    {
      "num": 35,
      "stem": "Hàm nào của seaborn được dùng để tạo một ma trận các biểu đồ phân tán (scatterplot matrix) giữa các cặp biến số trong một DataFrame?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`sns.scatterplot_matrix()`"
        },
        {
          "label": "B",
          "text": "`sns.pairgrid()`"
        },
        {
          "label": "C",
          "text": "`sns.pairplot()`"
        },
        {
          "label": "D",
          "text": "`sns.matrixplot()`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Seaborn",
        "pairplot"
      ]
    },
    {
      "num": 36,
      "stem": "Để tạo một mảng 10 phần tử được phân phối đều trên khoảng từ 0 đến 1 (bao gồm cả hai đầu mút), bạn sẽ sử dụng hàm nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`np.linspace(0, 1, 10)`"
        },
        {
          "label": "B",
          "text": "`np.full(10, 0.1)`"
        },
        {
          "label": "C",
          "text": "`np.random.rand(10)`"
        },
        {
          "label": "D",
          "text": "`np.arange(0, 1, 10)`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "linspace"
      ]
    },
    {
      "num": 37,
      "stem": "Mệnh đề `else` của một vòng lặp (`for` hoặc `while`) được thực thi khi nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Luôn luôn được thực thi ngay sau khi vòng lặp kết thúc."
        },
        {
          "label": "B",
          "text": "Chỉ được thực thi nếu vòng lặp bị ngắt giữa chừng bởi câu lệnh `break`."
        },
        {
          "label": "C",
          "text": "Khi vòng lặp kết thúc một cách bình thường (không bị ngắt bởi câu lệnh `break`)."
        },
        {
          "label": "D",
          "text": "Chỉ được thực thi nếu điều kiện ban đầu của vòng lặp là `False`."
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "vòng lặp",
        "else",
        "break"
      ]
    },
    {
      "num": 38,
      "stem": "Kỹ thuật Robust Scaling sử dụng các đại lượng thống kê nào để chuẩn hóa dữ liệu?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Mode và Range"
        },
        {
          "label": "B",
          "text": "Median và Interquartile Range (IQR)"
        },
        {
          "label": "C",
          "text": "Min và Max"
        },
        {
          "label": "D",
          "text": "Mean và Standard Deviation"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Robust Scaling",
        "IQR"
      ]
    },
    {
      "num": 39,
      "stem": "Hàm nào dùng để đọc dữ liệu ở định dạng cột có độ rộng cố định (không có dấu phân tách)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`read_text`"
        },
        {
          "label": "B",
          "text": "`read_fixed`"
        },
        {
          "label": "C",
          "text": "`read_fwf`"
        },
        {
          "label": "D",
          "text": "`read_csv`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "read_fwf"
      ]
    },
    {
      "num": 40,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "import numpy as np\narr1 = np.array([[1, 2], [3, 4]])\narr2 = np.array([[5, 6], [7, 8]])\nprint(np.dot(arr1, arr2))",
      "options": [
        {
          "label": "A",
          "text": "`Lỗi`"
        },
        {
          "label": "B",
          "text": "`[[19 22 43 50]]`"
        },
        {
          "label": "C",
          "text": "`[[ 5 12] [21 32]]`"
        },
        {
          "label": "D",
          "text": "`[[19 22] [43 50]]`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "dot"
      ]
    },
    {
      "num": 41,
      "stem": "Để tính giá trị trung bình (mean) của mỗi hàng trong một mảng 2 chiều `arr`, bạn sẽ sử dụng cú pháp nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`arr.mean(axis=1)`"
        },
        {
          "label": "B",
          "text": "`np.mean(arr)`"
        },
        {
          "label": "C",
          "text": "`arr.mean(axis=0)`"
        },
        {
          "label": "D",
          "text": "`arr.mean()`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "axis",
        "NumPy",
        "mean"
      ]
    },
    {
      "num": 42,
      "stem": "Khi nào nên sử dụng giá trị trung vị (median) thay vì giá trị trung bình (mean) để thay thế dữ liệu số bị thiếu?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khi dữ liệu có nhiều giá trị ngoại lai (outliers)."
        },
        {
          "label": "B",
          "text": "Khi dữ liệu là phân loại."
        },
        {
          "label": "C",
          "text": "Khi dữ liệu có phân phối chuẩn."
        },
        {
          "label": "D",
          "text": "Khi muốn giữ nguyên tổng của cột."
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NaN",
        "median",
        "outliers"
      ]
    },
    {
      "num": 43,
      "stem": "Sự khác biệt giữa `obj2['a']` và `obj2[['a']]` khi `obj2` là một Series có chỉ số `'a'` là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`['a']` trả về Series, `[['a']]` báo lỗi"
        },
        {
          "label": "B",
          "text": "`['a']` trả về giá trị vô hướng, `[['a']]` trả về một Series"
        },
        {
          "label": "C",
          "text": "Không có sự khác biệt"
        },
        {
          "label": "D",
          "text": "`['a']` báo lỗi, `[['a']]` trả về Series"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "Series",
        "truy xuất"
      ]
    },
    {
      "num": 44,
      "stem": "Violin plot là sự kết hợp của hai loại biểu đồ nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Bar chart và Line chart"
        },
        {
          "label": "B",
          "text": "Boxplot và Density plot"
        },
        {
          "label": "C",
          "text": "Histogram và Scatter plot"
        },
        {
          "label": "D",
          "text": "Pie chart và Bar chart"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Violin plot"
      ]
    },
    {
      "num": 45,
      "stem": "Khi `read_csv` được gọi với tham số `chunksize=1000`, nó trả về đối tượng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Một đối tượng TextFileReader"
        },
        {
          "label": "B",
          "text": "Một danh sách các DataFrame"
        },
        {
          "label": "C",
          "text": "Một generator"
        },
        {
          "label": "D",
          "text": "Một DataFrame"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": 1,
      "keywords": [
        "read_csv",
        "chunksize",
        "TextFileReader"
      ]
    },
    {
      "num": 46,
      "stem": "Khi gọi hàm `pd.read_html()` để đọc các bảng từ một trang HTML, nó trả về đối tượng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Một đối tượng TextFileReader"
        },
        {
          "label": "B",
          "text": "Một danh sách các DataFrame"
        },
        {
          "label": "C",
          "text": "Một generator"
        },
        {
          "label": "D",
          "text": "Một DataFrame"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": 1,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "HTML/XML",
        "read_html",
        "DataFrame"
      ]
    },
    {
      "num": 47,
      "stem": "Biểu thức `(i for i in range(5))` (hoặc hàm có từ khóa `yield`) trong Python trả về đối tượng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Một đối tượng TextFileReader"
        },
        {
          "label": "B",
          "text": "Một danh sách các DataFrame"
        },
        {
          "label": "C",
          "text": "Một generator"
        },
        {
          "label": "D",
          "text": "Một DataFrame"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": 1,
      "keywords": [
        "generator",
        "vòng lặp"
      ]
    },
    {
      "num": 48,
      "stem": "Khi `read_csv` được gọi với tham số `nrows=1000` (không dùng `chunksize`), nó trả về đối tượng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Một đối tượng TextFileReader"
        },
        {
          "label": "B",
          "text": "Một danh sách các DataFrame"
        },
        {
          "label": "C",
          "text": "Một generator"
        },
        {
          "label": "D",
          "text": "Một DataFrame"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": 1,
      "keywords": [
        "read_csv",
        "nrows",
        "DataFrame"
      ]
    },
    {
      "num": 49,
      "stem": "Cấu trúc dữ liệu nào lưu trữ các phần tử theo thứ tự nhưng không thể thay đổi sau khi được tạo ra?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`list`"
        },
        {
          "label": "B",
          "text": "`tuple`"
        },
        {
          "label": "C",
          "text": "`dict`"
        },
        {
          "label": "D",
          "text": "`set`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": 2,
      "keywords": [
        "tuple",
        "bất biến"
      ]
    },
    {
      "num": 50,
      "stem": "Cấu trúc dữ liệu nào lưu trữ các phần tử theo thứ tự và có thể thay đổi (thêm, sửa, xóa) sau khi được tạo ra?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`list`"
        },
        {
          "label": "B",
          "text": "`tuple`"
        },
        {
          "label": "C",
          "text": "`dict`"
        },
        {
          "label": "D",
          "text": "`set`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": 2,
      "keywords": [
        "list",
        "khả biến"
      ]
    },
    {
      "num": 51,
      "stem": "Cấu trúc dữ liệu nào lưu trữ các phần tử dưới dạng cặp khóa - giá trị (`key: value`) với các khóa là duy nhất?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`list`"
        },
        {
          "label": "B",
          "text": "`tuple`"
        },
        {
          "label": "C",
          "text": "`dict`"
        },
        {
          "label": "D",
          "text": "`set`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": 2,
      "keywords": [
        "dict",
        "key-value"
      ]
    },
    {
      "num": 52,
      "stem": "Cấu trúc dữ liệu nào lưu trữ các phần tử không trùng lặp, không theo chỉ số vị trí và hỗ trợ các phép toán tập hợp (hợp, giao, hiệu)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`list`"
        },
        {
          "label": "B",
          "text": "`tuple`"
        },
        {
          "label": "C",
          "text": "`dict`"
        },
        {
          "label": "D",
          "text": "`set`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": 2,
      "keywords": [
        "set",
        "không trùng lặp"
      ]
    },
    {
      "num": 53,
      "stem": "Một lỗi phổ biến và gây hiểu lầm nghiêm trọng khi sử dụng biểu đồ cột là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Bắt đầu trục tung (trục y) từ một giá trị khác 0."
        },
        {
          "label": "B",
          "text": "Sử dụng quá nhiều màu sắc."
        },
        {
          "label": "C",
          "text": "Không đặt tên cho các cột."
        },
        {
          "label": "D",
          "text": "Sử dụng biểu đồ cột ngang thay vì cột dọc."
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "biểu đồ cột"
      ]
    },
    {
      "num": 54,
      "stem": "Sự khác biệt chính giữa `pivot()` và `pivot_table()` trong pandas là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Không có sự khác biệt."
        },
        {
          "label": "B",
          "text": "`pivot_table()` có thể xử lý các giá trị trùng lặp cho cùng một cặp index/column bằng cách tổng hợp chúng, còn `pivot()` sẽ gây ra lỗi."
        },
        {
          "label": "C",
          "text": "`pivot()` nhanh hơn `pivot_table()`."
        },
        {
          "label": "D",
          "text": "`pivot()` có thể xử lý các giá trị trùng lặp cho cùng một cặp index/column bằng cách tổng hợp chúng, còn `pivot_table()` thì không."
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "pivot",
        "pivot_table"
      ]
    },
    {
      "num": 55,
      "stem": "Kiểu thiếu dữ liệu nào xảy ra khi xác suất thiếu của một biến phụ thuộc vào các biến quan sát được khác trong tập dữ liệu?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "MCAR (Missing Completely At Random)"
        },
        {
          "label": "B",
          "text": "MAAR (Missing Always At Random)"
        },
        {
          "label": "C",
          "text": "MNAR (Missing Not At Random)"
        },
        {
          "label": "D",
          "text": "MAR (Missing At Random)"
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "NaN",
        "MAR"
      ]
    },
    {
      "num": 56,
      "stem": "Hàm `stack()` trong pandas làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Thêm một cấp mới vào chỉ số phân cấp."
        },
        {
          "label": "B",
          "text": "Xoay một cấp của chỉ số cột thành chỉ số hàng."
        },
        {
          "label": "C",
          "text": "Tính tổng các giá trị trong một cột."
        },
        {
          "label": "D",
          "text": "Xoay một cấp của chỉ số hàng thành chỉ số cột."
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "stack",
        "tái cấu trúc"
      ]
    },
    {
      "num": 57,
      "stem": "Biểu đồ nào tóm tắt dữ liệu bằng các giá trị median, quartiles và phát hiện các điểm ngoại lai (outliers)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Histogram"
        },
        {
          "label": "B",
          "text": "Scatter plot"
        },
        {
          "label": "C",
          "text": "Density plot"
        },
        {
          "label": "D",
          "text": "Boxplot"
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Boxplot",
        "outliers"
      ]
    },
    {
      "num": 58,
      "stem": "Đối tượng mảng đa chiều chính của NumPy là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`array`"
        },
        {
          "label": "B",
          "text": "`list`"
        },
        {
          "label": "C",
          "text": "`tuple`"
        },
        {
          "label": "D",
          "text": "`ndarray`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": 3,
      "keywords": [
        "NumPy",
        "ndarray"
      ]
    },
    {
      "num": 59,
      "stem": "Hàm nào trong thư viện NumPy được dùng phổ biến nhất để tạo một mảng `ndarray` từ một `list` hoặc `tuple` có sẵn?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`array` (`np.array()`)"
        },
        {
          "label": "B",
          "text": "`list`"
        },
        {
          "label": "C",
          "text": "`tuple`"
        },
        {
          "label": "D",
          "text": "`ndarray`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": 3,
      "keywords": [
        "NumPy",
        "array"
      ]
    },
    {
      "num": 60,
      "stem": "Cấu trúc dữ liệu tích hợp sẵn nào trong Python lưu trữ các phần tử có thứ tự, cho phép trùng lặp và có thể thay đổi (mutable)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`array`"
        },
        {
          "label": "B",
          "text": "`list`"
        },
        {
          "label": "C",
          "text": "`tuple`"
        },
        {
          "label": "D",
          "text": "`ndarray`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": 3,
      "keywords": [
        "list",
        "khả biến"
      ]
    },
    {
      "num": 61,
      "stem": "Cấu trúc dữ liệu tích hợp sẵn nào trong Python lưu trữ các phần tử có thứ tự, cho phép trùng lặp nhưng không thể thay đổi (immutable) sau khi tạo?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`array`"
        },
        {
          "label": "B",
          "text": "`list`"
        },
        {
          "label": "C",
          "text": "`tuple`"
        },
        {
          "label": "D",
          "text": "`ndarray`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": 3,
      "keywords": [
        "tuple",
        "bất biến"
      ]
    },
    {
      "num": 62,
      "stem": "Để thực hiện phép cộng hai DataFrame `df1` và `df2` và điền giá trị `0` cho các phần tử bị thiếu, ta sử dụng phương thức nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df1.add(df2, fillna=0)`"
        },
        {
          "label": "B",
          "text": "`df1 + df2.fillna(0)`"
        },
        {
          "label": "C",
          "text": "`df1.fillna(0) + df2.fillna(0)`"
        },
        {
          "label": "D",
          "text": "`df1.add(df2, fill_value=0)`"
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "DataFrame",
        "NaN",
        "fill_value"
      ]
    },
    {
      "num": 63,
      "stem": "Khi muốn ghi nhiều DataFrame vào các sheet khác nhau trong cùng một tệp Excel, đối tượng nào nên được sử dụng?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`pd.ExcelBook`"
        },
        {
          "label": "B",
          "text": "`pd.ExcelWriter`"
        },
        {
          "label": "C",
          "text": "Không thể làm được"
        },
        {
          "label": "D",
          "text": "`pd.MultiExcelFile`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "ExcelWriter"
      ]
    },
    {
      "num": 64,
      "stem": "Kho dữ liệu (data warehouse) có mục đích gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Hỗ trợ truy vấn và phân tích hiệu suất cao"
        },
        {
          "label": "B",
          "text": "Xây dựng mô hình học máy"
        },
        {
          "label": "C",
          "text": "Lưu trữ dữ liệu thô chưa qua xử lý"
        },
        {
          "label": "D",
          "text": "Trực quan hóa dữ liệu"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": 4,
      "keywords": [
        "data warehouse",
        "tổng quan KHDL"
      ]
    },
    {
      "num": 65,
      "stem": "Hệ thống nào chuyên dùng để lưu trữ dữ liệu thô chưa qua xử lý (raw data) ở mọi định dạng (có cấu trúc, bán cấu trúc, phi cấu trúc)?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Kho dữ liệu (Data Warehouse)"
        },
        {
          "label": "B",
          "text": "Xây dựng mô hình học máy"
        },
        {
          "label": "C",
          "text": "Hồ dữ liệu (Data Lake)"
        },
        {
          "label": "D",
          "text": "Trực quan hóa dữ liệu"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": 4,
      "keywords": [
        "data warehouse",
        "Data Lake"
      ]
    },
    {
      "num": 66,
      "stem": "Quá trình huấn luyện thuật toán từ dữ liệu lịch sử để dự đoán hoặc phân loại dữ liệu mới thuộc về mục đích nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Kho dữ liệu (Data Warehouse)"
        },
        {
          "label": "B",
          "text": "Xây dựng mô hình học máy"
        },
        {
          "label": "C",
          "text": "Lưu trữ dữ liệu thô chưa qua xử lý"
        },
        {
          "label": "D",
          "text": "Trực quan hóa dữ liệu"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": 4,
      "keywords": [
        "học máy",
        "tổng quan KHDL"
      ]
    },
    {
      "num": 67,
      "stem": "Quá trình chuyển đổi dữ liệu thành biểu đồ, đồ thị để dễ dàng nhận diện xu hướng và truyền đạt thông tin thuộc về bước nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Kho dữ liệu (Data Warehouse)"
        },
        {
          "label": "B",
          "text": "Xây dựng mô hình học máy"
        },
        {
          "label": "C",
          "text": "Lưu trữ dữ liệu thô chưa qua xử lý"
        },
        {
          "label": "D",
          "text": "Trực quan hóa dữ liệu"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": 4,
      "keywords": [
        "Trực quan hóa",
        "tổng quan KHDL"
      ]
    },
    {
      "num": 68,
      "stem": "Phương thức `nlargest()` trên một Series làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Trả về chỉ số của n giá trị lớn nhất"
        },
        {
          "label": "B",
          "text": "Sắp xếp Series"
        },
        {
          "label": "C",
          "text": "Trả về n giá trị lớn nhất"
        },
        {
          "label": "D",
          "text": "Trả về giá trị lớn nhất"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": 5,
      "keywords": [
        "Series",
        "nlargest"
      ]
    },
    {
      "num": 69,
      "stem": "Phương thức `idxmax()` trên một Series làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Trả về chỉ số của giá trị lớn nhất"
        },
        {
          "label": "B",
          "text": "Sắp xếp Series"
        },
        {
          "label": "C",
          "text": "Trả về n giá trị lớn nhất"
        },
        {
          "label": "D",
          "text": "Trả về giá trị lớn nhất"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": 5,
      "keywords": [
        "Series",
        "idxmax"
      ]
    },
    {
      "num": 70,
      "stem": "Phương thức `sort_values()` trên một Series làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Trả về chỉ số của n giá trị lớn nhất"
        },
        {
          "label": "B",
          "text": "Sắp xếp Series"
        },
        {
          "label": "C",
          "text": "Trả về n giá trị lớn nhất"
        },
        {
          "label": "D",
          "text": "Trả về giá trị lớn nhất"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": 5,
      "keywords": [
        "Series",
        "sort_values"
      ]
    },
    {
      "num": 71,
      "stem": "Phương thức `max()` trên một Series làm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Trả về chỉ số của n giá trị lớn nhất"
        },
        {
          "label": "B",
          "text": "Sắp xếp Series"
        },
        {
          "label": "C",
          "text": "Trả về n giá trị lớn nhất"
        },
        {
          "label": "D",
          "text": "Trả về giá trị lớn nhất"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": 5,
      "keywords": [
        "Series",
        "max"
      ]
    },
    {
      "num": 72,
      "stem": "Mục đích của hàm `sns.regplot()` là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Vẽ một biểu đồ hộp với các điểm dữ liệu."
        },
        {
          "label": "B",
          "text": "Tạo ra một lưới các biểu đồ phân tán."
        },
        {
          "label": "C",
          "text": "Vẽ một biểu đồ phân tán và khớp thêm một đường hồi quy tuyến tính."
        },
        {
          "label": "D",
          "text": "Chỉ vẽ một đường hồi quy."
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Seaborn",
        "regplot"
      ]
    },
    {
      "num": 73,
      "stem": "Tham số `how='all'` trong `df.dropna(how='all')` có tác dụng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Loại bỏ tất cả các hàng/cột."
        },
        {
          "label": "B",
          "text": "Loại bỏ hàng/cột nếu có ít nhất một giá trị thiếu."
        },
        {
          "label": "C",
          "text": "Không loại bỏ gì cả."
        },
        {
          "label": "D",
          "text": "Loại bỏ hàng/cột chỉ khi tất cả các giá trị trong hàng/cột đó đều thiếu."
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NaN",
        "dropna"
      ]
    },
    {
      "num": 74,
      "stem": "Hàm nào được dùng để tạo một mảng với các giá trị từ một mảng khác, nhưng chỉ với các giá trị không trùng lặp?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`np.unique()`"
        },
        {
          "label": "B",
          "text": "`np.filter()`"
        },
        {
          "label": "C",
          "text": "`np.uniques()`"
        },
        {
          "label": "D",
          "text": "`np.distinct()`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "unique"
      ]
    },
    {
      "num": 75,
      "stem": "Dữ liệu phân loại Ordinal là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Dữ liệu không có thứ tự nội tại."
        },
        {
          "label": "B",
          "text": "Dữ liệu văn bản tự do."
        },
        {
          "label": "C",
          "text": "Dữ liệu chỉ có giá trị số nguyên."
        },
        {
          "label": "D",
          "text": "Dữ liệu có một thứ tự hoặc xếp hạng có ý nghĩa giữa các giá trị (ví dụ: S, M, L)."
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Ordinal",
        "biến phân loại"
      ]
    },
    {
      "num": 76,
      "stem": "Hàm nào được dùng để thêm văn bản và mũi tên chú thích vào một điểm cụ thể trên biểu đồ trong Matplotlib?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`ax.annotate()`"
        },
        {
          "label": "B",
          "text": "`ax.arrow()`"
        },
        {
          "label": "C",
          "text": "`ax.add_text()`"
        },
        {
          "label": "D",
          "text": "`ax.comment()`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Matplotlib",
        "annotate"
      ]
    },
    {
      "num": 77,
      "stem": "Tham số `keep_default_na=False` trong `read_csv` có tác dụng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Giữ lại tất cả các giá trị NA mặc định"
        },
        {
          "label": "B",
          "text": "Không coi các giá trị NA mặc định (như 'NA', 'NaN') là giá trị bị thiếu"
        },
        {
          "label": "C",
          "text": "Chỉ giữ lại giá trị 'NA'"
        },
        {
          "label": "D",
          "text": "Luôn luôn giữ lại giá trị rỗng"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "read_csv",
        "NaN",
        "keep_default_na"
      ]
    },
    {
      "num": 78,
      "stem": "Hàm nào được sử dụng để tìm chỉ số của các phần tử thỏa mãn một điều kiện trong NumPy?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`np.where()`"
        },
        {
          "label": "B",
          "text": "`np.search()`"
        },
        {
          "label": "C",
          "text": "`np.select()`"
        },
        {
          "label": "D",
          "text": "`np.find()`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "where"
      ]
    },
    {
      "num": 79,
      "stem": "Nếu bạn muốn giữ lại tất cả các hàng từ DataFrame bên trái và chỉ các hàng khớp từ DataFrame bên phải khi `merge`, bạn nên sử dụng `how` bằng gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`how='outer'`"
        },
        {
          "label": "B",
          "text": "`how='inner'`"
        },
        {
          "label": "C",
          "text": "`how='left'`"
        },
        {
          "label": "D",
          "text": "`how='right'`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "merge",
        "DataFrame",
        "how='left'"
      ]
    },
    {
      "num": 80,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "import numpy as np\narr = np.zeros((3, 4, 5))\nprint(arr.ndim)",
      "options": [
        {
          "label": "A",
          "text": "`5`"
        },
        {
          "label": "B",
          "text": "`3`"
        },
        {
          "label": "C",
          "text": "`2`"
        },
        {
          "label": "D",
          "text": "`4`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "ndim",
        "zeros"
      ]
    },
    {
      "num": 81,
      "stem": "Kỹ thuật Standardization (ví dụ: Z-score) thường đưa dữ liệu về phân phối có đặc điểm gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Median=0, IQR=1"
        },
        {
          "label": "B",
          "text": "Khoảng [0, 1]"
        },
        {
          "label": "C",
          "text": "Mean=0, Std=1"
        },
        {
          "label": "D",
          "text": "Khoảng [-1, 1]"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "Standardization",
        "Z-score",
        "chuẩn hóa"
      ]
    },
    {
      "num": 82,
      "stem": "Phương thức nào trả về chỉ số của giá trị lớn nhất trong mỗi cột/hàng của DataFrame?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`idxmax()`"
        },
        {
          "label": "B",
          "text": "`index_of_max()`"
        },
        {
          "label": "C",
          "text": "`argmax()`"
        },
        {
          "label": "D",
          "text": "`max_index()`"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "DataFrame",
        "idxmax"
      ]
    },
    {
      "num": 83,
      "stem": "Hãy cho biết kết quả của đoạn code sau:",
      "code": "import numpy as np\narr1 = np.array([1, 2, 3])\narr2 = np.array([10, 20, 30])\nprint(arr1 * arr2)",
      "options": [
        {
          "label": "A",
          "text": "`[10, 40, 90]`"
        },
        {
          "label": "B",
          "text": "`[11, 22, 33]`"
        },
        {
          "label": "C",
          "text": "`[30, 60, 90]`"
        },
        {
          "label": "D",
          "text": "`[10, 20, 30]`"
        }
      ],
      "answerIdx": 0,
      "memo": true,
      "hot": false,
      "group": null,
      "keywords": [
        "NumPy",
        "nhân phần tử"
      ]
    },
    {
      "num": 84,
      "stem": "Khi nào không nên sử dụng ký hiệu thuộc tính (ví dụ: frame.year) để truy cập cột?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khi tên cột là số"
        },
        {
          "label": "B",
          "text": "Tất cả các đáp án trên"
        },
        {
          "label": "C",
          "text": "Khi tên cột chứa dấu cách (ví dụ: \"stock price\")"
        },
        {
          "label": "D",
          "text": "Khi tên cột trùng với một phương thức của DataFrame (ví dụ: count)"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": false,
      "group": null,
      "keywords": [
        "DataFrame",
        "truy xuất"
      ]
    },
    {
      "num": 85,
      "stem": "Quá trình làm sạch dữ liệu thường bắt đầu bằng bước nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Loại bỏ toàn bộ dữ liệu bất thường (outlier)."
        },
        {
          "label": "B",
          "text": "Xây mô hình học máy và huấn luyện."
        },
        {
          "label": "C",
          "text": "Khám phá và hiểu dữ liệu."
        },
        {
          "label": "D",
          "text": "Mã hóa biến phân loại và biến số."
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "làm sạch dữ liệu",
        "khám phá dữ liệu"
      ]
    },
    {
      "num": 86,
      "stem": "Trong Python, kết quả của lệnh sau đây là gì? `print(2 in (1, 2, 3))`",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Tuple không hỗ trợ toán tử in"
        },
        {
          "label": "B",
          "text": "Lỗi"
        },
        {
          "label": "C",
          "text": "True"
        },
        {
          "label": "D",
          "text": "False"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "tuple",
        "toán tử in"
      ]
    },
    {
      "num": 87,
      "stem": "Kết quả của đoạn mã sau là gì?",
      "code": "x = 0\nwhile x < 3:\n    print(x, end =' ')\n    x += 1",
      "options": [
        {
          "label": "A",
          "text": "1 2 3"
        },
        {
          "label": "B",
          "text": "Lỗi vòng lặp vô hạn"
        },
        {
          "label": "C",
          "text": "0 1 2"
        },
        {
          "label": "D",
          "text": "0 1 2 3"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "vòng lặp",
        "while"
      ]
    },
    {
      "num": 88,
      "stem": "Hàm nào trong thư viện Pandas được dùng để ghi DataFrame df ra file CSV?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.export_csv()`"
        },
        {
          "label": "B",
          "text": "`df.save_csv()`"
        },
        {
          "label": "C",
          "text": "`df.to_csv()`"
        },
        {
          "label": "D",
          "text": "`df.write_csv()`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "DataFrame",
        "to_csv"
      ]
    },
    {
      "num": 89,
      "stem": "Để thêm cột category với giá trị từ một list cats có cùng độ dài với DataFrame df, ta dùng:",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.append(cats, axis=1)`"
        },
        {
          "label": "B",
          "text": "`df.extend('category', cats)`"
        },
        {
          "label": "C",
          "text": "`df.add_column('category', cats)`"
        },
        {
          "label": "D",
          "text": "`df['category'] = cats`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "DataFrame",
        "thêm cột"
      ]
    },
    {
      "num": 90,
      "stem": "Một công ty muốn dùng màu sắc để làm nổi bật các khung giờ cao điểm nhất trong tuần nhằm sắp xếp nhân sự lý. Loại biểu đồ nào hiệu quả nhất để hiển thị mô hình này?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Heatmap"
        },
        {
          "label": "B",
          "text": "Bar chart"
        },
        {
          "label": "C",
          "text": "Pie chart"
        },
        {
          "label": "D",
          "text": "Scatter Plot"
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Heatmap"
      ]
    },
    {
      "num": 91,
      "stem": "Khi trực quan hóa dữ liệu, trục y trong density plot biểu diễn đại lượng nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Giá trị trung bình cộng"
        },
        {
          "label": "B",
          "text": "Số lượng quan sát trong mỗi khoảng"
        },
        {
          "label": "C",
          "text": "Mật độ xác suất ước lượng của dữ liệu"
        },
        {
          "label": "D",
          "text": "Tần suất xuất hiện tuyệt đối"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Density plot"
      ]
    },
    {
      "num": 92,
      "stem": "Điều gì xảy ra khi thực hiện câu lệnh sau trong Python? `x, y = y, x`",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Gán cả hai biến x và y thành None"
        },
        {
          "label": "B",
          "text": "Tạo ra một lỗi vì không có toán tử gán hợp lệ"
        },
        {
          "label": "C",
          "text": "Gán giá trị của x cho y và ngược lại"
        },
        {
          "label": "D",
          "text": "Không thay đổi giá trị của x và y"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "tuple",
        "hoán đổi biến"
      ]
    },
    {
      "num": 93,
      "stem": "Trong Python, chỉ số (index) trong Series và DataFrame có vai trò là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Giống như biến toàn cục"
        },
        {
          "label": "B",
          "text": "Thay thế dữ liệu chính"
        },
        {
          "label": "C",
          "text": "Không có ý nghĩa"
        },
        {
          "label": "D",
          "text": "Định danh cho mỗi phần tử/hàng"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Series",
        "DataFrame",
        "index"
      ]
    },
    {
      "num": 94,
      "stem": "Để thực hiện một yêu cầu HTTP GET tới một địa chỉ API nhằm thu thập dữ liệu định dạng JSON, thư viện bên thứ ba nào được sử dụng phổ biến và rộng rãi nhất nhờ giao diện lập trình đơn giản và mạnh mẽ?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`json`"
        },
        {
          "label": "B",
          "text": "`requests`"
        },
        {
          "label": "C",
          "text": "`sqlite3`"
        },
        {
          "label": "D",
          "text": "`os`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "requests",
        "JSON"
      ]
    },
    {
      "num": 95,
      "stem": "Trong thư viện pandas (Python), khi sử dụng hàm concat(axis=0), dữ liệu sẽ thay đổi như thế nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Tăng số hàng của dữ liệu ban đầu."
        },
        {
          "label": "B",
          "text": "Không thay đổi."
        },
        {
          "label": "C",
          "text": "Tăng số cột của dữ liệu ban đầu."
        },
        {
          "label": "D",
          "text": "Giảm số hàng của dữ liệu."
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "axis",
        "concat"
      ]
    },
    {
      "num": 96,
      "stem": "Để đọc một CSV không có header nhưng lại muốn dùng dòng thứ 3 của file làm tên cột, cách làm nào là chính xác và an toàn nhất?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df = pd.read_csv(path); df.columns = df[3]`"
        },
        {
          "label": "B",
          "text": "`df = pd.read_csv(path, header=None); df.columns = df.iloc[2]; df = df.drop(2)`"
        },
        {
          "label": "C",
          "text": "`df = pd.read_csv(path, header=3)`"
        },
        {
          "label": "D",
          "text": "`df = pd.read_csv(path, name_line=2); df.columns = df.iloc[3]; df = df.drop(2)`"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "read_csv",
        "header=None",
        "iloc"
      ]
    },
    {
      "num": 97,
      "stem": "Trong thư viện pandas, hàm `df.isna().any()` trả về kết quả gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "DataFrame không có giá trị thiếu"
        },
        {
          "label": "B",
          "text": "Tổng số giá trị thiếu trong mỗi cột"
        },
        {
          "label": "C",
          "text": "Giá trị True nếu cột có ít nhất một ô thiếu"
        },
        {
          "label": "D",
          "text": "Danh sách các ô thiếu"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "NaN",
        "isna"
      ]
    },
    {
      "num": 98,
      "stem": "Trong thư viện pandas (Python), phép tính nào sau đây là phép tổng hợp cơ bản với hàm `groupby()`?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Hàm `reset_index()`"
        },
        {
          "label": "B",
          "text": "Hàm `melt()`"
        },
        {
          "label": "C",
          "text": "Hàm `sum()`"
        },
        {
          "label": "D",
          "text": "Hàm `pivot()`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "groupby",
        "sum"
      ]
    },
    {
      "num": 99,
      "stem": "Biểu đồ cần hiển thị tổng dung lượng thị trường (100%) và sự thay đổi độ lớn “miếng bánh” của từng hãng qua từng năm trên cùng một cột. Loại biểu đồ nào là lựa chọn tốt nhất?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Density Plot"
        },
        {
          "label": "B",
          "text": "Scatter Plot"
        },
        {
          "label": "C",
          "text": "Stacked Bar Chart"
        },
        {
          "label": "D",
          "text": "Dot Plot"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Stacked Bar Chart"
      ]
    },
    {
      "num": 100,
      "stem": "Bạn là nhà quản lý sản phẩm và cần xem xét mối quan hệ giữa Chi phí Marketing (biến A) và Lợi nhuận gộp (biến B) của 50 chiến dịch quảng cáo khác nhau để xác định liệu có sự tương quan tuyến tính giữa hai biến số này không. Tuy nhiên, bạn lại chọn trực quan hóa bằng Biểu đồ Cột (Bar Chart), hiển thị Chi phí Marketing và Lợi nhuận gộp của mỗi chiến dịch cạnh nhau. Hành động lựa chọn biểu đồ này đã vi phạm nguyên tắc thiết kế trực quan hóa nào một cách nghiêm trọng nhất?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Có mục tiêu (Goal-oriented)."
        },
        {
          "label": "B",
          "text": "Khả dụng (Usability)."
        },
        {
          "label": "C",
          "text": "Rõ ràng (Clarity)."
        },
        {
          "label": "D",
          "text": "Trung thực (Truthful)."
        }
      ],
      "answerIdx": 0,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Bar Chart"
      ]
    },
    {
      "num": 101,
      "stem": "Vì sao dùng ExcelWriter tốt hơn gọi to_excel nhiều lần cùng tên file nếu muốn có nhiều sheet?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "ExcelWriter luôn nhanh hơn và chính xác hơn tất cả các loại khác trong việc lưu dữ liệu trùng lặp"
        },
        {
          "label": "B",
          "text": "Gọi to_excel nhiều lần thường ghi đè, ExcelWriter cho phép ghi nhiều sheet trong một file"
        },
        {
          "label": "C",
          "text": "ExcelWriter tối ưu công thức Excel"
        },
        {
          "label": "D",
          "text": "to_excel không hỗ trợ header"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "ExcelWriter"
      ]
    },
    {
      "num": 102,
      "stem": "Trong Python, để truy cập một phần tử ở hàng i và cột j của mảng 2 chiều arr, cú pháp nào là đúng?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`,`"
        },
        {
          "label": "B",
          "text": "`arr[i, j]`"
        },
        {
          "label": "C",
          "text": "`arr(i, j)`"
        },
        {
          "label": "D",
          "text": "`arr[i:j]`"
        }
      ],
      "answerIdx": 1,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "NumPy",
        "truy xuất"
      ]
    },
    {
      "num": 103,
      "stem": "Trong hàm pd.read_csv, nếu không truyền tham số names, Pandas sẽ mặc định coi hàng nào là tên cột?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Dòng thứ hai"
        },
        {
          "label": "B",
          "text": "Dòng cuối cùng"
        },
        {
          "label": "C",
          "text": "Không coi giá trị của dòng nào là tên cột (bỏ qua tên cột)"
        },
        {
          "label": "D",
          "text": "Dòng đầu tiên"
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "read_csv",
        "header"
      ]
    },
    {
      "num": 104,
      "stem": "Trong Python, để lấy các phần tử của một mảng arr mà có giá trị lớn hơn 5, bạn sẽ sử dụng cú pháp nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`arr.where(arr > 5)`"
        },
        {
          "label": "B",
          "text": "`arr[5:]`"
        },
        {
          "label": "C",
          "text": "`arr > 5`"
        },
        {
          "label": "D",
          "text": "`arr[arr > 5]`"
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "NumPy",
        "boolean indexing"
      ]
    },
    {
      "num": 105,
      "stem": "Khi nào nên sử dụng phương pháp mã hóa One-Hot Encoding thay vì Label Encoding?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khi muốn giảm số cột."
        },
        {
          "label": "B",
          "text": "Khi dữ liệu quá ít hàng."
        },
        {
          "label": "C",
          "text": "Khi biến có thứ tự."
        },
        {
          "label": "D",
          "text": "Khi biến không có thứ tự."
        }
      ],
      "answerIdx": 3,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "One-Hot Encoding",
        "biến phân loại"
      ]
    },
    {
      "num": 106,
      "stem": "Hạn chế lớn nhất của pie chart trong trực quan hóa dữ liệu là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Không thể được cho dữ liệu nhỏ."
        },
        {
          "label": "B",
          "text": "Không hỗ trợ trong matplotlib."
        },
        {
          "label": "C",
          "text": "Khó so sánh chính xác tỷ lệ giữa các phần bằng mắt người"
        },
        {
          "label": "D",
          "text": "Không thể hiện được tỷ lệ phần trăm."
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Trực quan hóa",
        "Pie chart"
      ]
    },
    {
      "num": 107,
      "stem": "Khi một biến số có tới 99% giá trị bị thiếu, trong trường hợp nào hành động loại bỏ hoàn toàn cột đó có thể là một sai lầm?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khi chúng ta dự định sử dụng các mô hình học máy có khả năng dự đoán rất tốt."
        },
        {
          "label": "B",
          "text": "Khi sự vắng mặt của dữ liệu mang ý nghĩa thông tin."
        },
        {
          "label": "C",
          "text": "Khi 1% dữ liệu còn lại có phương sai (variance) bằng 0."
        },
        {
          "label": "D",
          "text": "Khi dữ liệu bị thiếu một cách ngẫu nhiên hoàn toàn (MCAR)."
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "NaN",
        "làm sạch dữ liệu"
      ]
    },
    {
      "num": 108,
      "stem": "Khi tạo một DataFrame từ một từ điển lồng nhau (nested dict), ví dụ: `data = {\"66a\": {\"cv1\": \"An\", \"ss\":56}, \"66b\": {\"cv1\": \"Thu\", \"ss\":48}}` Pandas sẽ hiểu các khóa bên ngoài và bên trong là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Cả hai khóa đều là hàng."
        },
        {
          "label": "B",
          "text": "Khóa ngoài là cột, khóa trong là hàng."
        },
        {
          "label": "C",
          "text": "Cả hai khóa đều là cột."
        },
        {
          "label": "D",
          "text": "Khóa ngoài là hàng, khóa trong là cột."
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "DataFrame",
        "nested dict"
      ]
    },
    {
      "num": 109,
      "stem": "Trong quá trình nạp dữ liệu từ tệp students.csv vào Pandas, bạn muốn thiết lập cột student_id làm chỉ mục (index) cho DataFrame ngay tại bước khởi tạo. Câu lệnh nào dưới đây thực hiện đúng yêu cầu này?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df = pd.read_csv(\"students.csv\"); df.index = \"student_id\"`"
        },
        {
          "label": "B",
          "text": "`df = pd.read_csv(\"students.csv\", header=None, index_col=0)`"
        },
        {
          "label": "C",
          "text": "`df = pd.read_csv(\"students.csv\", index_col=\"student_id\")`"
        },
        {
          "label": "D",
          "text": "`df = pd.read_table(\"students.csv\", index_col=0, header=None)`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "read_csv",
        "index_col"
      ]
    },
    {
      "num": 110,
      "stem": "Với DataFrame df, lệnh nào không hợp lệ?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df.iloc[:, :3]`"
        },
        {
          "label": "B",
          "text": "`df.iloc[1:3, 'A']`"
        },
        {
          "label": "C",
          "text": "`df.loc[:, ['A','B']]`"
        },
        {
          "label": "D",
          "text": "`df.loc[1:3, 'A']`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "DataFrame",
        "iloc",
        "loc"
      ]
    },
    {
      "num": 111,
      "stem": "Trong quy trình thu thập dữ liệu, kỹ thuật Web Scraping là giải pháp phù hợp khi gặp tình huống nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Khi cần trích xuất dữ liệu từ các trang web không hỗ trợ API."
        },
        {
          "label": "B",
          "text": "Khi cần xử lý dữ liệu thời gian thực (Real-time streaming)."
        },
        {
          "label": "C",
          "text": "Khi nguồn dữ liệu đã cung cấp sẵn API công khai."
        },
        {
          "label": "D",
          "text": "Khi cần lưu trữ dữ liệu vào quan hệ cơ sở dữ liệu (RDBMS)"
        }
      ],
      "answerIdx": 0,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "Web Scraping"
      ]
    },
    {
      "num": 112,
      "stem": "Trong Python, để chọn các phần tử thỏa mãn một điều kiện cụ thể, bạn sử dụng kỹ thuật nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Fancy Indexing"
        },
        {
          "label": "B",
          "text": "Integer Indexing"
        },
        {
          "label": "C",
          "text": "Boolean Indexing"
        },
        {
          "label": "D",
          "text": "Slicing"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "NumPy",
        "boolean indexing"
      ]
    },
    {
      "num": 113,
      "stem": "`tables = pd.read_html(url); len(tables) == 5`. Bạn cần lấy bảng ở vị trí thứ 3 (đếm từ 1). Làm thế nào để lấy được những bảng này?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`df = pd.DataFrame(tables)` rồi chọn"
        },
        {
          "label": "B",
          "text": "`df = tables[\"3\"]`"
        },
        {
          "label": "C",
          "text": "`df = tables[2]`"
        },
        {
          "label": "D",
          "text": "`df = tables[3]`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "read_html"
      ]
    },
    {
      "num": 114,
      "stem": "Hàm nào trong pandas dùng để đọc các bảng HTML từ một trang web?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`pd.read_url()`"
        },
        {
          "label": "B",
          "text": "`pd.read_table()`"
        },
        {
          "label": "C",
          "text": "`pd.read_html()`"
        },
        {
          "label": "D",
          "text": "`pd.read_web()`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "HTML/XML",
        "read_html"
      ]
    },
    {
      "num": 115,
      "stem": "Khi làm việc với một API có cơ chế phân trang (giới hạn 100 kết quả mỗi lần gọi), bạn cần thu thập tổng cộng 10.000 bản ghi để phục vụ phân tích. Phương pháp nào sau đây đảm bảo việc thu thập dữ liệu đầy đủ, an toàn và tránh mất mát dữ liệu nếu xảy ra sự cố mạng giữa chừng?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Gọi API trong vòng lặp nhưng chỉ giữ DataFrame cuối cùng"
        },
        {
          "label": "B",
          "text": "Vòng lặp gọi từng trang, concat DataFrame, đồng thời lưu tạm ra DB/file phòng mất dữ liệu nếu xảy ra lỗi"
        },
        {
          "label": "C",
          "text": "Chỉ dùng `pd.read_json` một lần"
        },
        {
          "label": "D",
          "text": "Gọi API trong vòng lặp nhưng chỉ giữ DataFrame cuối cùng, sau đó đặt thuộc tính gọi một lần với limit=10000"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "vòng lặp",
        "API"
      ]
    },
    {
      "num": 116,
      "stem": "Cho hai DataFrame: `df1 = pd.DataFrame({'key': ['b', 'b', 'a'], 'data1': [10, 20, 30]})`, `df2 = pd.DataFrame({'key': ['a', 'b', 'a', 'b'], 'data2': [100, 200, 300, 400]})`. Thực hiện đoạn mã sau cho kết quả như thế nào? `pd.merge(df1, df2, on='key', how='inner')`",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "DataFrame kết quả có 2 dòng, chỉ lấy khóa 'a' vì xuất hiện nhiều lần"
        },
        {
          "label": "B",
          "text": "DataFrame kết quả có 4 dòng, chỉ giữ các dòng có khóa 'key' giống nhau ở cả hai DataFrame"
        },
        {
          "label": "C",
          "text": "DataFrame kết quả có 3 dòng, mỗi khóa chỉ ghép với một dòng tương ứng"
        },
        {
          "label": "D",
          "text": "DataFrame kết quả có 6 dòng, mỗi dòng từ df1 kết hợp với tất cả các dòng trùng khóa với df2"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "merge",
        "DataFrame"
      ]
    },
    {
      "num": 117,
      "stem": "Trong thư viện pandas (Python), sau khi dùng hàm groupby() và gọi hàm mean(), kết quả thu được là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Báo lỗi"
        },
        {
          "label": "B",
          "text": "Giá trị trung bình của mỗi nhóm"
        },
        {
          "label": "C",
          "text": "Một DataFrame rỗng"
        },
        {
          "label": "D",
          "text": "Toàn bộ dữ liệu ban đầu"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "groupby",
        "mean"
      ]
    },
    {
      "num": 118,
      "stem": "Khi làm việc với dữ liệu từ API trả về dưới dạng danh sách đối tượng, trong đó một trường dữ liệu lại chứa các danh sách con (như trường \"tags\"), phương pháp nào trong Pandas giúp bạn chuyển đổi cấu trúc phức tạp này thành bảng phẳng, đảm bảo mỗi bản ghi là một dòng và các danh sách con được tách thành các cột riêng biệt?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Dùng `pd.read_csv` với `sep=\",\"`"
        },
        {
          "label": "B",
          "text": "Dùng `pd.json_normalize` để duỗi phẳng cấu trúc lồng nhau."
        },
        {
          "label": "C",
          "text": "Chỉ dùng `pd.read_json` và bổ sung thêm các tags quan trọng."
        },
        {
          "label": "D",
          "text": "Dùng `pd.read_html` rồi merge."
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "JSON",
        "json_normalize"
      ]
    },
    {
      "num": 119,
      "stem": "Lệnh nào sau đây dùng để tạo một DataFrame từ danh sách sales trong thư viện Pandas?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`pd.make_dataframe(sales)`"
        },
        {
          "label": "B",
          "text": "`pd.to_frame(sales)`"
        },
        {
          "label": "C",
          "text": "`pd.DataFrame(sales)`"
        },
        {
          "label": "D",
          "text": "`pd.DataFrame.from_json(sales)`"
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "DataFrame",
        "khởi tạo"
      ]
    },
    {
      "num": 120,
      "stem": "Bạn có file JSON là danh sách sinh viên, mỗi sinh viên là một object cùng cấu trúc. Hàm đọc và chuyển trực tiếp nội dung file JSON vào một DataFrame là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`pd.read_sql()`"
        },
        {
          "label": "B",
          "text": "`pd.read_html()`"
        },
        {
          "label": "C",
          "text": "`pd.read_csv()`"
        },
        {
          "label": "D",
          "text": "`pd.read_json()`"
        }
      ],
      "answerIdx": 3,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "Đọc/ghi dữ liệu",
        "JSON",
        "read_json"
      ]
    },
    {
      "num": 121,
      "stem": "Câu lệnh sau thực hiện thao tác biến đổi nào? `pandas.melt(df, id_vars=\"key\", value_vars=[\"A\", \"B\"])`",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Gộp hai cột “A” và “B” thành “key”"
        },
        {
          "label": "B",
          "text": "Chuyển các cột “A”, “B” thành các hàng, giữ nguyên “key” làm định danh"
        },
        {
          "label": "C",
          "text": "Chuyển đổi dữ liệu từ dạng dài sang dạng rộng"
        },
        {
          "label": "D",
          "text": "Xóa cột “A” và “B”"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "melt",
        "tái cấu trúc"
      ]
    },
    {
      "num": 122,
      "stem": "Trong thư viện Pandas, khi dùng các hàm thống kê như sum() và mean() thì tham số axis=0 có ý nghĩa gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Bỏ qua các giá trị bị thiếu trong quá trình tính toán."
        },
        {
          "label": "B",
          "text": "Tính toán theo chiều ngang, tức theo từng hàng."
        },
        {
          "label": "C",
          "text": "Tính toán theo chiều dọc, tức theo từng cột."
        },
        {
          "label": "D",
          "text": "Tính toán trên toàn bộ DataFrame mà không xét chiều."
        }
      ],
      "answerIdx": 2,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "axis",
        "sum",
        "mean"
      ]
    },
    {
      "num": 123,
      "stem": "Việc chia khoảng (binning) đặc trưng liên tục nhằm mục đích gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Tăng thêm thông tin"
        },
        {
          "label": "B",
          "text": "Giảm tính phi tuyến"
        },
        {
          "label": "C",
          "text": "Giảm nhiễu của dữ liệu"
        },
        {
          "label": "D",
          "text": "Tăng số chiều"
        }
      ],
      "answerIdx": 2,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "binning",
        "làm sạch dữ liệu"
      ]
    },
    {
      "num": 124,
      "stem": "Trong Python, lệnh kiểm tra \"a\" có phải là một key trong dictionary d là gì?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "`\"a\" in d.keys()`"
        },
        {
          "label": "B",
          "text": "`\"a\" in d`"
        },
        {
          "label": "C",
          "text": "`d.contains(\"a\")`"
        },
        {
          "label": "D",
          "text": "`\"a\" in d.get_keys()`"
        }
      ],
      "answerIdx": 1,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "dict",
        "toán tử in"
      ]
    },
    {
      "num": 125,
      "stem": "Linear Regression khác với Logistic Regression cơ bản ở điểm nào về Output?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Linear ra số liên tục, Logistic ra xác suất/phân loại"
        },
        {
          "label": "B",
          "text": "Cả hai đều ra phân loại"
        },
        {
          "label": "C",
          "text": "Cả hai đều ra số liên tục"
        },
        {
          "label": "D",
          "text": "Linear ra phân loại, Logistic ra số liên tục"
        }
      ],
      "answerIdx": 0,
      "memo": true,
      "hot": true,
      "group": null,
      "keywords": [
        "học máy",
        "Linear Regression",
        "Logistic Regression"
      ]
    },
    {
      "num": 126,
      "stem": "Giả sử bạn muốn dạy máy tính phân biệt giữa ‘thư rác’ và ‘thư thường’. Bạn cung cấp cho máy hàng nghìn email đã được dán nhãn sẵn là ‘rác’ hoặc ‘thường’. Đây là ví dụ của loại hình học máy nào?",
      "code": "",
      "options": [
        {
          "label": "A",
          "text": "Học không giám sát (Unsupervised Learning)."
        },
        {
          "label": "B",
          "text": "Học củng cố (Reinforcement Learning)."
        },
        {
          "label": "C",
          "text": "Học có giám sát (Supervised Learning)."
        },
        {
          "label": "D",
          "text": "Học sâu (Deep Learning)."
        }
      ],
      "answerIdx": 2,
      "memo": false,
      "hot": true,
      "group": null,
      "keywords": [
        "học máy",
        "Supervised Learning"
      ]
    }
  ]
};
