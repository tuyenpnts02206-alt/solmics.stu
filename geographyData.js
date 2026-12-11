// geographyData.js - Bộ dữ liệu đề cương ôn tập Địa Lí 11
// Chuẩn chương trình GDPT 2018 - Đầy đủ 3 phần: Trắc nghiệm (54 câu), Đúng/Sai (7 câu - 28 ý), Trả lời ngắn (17 câu)

const GEOGRAPHY_DATA = {
  meta: {
    id: "diali",
    title: "ĐỀ CƯƠNG ÔN TẬP HKI MÔN ĐỊA LÍ KHỐI 11",
    subject: "ĐỊA LÍ 11",
    subtitle: "Ôn tập Các nhóm nước, Toàn cầu hóa, Mỹ La-tinh, EU, Đông Nam Á & Tây Nam Á (78 câu hỏi kèm lời giải)",
    badge: "Địa Lí 11 - Chuẩn GDPT 2018",
    icon: "fas fa-earth-asia",
    themeColor: "from-cyan-600 to-teal-500",
    schoolYear: "Năm học 2024 - 2025",
    totalQuestions: 78,
    parts: [
      { id: 1, name: "Phần I", desc: "Câu trắc nghiệm nhiều phương án lựa chọn (54 câu)", count: 54 },
      { id: 2, name: "Phần II", desc: "Câu trắc nghiệm Đúng / Sai (7 câu - 28 ý)", count: 7 },
      { id: 3, name: "Phần III", desc: "Câu trắc nghiệm trả lời ngắn (17 câu)", count: 17 }
    ]
  },

  // ==================== PHẦN I: 54 CÂU TRẮC NGHIỆM ĐƠN ====================
  part1: [
    {
      id: 1,
      topic: "SỰ KHÁC BIỆT VỀ TRÌNH ĐỘ PHÁT TRIỂN KINH TẾ - XÃ HỘI CỦA CÁC NHÓM NƯỚC",
      question: "Để phân chia các quốc gia trên thế giới thành nhóm nước phát triển và nhóm nước đang phát triển, chỉ tiêu kinh tế nào sau đây được sử dụng chủ yếu?",
      options: {
        A: "Tổng số dân và diện tích lãnh thổ.",
        B: "Tổng thu nhập quốc gia bình quân đầu người (GNI/người).",
        C: "Tỉ lệ gia tăng dân số tự nhiên hằng năm.",
        D: "Trữ lượng khoáng sản và tài nguyên thiên nhiên."
      },
      correct: "B",
      explanation: "Các tổ chức quốc tế (như WB, UNDP) sử dụng chủ yếu chỉ tiêu GNI/người cùng với cơ cấu kinh tế và chỉ số phát triển con người (HDI) để phân loại các nhóm nước."
    },
    {
      id: 2,
      topic: "SỰ KHÁC BIỆT VỀ TRÌNH ĐỘ PHÁT TRIỂN KINH TẾ - XÃ HỘI CỦA CÁC NHÓM NƯỚC",
      question: "Ngưỡng chỉ số HDI đạt từ 0,800 trở lên là đặc điểm nổi bật của nhóm quốc gia nào sau đây?",
      options: {
        A: "Các nước đang phát triển.",
        B: "Các nước phát triển.",
        C: "Các nước thu nhập thấp.",
        D: "Các nước kém phát triển."
      },
      correct: "B",
      explanation: "Nhóm nước phát triển có chỉ số phát triển con người (HDI) ở mức rất cao, thường đạt từ 0,800 trở lên."
    },
    {
      id: 3,
      topic: "SỰ KHÁC BIỆT VỀ TRÌNH ĐỘ PHÁT TRIỂN KINH TẾ - XÃ HỘI CỦA CÁC NHÓM NƯỚC",
      question: "Cơ cấu kinh tế chuyển dịch mạnh theo hướng công nghiệp hóa - hiện đại hóa là đặc điểm của nhóm nước nào?",
      options: {
        A: "Các nước phát triển.",
        B: "Các nước đang phát triển.",
        C: "Các nước có nền kinh tế tri thức tối đa.",
        D: "Các nước hoàn thành cách mạng công nghiệp."
      },
      correct: "B",
      explanation: "Các nước đang phát triển đang trong quá trình chuyển dịch cơ cấu kinh tế mạnh mẽ theo hướng công nghiệp hóa - hiện đại hóa (tăng tỉ trọng công nghiệp và dịch vụ, giảm nông nghiệp)."
    },
    {
      id: 4,
      topic: "TOÀN CẦU HÓA VÀ KHU VỰC HÓA KINH TẾ, MỘT SỐ TỔ CHỨC QUỐC TẾ VÀ KHU VỰC, AN NINH TOÀN CẦU",
      question: "Toàn cầu hóa kinh tế là quá trình liên kết các quốc gia trên thế giới về nhiều mặt, trong đó nền tảng cốt lõi hàng đầu là",
      options: {
        A: "sự phát triển vượt bậc của lĩnh vực thương mại và tài chính.",
        B: "sự mở rộng quy mô diện tích của các quốc gia đang phát triển.",
        C: "sự gia tăng số lượng dân số tự nhiên tại các vùng nông thôn.",
        D: "sự suy giảm nhu cầu trao đổi hàng hóa giữa các châu lục lớn."
      },
      correct: "A",
      explanation: "Toàn cầu hóa kinh tế dựa trên nền tảng cốt lõi là sự phát triển nhanh chóng của thương mại quốc tế, đầu tư và thị trường tài chính toàn cầu."
    },
    {
      id: 5,
      topic: "TOÀN CẦU HÓA VÀ KHU VỰC HÓA KINH TẾ, MỘT SỐ TỔ CHỨC QUỐC TẾ VÀ KHU VỰC, AN NINH TOÀN CẦU",
      question: "Tổ chức Liên hợp quốc (UN) được chính thức thành lập vào năm nào sau đây?",
      options: {
        A: "Năm 1945",
        B: "Năm 1950",
        C: "Năm 1977",
        D: "Năm 1995"
      },
      correct: "A",
      explanation: "Liên hợp quốc (United Nations - UN) được chính thức thành lập vào ngày 24/10/1945."
    },
    {
      id: 6,
      topic: "TOÀN CẦU HÓA VÀ KHU VỰC HÓA KINH TẾ, MỘT SỐ TỔ CHỨC QUỐC TẾ VÀ KHU VỰC, AN NINH TOÀN CẦU",
      question: "Trạng thái đảm bảo mọi người dân đều có quyền tiếp cận thực phẩm an toàn, đầy đủ dinh dưỡng được gọi là",
      options: {
        A: "An ninh lương thực",
        B: "An ninh năng lượng",
        C: "An ninh nguồn nước.",
        D: "An ninh sinh thái."
      },
      correct: "A",
      explanation: "An ninh lương thực là sự đảm bảo mọi người dân đều có quyền tiếp cận lương thực, thực phẩm an toàn và đầy đủ dinh dưỡng mọi lúc."
    },
    {
      id: 7,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Về mặt hành chính - lãnh thổ, khu vực Mỹ La-tinh bao gồm Mê-hi-cô, Trung Mỹ, quần đảo Ca-ri-bê và toàn bộ lục địa nào?",
      options: {
        A: "Lục địa Nam Mỹ",
        B: "Lục địa Bắc Mỹ",
        C: "Lục địa Ô-xtrây-li-a.",
        D: "Lục địa Phi."
      },
      correct: "A",
      explanation: "Khu vực Mỹ La-tinh trải dài từ Mê-hi-cô qua eo đất Trung Mỹ, quần đảo Ca-ri-bê đến hết toàn bộ lục địa Nam Mỹ."
    },
    {
      id: 8,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Sơn nguyên nào sau đây có diện tích rộng lớn nhất ở khu vực Mỹ La-tinh?",
      options: {
        A: "Sơn nguyên Bra-xin.",
        B: "Sơn nguyên Guy-an.",
        C: "Sơn nguyên Mê-hi-cô.",
        D: "Sơn nguyên Ba-ta-gô-ni."
      },
      correct: "A",
      explanation: "Sơn nguyên Bra-xin ở phía đông Nam Mỹ là sơn nguyên có diện tích rộng lớn nhất khu vực Mỹ La-tinh."
    },
    {
      id: 9,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Văn hóa Mỹ La-tinh có sự hòa trộn độc đáo giữa văn hóa bản địa Anh-điêng với văn hóa nào?",
      options: {
        A: "Văn hóa Đông Á.",
        B: "Văn hóa Tây Á.",
        C: "Văn hóa Tây Ban Nha và Bồ Đào Nha.",
        D: "Văn hóa Bắc Âu."
      },
      correct: "C",
      explanation: "Văn hóa Mỹ La-tinh là sự giao thoa độc đáo giữa văn hóa bản địa Anh-điêng với văn hóa châu Âu (chủ yếu là Tây Ban Nha, Bồ Đào Nha) và văn hóa châu Phi."
    },
    {
      id: 10,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Mặt hàng nông sản xuất khẩu chủ lực hàng đầu của các nước Mỹ La-tinh trên thị trường thế giới là",
      options: {
        A: "Cây lúa mì và cây lúa nước.",
        B: "Cây cà phê, cây mía và hạt đậu tương.",
        C: "Cây củ cải đường và cây bông vải thô.",
        D: "Cây chè xanh và cây cao su tự nhiên."
      },
      correct: "B",
      explanation: "Mỹ La-tinh nổi tiếng thế giới về xuất khẩu các nông sản nhiệt đới và cận nhiệt như cà phê, mía đường, đậu tương, chuối, ca cao..."
    },
    {
      id: 11,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Vùng biển Ca-ri-bê ở khu vực Mỹ La-tinh có thế mạnh nổi bật hàng đầu để phát triển ngành kinh tế nào?",
      options: {
        A: "Ngành du lịch biển và nghỉ dưỡng cao cấp.",
        B: "Ngành khai thác quặng sắt ở lòng đại dương.",
        C: "Ngành đánh bắt hải sản vùng nước băng giá.",
        D: "Ngành sản xuất muối biển quy mô công nghiệp."
      },
      correct: "A",
      explanation: "Vùng biển Ca-ri-bê có khí hậu nhiệt đới ấm áp quanh năm, nhiều bãi biển và đảo đẹp nên rất thuận lợi phát triển du lịch biển và nghỉ dưỡng."
    },
    {
      id: 12,
      topic: "KHU VỰC MỸ LA-TINH",
      question: "Nhóm ngành kinh tế nào sau đây đóng góp tỉ trọng lớn nhất vào cơ cấu GDP của đa số các quốc gia khu vực Mỹ La-tinh hiện nay?",
      options: {
        A: "Ngành nông nghiệp, lâm nghiệp và thủy sản.",
        B: "Ngành công nghiệp khai khoáng và chế biến.",
        C: "Ngành dịch vụ tài chính, du lịch và thương mại.",
        D: "Ngành xây dựng và sản xuất năng lượng tái tạo."
      },
      correct: "C",
      explanation: "Ngành dịch vụ (tài chính, thương mại, du lịch, giao thông vận tải) hiện chiếm tỉ trọng cao nhất (thường trên 60%) trong cơ cấu GDP của đa số quốc gia Mỹ La-tinh."
    },
    {
      id: 13,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Tiền thân của Liên minh châu Âu (EU) là Cộng đồng Than và Thép châu Âu được thành lập vào năm nào?",
      options: {
        A: "Năm 1951",
        B: "Năm 1957",
        C: "Năm 1967",
        D: "Năm 1993"
      },
      correct: "A",
      explanation: "Cộng đồng Than và Thép châu Âu (ECSC) được thành lập năm 1951 bởi 6 quốc gia Tây Âu, là tiền thân đầu tiên của EU."
    },
    {
      id: 14,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Hiệp ước Ma-xtrích (Maastricht) có hiệu lực vào năm 1993 đã chính thức đổi tên Cộng đồng châu Âu thành",
      options: {
        A: "Liên minh châu Âu (EU).",
        B: "Cộng đồng Kinh tế châu Âu.",
        C: "Hiệp hội Thương mại châu Âu.",
        D: "Ngân hàng Trung ương châu Âu."
      },
      correct: "A",
      explanation: "Theo Hiệp ước Ma-xtrích có hiệu lực năm 1993, Cộng đồng châu Âu (EC) chính thức đổi tên thành Liên minh châu Âu (EU)."
    },
    {
      id: 15,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Cơ quan duy nhất của Liên minh châu Âu do công dân các nước thành viên trực tiếp bầu ra theo nhiệm kỳ 5 năm là",
      options: {
        A: "Nghị viện châu Âu.",
        B: "Ủy ban châu Âu.",
        C: "Hội đồng châu Âu.",
        D: "Ngân hàng Trung ương EU."
      },
      correct: "A",
      explanation: "Nghị viện châu Âu (EP) là cơ quan lập pháp duy nhất của EU được công dân các nước thành viên bầu cử trực tiếp theo nhiệm kỳ 5 năm."
    },
    {
      id: 16,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Đồng tiền chung châu Âu (Euro) chính thức được đưa vào sử dụng trong giao dịch tiền mặt từ năm nào?",
      options: {
        A: "Năm 2002.",
        B: "Năm 1999.",
        C: "Năm 1993.",
        D: "Năm 2010."
      },
      correct: "A",
      explanation: "Đồng Euro được đưa vào giao dịch không dùng tiền mặt từ năm 1999 và chính thức lưu hành bằng tiền mặt từ ngày 01/01/2002."
    },
    {
      id: 17,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Thị trường chung EU được thiết lập dựa trên 4 quyền tự do lưu thông cơ bản, ngoại trừ quyền tự do",
      options: {
        A: "Độc quyền thuế quan.",
        B: "Di chuyển con người.",
        C: "Lưu thông hàng hóa.",
        D: "Lưu thông tiền vốn."
      },
      correct: "A",
      explanation: "4 quyền tự do lưu thông của thị trường chung EU gồm: tự do di chuyển (con người), tự do lưu thông hàng hóa, tự do lưu thông dịch vụ và tự do lưu thông tiền vốn."
    },
    {
      id: 18,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Trong bộ máy thể chế EU, cơ quan đại diện cho lợi ích chung của toàn bộ Liên minh có quyền đề xuất luật là",
      options: {
        A: "Ủy ban châu Âu.",
        B: "Hội đồng châu Âu.",
        C: "Nghị viện châu Âu.",
        D: "Tòa án Công lý EU."
      },
      correct: "A",
      explanation: "Ủy ban châu Âu (EC) là cơ quan hành pháp, đại diện cho lợi ích chung của EU và có quyền đề xuất các dự luật."
    },
    {
      id: 19,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Việc dỡ bỏ hàng rào thuế quan trong thị trường chung EU mang lại lợi ích kinh tế trực tiếp nào cho tiêu dùng?",
      options: {
        A: "Thúc đẩy cạnh tranh và giảm giá thành sản phẩm.",
        B: "Bảo hộ tuyệt đối cho các doanh nghiệp nội địa.",
        C: "Gia tăng thu ngân sách từ thuế nhập khẩu vùng.",
        D: "Hạn chế nhập khẩu hàng hóa từ các nước ngoài khối."
      },
      correct: "A",
      explanation: "Dỡ bỏ hàng rào thuế quan giúp hàng hóa lưu thông tự do, tăng cường cạnh tranh giữa các doanh nghiệp, từ đó giúp người tiêu dùng có nhiều lựa chọn với giá thành hợp lý hơn."
    },
    {
      id: 20,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Sự hợp tác chặt chẽ trong quy trình sản xuất máy bay Airbus giữa các quốc gia EU phản ánh xu hướng kinh tế nào?",
      options: {
        A: "Chuyên môn hóa và phân công lao động sâu sắc.",
        B: "Cạnh tranh đối đầu gay gắt giữa các thành viên.",
        C: "Tập trung toàn bộ công đoạn sản xuất tại một nước.",
        D: "Phụ thuộc hoàn toàn vào nguồn linh kiện nhập bên ngoài."
      },
      correct: "A",
      explanation: "Mỗi quốc gia EU đảm nhận sản xuất một bộ phận của máy bay Airbus rồi lắp ráp hoàn thiện, thể hiện sự chuyên môn hóa và hợp tác phân công lao động sâu sắc."
    },
    {
      id: 21,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Tỉ trọng giá trị xuất khẩu hàng hóa và dịch vụ của EU chiếm khoảng 31% thế giới (2021) chứng tỏ vị thế nào?",
      options: {
        A: "Trung tâm thương mại dịch vụ hàng đầu thế giới.",
        B: "Khối kinh tế đóng kín không giao thương bên ngoài.",
        C: "Vùng phụ thuộc hoàn toàn vào thị trường nguyên liệu.",
        D: "Nền kinh tế chỉ tập trung sản xuất nông nghiệp thô."
      },
      correct: "A",
      explanation: "Chiếm tỉ trọng lớn trong tổng kim ngạch xuất khẩu toàn cầu khẳng định EU là một trong những trung tâm thương mại và dịch vụ hàng đầu thế giới."
    },
    {
      id: 22,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Việc EU duy trì các tiêu chuẩn kỹ thuật khắt khe đối với hàng hóa nhập khẩu nhằm mục đích chủ yếu nào?",
      options: {
        A: "Bảo vệ sức khỏe người dân và tiêu chuẩn môi trường.",
        B: "Tạo rào cản vô lý đối với tất cả các quốc gia đối tác.",
        C: "Triệt tiêu sự cạnh tranh của các doanh nghiệp nội khối.",
        D: "Ép buộc các đối tác phải bán hàng với giá cực rẻ."
      },
      correct: "A",
      explanation: "Các tiêu chuẩn kỹ thuật, vệ sinh an toàn và môi trường nghiêm ngặt của EU nhằm bảo vệ sức khỏe người tiêu dùng và thúc đẩy phát triển bền vững."
    },
    {
      id: 23,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Nguyên nhân chủ yếu nào giúp các trung tâm tài chính như Phăng-phuốc, Pa-ri thu hút nguồn vốn đầu tư lớn?",
      options: {
        A: "Môi trường pháp lý minh bạch và hạ tầng tài chính cao.",
        B: "Chi phí nhân công và giá thuê văn phòng thấp nhất.",
        C: "Sự buông lỏng quản lý tài chính của chính phủ các nước.",
        D: "Nguồn tài nguyên khoáng sản phong phú tại các đô thị."
      },
      correct: "A",
      explanation: "Môi trường pháp lý ổn định, minh bạch cùng hệ thống hạ tầng tài chính - ngân hàng hiện đại là yếu tố then chốt thu hút dòng vốn toàn cầu vào các trung tâm tài chính lớn ở EU."
    },
    {
      id: 24,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Việc thiết lập cơ chế tham vấn và phê chuẩn luật giữa Ủy ban EU, Hội đồng EU và Nghị viện EU có ý nghĩa gì?",
      options: {
        A: "Đảm bảo dung hòa giữa lợi ích quốc gia và toàn khối.",
        B: "Tập trung toàn bộ quyền lực vào tay quốc gia lớn nhất.",
        C: "Tăng tốc độ thông qua các dự luật mà không cần tranh luận.",
        D: "Bỏ qua ý kiến của công dân các nước thành viên nhỏ."
      },
      correct: "A",
      explanation: "Cơ chế phối hợp ba cơ quan giúp cân bằng giữa lợi ích chung của Liên minh (Ủy ban EU), lợi ích các quốc gia thành viên (Hội đồng) và tiếng nói cử tri (Nghị viện)."
    },
    {
      id: 25,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Bài học kinh nghiệm quan trọng nhất mà Cộng đồng Kinh tế ASEAN có thể tham khảo từ mô hình liên kết của EU là gì?",
      options: {
        A: "Xây dựng thể chế pháp lý thống nhất và cơ chế hài hòa.",
        B: "Áp dụng ngay lập tức một đồng tiền chung cho toàn khối.",
        C: "Mở cửa biên giới tuyệt đối mà không cần kiểm soát an ninh.",
        D: "Tập trung phát triển công nghiệp thay vì phát triển dịch vụ."
      },
      correct: "A",
      explanation: "ASEAN có thể học hỏi từ EU cách xây dựng khung pháp lý rõ ràng, hài hòa hóa tiêu chuẩn và cơ chế phối hợp hiệu quả giữa các nước thành viên."
    },
    {
      id: 26,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Sự phát triển mạnh mẽ của mạng lưới hàng không giá rẻ nội khối EU chủ yếu dựa trên lợi thế trực tiếp nào?",
      options: {
        A: "Mở cửa bầu trời và quyền tự do di chuyển hàng không.",
        B: "Trợ cấp ngân sách lớn từ Ngân hàng Trung ương EU.",
        C: "Sự suy giảm của các phương tiện giao thông đường sắt.",
        D: "Việc miễn phí toàn bộ giá nhiên liệu bay tại các sân bay."
      },
      correct: "A",
      explanation: "Chính sách tự do hóa thị trường hàng không (mở cửa bầu trời) và quyền tự do đi lại trong khối đã tạo điều kiện cho các hãng hàng không giá rẻ phát triển mạnh."
    },
    {
      id: 27,
      topic: "LIÊN MINH CHÂU ÂU (EU)",
      question: "Xu hướng hợp tác giữa EU và ASEAN trong khuôn khổ đối tác chiến lược tập trung chủ yếu vào các lĩnh vực nào?",
      options: {
        A: "Chuyển đổi xanh, chuyển đổi số và thương mại bền vững.",
        B: "Xây dựng liên minh quân sự khối và phòng thủ chung.",
        C: "Áp đặt đồng tiền chung cho cả hai khu vực địa lý.",
        D: "Đồng nhất các chính sách nhập cư và quản lý biên giới."
      },
      correct: "A",
      explanation: "Quan hệ Đối tác Chiến lược EU - ASEAN hiện nay ưu tiên hợp tác về kinh tế xanh, chuyển đổi số, ứng phó biến đổi khí hậu và thương mại bền vững."
    },
    {
      id: 28,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Tính đến thời điểm hiện tại, khu vực Đông Nam Á có tổng cộng bao nhiêu quốc gia độc lập?",
      options: {
        A: "10 quốc gia",
        B: "11 quốc gia",
        C: "12 quốc gia",
        D: "13 quốc gia"
      },
      correct: "B",
      explanation: "Khu vực Đông Nam Á gồm 11 quốc gia độc lập: Việt Nam, Lào, Campuchia, Thái Lan, Mi-an-ma, Ma-lai-xi-a, Xin-ga-po, In-đô-nê-xi-a, Bru-nây, Phi-líp-pin và Ti-mo Lét-xtê."
    },
    {
      id: 29,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Bộ phận Đông Nam Á hải đảo là khu vực thường xuyên chịu ảnh hưởng mạnh nhất của thiên tai",
      options: {
        A: "Rét hại kéo dài.",
        B: "Động đất, núi lửa.",
        C: "Sương muối diện rộng.",
        D: "Bão tuyết dữ dội."
      },
      correct: "B",
      explanation: "Đông Nam Á hải đảo nằm trên vành đai lửa Thái Bình Dương (nơi tiếp xúc các mảng kiến tạo) nên thường xuyên xảy ra động đất, núi lửa và sóng thần."
    },
    {
      id: 30,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Hiện nay, đa số các quốc gia Đông Nam Á đang sở hữu đặc điểm cơ cấu dân số thuộc nhóm",
      options: {
        A: "Cơ cấu dân số già.",
        B: "Cơ cấu dân số vàng.",
        C: "Cơ cấu dân số suy giảm.",
        D: "Cơ cấu dân số cân bằng."
      },
      correct: "B",
      explanation: "Đa số các nước Đông Nam Á hiện có tỉ lệ dân số trong độ tuổi lao động rất cao, đang ở thời kỳ cơ cấu dân số vàng."
    },
    {
      id: 31,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Cây lương thực nào sau đây chiếm vị trí quan trọng nhất trong ngành trồng trọt ở Đông Nam Á?",
      options: {
        A: "Cây lúa nước.",
        B: "Cây ngô ngọt.",
        C: "Cây lúa mì.",
        D: "Cây khoai tây."
      },
      correct: "A",
      explanation: "Nhờ khí hậu nhiệt đới ẩm gió mùa và các đồng bằng châu thổ màu mỡ, lúa nước là cây lương thực truyền thống và quan trọng nhất ở Đông Nam Á."
    },
    {
      id: 32,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Ngành công nghiệp nào sau đây đóng vai trò là ngành công nghiệp truyền thống của Đông Nam Á?",
      options: {
        A: "Chế biến lương thực, thực phẩm.",
        B: "Đóng tàu vũ trụ hiện đại.",
        C: "Sản xuất máy bay thương mại.",
        D: "Chế tạo năng lượng hạt nhân."
      },
      correct: "A",
      explanation: "Dựa vào nguồn nguyên liệu nông - lâm - thủy sản dồi dào, chế biến lương thực, thực phẩm là ngành công nghiệp truyền thống và phổ biến ở các nước Đông Nam Á."
    },
    {
      id: 33,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Ngành du lịch ở Đông Nam Á phát triển nhanh chóng nhờ sở hữu tài nguyên du lịch phong phú nào?",
      options: {
        A: "Bãi biển đẹp, di sản văn hóa.",
        B: "Băng tuyết bao phủ quanh năm.",
        C: "Hoang mạc cát nóng mênh mông.",
        D: "Các núi băng trôi ven bờ."
      },
      correct: "A",
      explanation: "Đông Nam Á có đường bờ biển dài với nhiều bãi biển, vịnh đảo đẹp cùng kho tàng di sản văn hóa, lịch sử đa dạng và đặc sắc."
    },
    {
      id: 34,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Hiệp hội các quốc gia Đông Nam Á (ASEAN) được chính thức thành lập vào ngày tháng năm nào sau đây?",
      options: {
        A: "Ngày 08 tháng 8 năm 1967.",
        B: "Ngày 28 tháng 7 năm 1995.",
        C: "Ngày 31 tháng 12 năm 2015.",
        D: "Ngày 15 tháng 12 năm 2008."
      },
      correct: "A",
      explanation: "ASEAN được thành lập ngày 08/8/1967 tại Băng Cốc (Thái Lan) với 5 nước sáng lập ban đầu."
    },
    {
      id: 35,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Mục tiêu chiến lược hàng đầu được đề ra trong Hiến chương ASEAN (có hiệu lực từ năm 2008) là",
      options: {
        A: "Duy trì hòa bình, an ninh và ổn định khu vực.",
        B: "Xóa bỏ hoàn toàn khoảng cách giàu nghèo nội khối.",
        C: "Phát hành một đồng tiền chung thay thế các đồng tiền nội địa.",
        D: "Thành lập lực lượng quân đội chung bảo vệ biên giới."
      },
      correct: "A",
      explanation: "Hiến chương ASEAN đặt mục tiêu hàng đầu là duy trì và tăng cường hòa bình, an ninh và ổn định trong khu vực."
    },
    {
      id: 36,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Việt Nam chính thức trở thành thành viên thứ 7 của Hiệp hội các quốc gia Đông Nam Á (ASEAN) vào năm nào?",
      options: {
        A: "Năm 1995.",
        B: "Năm 1984.",
        C: "Năm 1997.",
        D: "Năm 1999."
      },
      correct: "A",
      explanation: "Việt Nam chính thức gia nhập ASEAN vào ngày 28/7/1995, trở thành thành viên thứ 7 của hiệp hội."
    },
    {
      id: 37,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Khí hậu nhiệt đới ẩm gió mùa đem lại thế mạnh tự nhiên quan trọng hàng đầu nào cho nông nghiệp Đông Nam Á?",
      options: {
        A: "Gia tăng diện tích đất feralit.",
        B: "Trồng trọt gieo trồng được nhiều vụ.",
        C: "Ngăn chặn nguy cơ suy thoái đất.",
        D: "Tiêu diệt hoàn toàn sâu bệnh hại."
      },
      correct: "B",
      explanation: "Nhiệt ẩm dồi dào quanh năm cho phép nông nghiệp Đông Nam Á phát triển nền nông nghiệp nhiệt đới, thâm canh và gieo trồng được nhiều vụ trong năm."
    },
    {
      id: 38,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Ý nghĩa kinh tế quan trọng hàng đầu của việc phát triển ngành công nghiệp chế biến nông sản là",
      options: {
        A: "tăng giá trị và thời gian bảo quản.",
        B: "giảm nhu cầu sử dụng nguyên liệu.",
        C: "thay thế hoàn toàn sản xuất nông nghiệp.",
        D: "hạn chế tối đa hoạt động xuất khẩu."
      },
      correct: "A",
      explanation: "Chế biến sâu giúp nâng cao giá trị gia tăng cho nông sản, kéo dài thời gian bảo quản và mở rộng thị trường xuất khẩu."
    },
    {
      id: 39,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Nguyên tắc \"Không can thiệp vào công việc nội bộ của nhau\" có tác dụng quan trọng nào đối với các nước ASEAN?",
      options: {
        A: "Tôn trọng độc lập chủ quyền và giữ gìn đoàn kết nội khối.",
        B: "Giúp các quốc gia giải quyết triệt để mọi bất đồng.",
        C: "Cho phép các nước tự do thay đổi quy định hàng rào thuế.",
        D: "Ngăn cản sự hợp tác kinh tế đa phương với bên ngoài."
      },
      correct: "A",
      explanation: "Nguyên tắc này giúp các nước thành viên dù khác biệt về thể chế chính trị vẫn tôn trọng chủ quyền của nhau và duy trì đoàn kết trong ASEAN."
    },
    {
      id: 40,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Tận dụng cơ hội từ cơ cấu dân số vàng hiện tại, các quốc gia Đông Nam Á đang phát triển cần khẩn trương thực hiện giải pháp",
      options: {
        A: "Tạo nhiều việc làm có giá trị gia tăng cao.",
        B: "Khuyến khích lao động nghỉ hưu sớm.",
        C: "Giảm ngân sách đào tạo nghề ngắn hạn.",
        D: "Tăng tỉ lệ lao động nông nghiệp thô."
      },
      correct: "A",
      explanation: "Để tận dụng lực lượng lao động dồi dào, cần nâng cao chất lượng đào tạo và tạo nhiều việc làm có năng suất, giá trị gia tăng cao."
    },
    {
      id: 41,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Để thu hút nguồn vốn FDI thế hệ mới vào các ngành công nghệ cao, giải pháp đột phá của các nước Đông Nam Á là",
      options: {
        A: "hoàn thiện hạ tầng, đào tạo nhân lực tốt.",
        B: "hạ thấp các tiêu chuẩn về môi trường sinh thái.",
        C: "miễn thuế hoàn toàn không điều kiện ràng buộc.",
        D: "cấm các doanh nghiệp trong nước hợp tác."
      },
      correct: "A",
      explanation: "Các dự án FDI công nghệ cao đòi hỏi cơ sở hạ tầng đồng bộ, hiện đại và đội ngũ nhân lực chất lượng cao."
    },
    {
      id: 42,
      topic: "KHU VỰC ĐÔNG NAM Á",
      question: "Để bảo vệ chủ quyền biển đảo gắn với giữ vững môi trường hòa bình trong ASEAN, Việt Nam kiên trì nguyên tắc nào?",
      options: {
        A: "Giải quyết các tranh chấp bằng biện pháp hòa bình trên cơ sở luật pháp quốc tế.",
        B: "Sẵn sàng sử dụng biện pháp quân sự đơn phương để giải quyết tranh chấp.",
        C: "Rút khỏi các thỏa thuận an ninh đa phương để đảm bảo tính độc lập.",
        D: "Từ bỏ việc khẳng định chủ quyền tại các vùng biển có tranh chấp phức tạp."
      },
      correct: "A",
      explanation: "Việt Nam luôn kiên trì giải quyết mọi tranh chấp trên biển bằng biện pháp hòa bình, tuân thủ luật pháp quốc tế, đặc biệt là Công ước Liên hợp quốc về Luật Biển (UNCLOS 1982)."
    },
    {
      id: 43,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Xét theo vị trí địa lí, khu vực Tây Nam Á nằm ở vị trí tiếp giáp giữa ba châu lục nào sau đây?",
      options: {
        A: "Châu Á, châu Âu và châu Phi.",
        B: "Châu Á, châu Âu và châu Đại Dương.",
        C: "Châu Á, châu Mỹ và châu Phi.",
        D: "Châu Âu, châu Phi và châu Mỹ."
      },
      correct: "A",
      explanation: "Tây Nam Á nằm ở ngã ba giao thông chiến lược nối liền ba châu lục: châu Á, châu Âu và châu Phi."
    },
    {
      id: 44,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Khu vực Tây Nam Á sở hữu trữ lượng tài nguyên khoáng sản nào phong phú và lớn nhất thế giới?",
      options: {
        A: "Dầu mỏ và khí tự nhiên.",
        B: "Quặng sắt và than đá.",
        C: "Bô-xít và đồng kim loại.",
        D: "Kim cương và vàng thiên nhiên."
      },
      correct: "A",
      explanation: "Tây Nam Á là khu vực có trữ lượng dầu mỏ lớn nhất thế giới (chiếm khoảng 50% trữ lượng thế giới) cùng nguồn khí tự nhiên rất dồi dào."
    },
    {
      id: 45,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Tôn giáo nào sau đây có số lượng tín đồ chiếm tỉ lệ áp đảo và phổ biến nhất ở khu vực Tây Nam Á?",
      options: {
        A: "Hồi giáo.",
        B: "Ki-tô giáo.",
        C: "Phật giáo.",
        D: "Ấn Độ giáo."
      },
      correct: "A",
      explanation: "Tây Nam Á là nơi ra đời của nhiều tôn giáo lớn, trong đó Hồi giáo là tôn giáo phổ biến nhất với đại đa số dân cư theo đạo."
    },
    {
      id: 46,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Kênh đào Xuy-ê nối liền hai vùng biển quan trọng nào trực tiếp phục vụ tuyến vận tải dầu mỏ Tây Nam Á?",
      options: {
        A: "Biển Đỏ và Địa Trung Hải.",
        B: "Biển Đen và biển Cát-sphi.",
        C: "Biển Trắng và biển Ba-tích.",
        D: "Biển Vàng và biển Nhật Bản."
      },
      correct: "A",
      explanation: "Kênh đào Xuy-ê (Ai Cập) nối liền Biển Đỏ với Địa Trung Hải, là tuyến đường biển huyết mạch rút ngắn hành trình từ Ấn Độ Dương sang Đại Tây Dương."
    },
    {
      id: 47,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Quốc gia nào ở khu vực Tây Nam Á có quy mô xuất khẩu dầu mỏ thô đứng hàng đầu thế giới?",
      options: {
        A: "Vương quốc Bỉ.",
        B: "Ả-rập Xê-út.",
        C: "Cộng hòa Ba Lan.",
        D: "Thụy Sĩ."
      },
      correct: "B",
      explanation: "Ả-rập Xê-út là quốc gia có trữ lượng và sản lượng xuất khẩu dầu mỏ thô hàng đầu thế giới ở khu vực Tây Nam Á."
    },
    {
      id: 48,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Các mặt hàng nông sản mà phần lớn các quốc gia Tây Nam Á phải nhập khẩu từ bên ngoài là gì?",
      options: {
        A: "Lúa gạo và lúa mì.",
        B: "Cà phê và ca cao.",
        C: "Cao su và hạt tiêu.",
        D: "Mía đường và chè."
      },
      correct: "A",
      explanation: "Do khí hậu khô hạn, thiếu nước và đất canh tác ít, các nước Tây Nam Á phải nhập khẩu lượng lớn lương thực thiết yếu như lúa gạo, lúa mì."
    },
    {
      id: 49,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Nguyên nhân chính nào làm cho khí hậu phần lớn diện tích khu vực Tây Nam Á rơi vào tình trạng khô hạn gay gắt?",
      options: {
        A: "Nằm trong đai áp cao cận nhiệt đới và chịu ảnh hưởng của các khối khí khô từ lục địa.",
        B: "Nằm hoàn toàn ở vùng nội địa sâu không tiếp giáp với bất kỳ đại dương lớn nào.",
        C: "Do dải núi cao ven biển chắn toàn bộ luồng không khí ẩm từ biển thổi vào nội địa.",
        D: "Do dòng hải lưu lạnh chạy dọc ven bờ biển phía đông làm bốc hơi nước kém."
      },
      correct: "A",
      explanation: "Phần lớn Tây Nam Á nằm ở vĩ độ cận nhiệt đới và nhiệt đới, chịu tác động thường xuyên của áp cao cận nhiệt đới và gió tín phong khô nóng từ lục địa."
    },
    {
      id: 50,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Tại sao các nước Tây Nam Á phải nhập khẩu số lượng lớn lương thực, thực phẩm từ các khu vực khác?",
      options: {
        A: "Khí hậu khô hạn khó trồng.",
        B: "Dân số quá đông đúc.",
        C: "Thiếu lực lượng lao động.",
        D: "Đất đai bị ô nhiễm nặng."
      },
      correct: "A",
      explanation: "Khí hậu khô hạn khắc nghiệt và diện tích hoang mạc rộng lớn khiến sản xuất nông nghiệp nội địa không đủ đáp ứng nhu cầu lương thực."
    },
    {
      id: 51,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Tại sao các nước Tây Nam Á tăng cường thu hút vốn FDI vào ngành công nghệ cao và năng lượng tái tạo?",
      options: {
        A: "Hướng tới phát triển bền vững.",
        B: "Thay thế hoàn toàn nông nghiệp.",
        C: "Cắt giảm quy mô xuất khẩu.",
        D: "Ngừng khai thác khoáng sản."
      },
      correct: "A",
      explanation: "Để giảm sự phụ thuộc vào tài nguyên dầu mỏ hữu hạn và thích ứng với xu thế kinh tế xanh, các nước Tây Nam Á đa dạng hóa kinh tế hướng tới phát triển bền vững."
    },
    {
      id: 52,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Bài học kinh nghiệm quan trọng nhất mà các nước đang phát triển có thể học hỏi từ mô hình nông nghiệp công nghệ cao của I-xra-en là gì?",
      options: {
        A: "Coi khoa học công nghệ và đổi mới sáng tạo là động lực then chốt vượt khó khăn tự nhiên.",
        B: "Mở rộng tối đa diện tích đất canh tác bằng mọi giá bất chấp điều kiện địa hình.",
        C: "Chỉ tập trung sản xuất các loại cây lương thực truyền thống phục vụ nội địa.",
        D: "Lựa chọn mô hình chăn nuôi du mục quy mô lớn trên các vùng sơn nguyên khô hạn."
      },
      correct: "A",
      explanation: "I-xra-en đã khắc phục điều kiện tự nhiên khắc nghiệt bằng công nghệ tưới nhỏ giọt, giống cây trồng biến đổi và tự động hóa, khẳng định vai trò quyết định của khoa học công nghệ."
    },
    {
      id: 53,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Đối với Việt Nam - quốc gia nhập khẩu dầu khí, sự biến động địa chính trị ở Tây Nam Á đòi hỏi chiến lược ứng phó nào?",
      options: {
        A: "Đa dạng hóa nguồn cung năng lượng, tăng cường dự trữ và phát triển năng lượng tái tạo.",
        B: "Dừng hoàn toàn việc nhập khẩu nhiên liệu hóa thạch và chuyển ngay sang dùng điện gió.",
        C: "Chỉ tập trung nhập khẩu dầu khí từ một quốc gia duy nhất ở Tây Nam Á để hưởng ưu đãi.",
        D: "Giảm bớt sản xuất công nghiệp để hạn chế tối đa nhu cầu sử dụng xăng dầu trong nước."
      },
      correct: "A",
      explanation: "Đa dạng hóa đối tác cung cấp, chủ động dự trữ chiến lược và đẩy mạnh năng lượng tái tạo giúp đảm bảo an ninh năng lượng trước biến động toàn cầu."
    },
    {
      id: 54,
      topic: "KHU VỰC TÂY NAM Á",
      question: "Khi thị trường thế giới chuyển sang sử dụng xe điện, tác động tiêu cực lâu dài nhất đối với các quốc gia Tây Nam Á là gì?",
      options: {
        A: "Suy giảm nhu cầu xăng dầu.",
        B: "Tăng nhanh chi phí vận tải.",
        C: "Thiếu hụt nguồn năng lượng.",
        D: "Ô nhiễm môi trường đất đai."
      },
      correct: "A",
      explanation: "Sự phổ biến của xe điện và năng lượng sạch sẽ làm giảm nhu cầu tiêu thụ xăng dầu toàn cầu, ảnh hưởng trực tiếp đến nguồn thu xuất khẩu chủ lực của Tây Nam Á."
    }
  ],

  // ==================== PHẦN II: 7 CÂU ĐÚNG / SAI ====================
  part2: [
    {
      id: 1,
      topic: "Liên minh châu Âu (EU)",
      context: "Liên minh châu Âu (EU) là một liên kết kinh tế khu vực thành công hàng đầu thế giới, bắt đầu từ Cộng đồng Than và Thép châu Âu (1951), phát triển thành Cộng đồng Kinh tế châu Âu (1957) và chính thức mang tên Liên minh châu Âu theo Hiệp ước Ma-xtrích (1993). Đến năm 2021, EU gồm 27 quốc gia thành viên với trụ sở chính tại Bơ-rúc-xen (Bỉ).",
      subQuestions: {
        a: {
          text: "Hiệp ước Ma-xtrích có hiệu lực năm 1993 chính thức thành lập tên gọi Liên minh châu Âu (EU).",
          correct: true,
          explanation: "Hiệp ước Ma-xtrích có hiệu lực năm 1993 đã đổi tên Cộng đồng châu Âu thành Liên minh châu Âu (EU)."
        },
        b: {
          text: "Tiền thân đầu tiên của EU là Cộng đồng Kinh tế châu Âu thành lập vào năm 1951.",
          correct: false,
          explanation: "Tiền thân đầu tiên năm 1951 là Cộng đồng Than và Thép châu Âu; Cộng đồng Kinh tế châu Âu thành lập năm 1957."
        },
        c: {
          text: "EU được hình thành và phát triển thông qua quá trình liên kết, hợp tác giữa các quốc gia châu Âu.",
          correct: true,
          explanation: "EU phát triển từng bước từ hợp tác ngành kinh tế (than, thép) tiến tới liên kết toàn diện về kinh tế, tiền tệ và chính trị."
        },
        d: {
          text: "Bỉ được chọn làm nơi đặt trụ sở chính của EU vì đây là quốc gia có diện tích lớn nhất trong Liên minh.",
          correct: false,
          explanation: "Bỉ có vị trí trung tâm Tây Âu và hạ tầng thuận lợi, không phải là quốc gia có diện tích lớn nhất EU (Pháp là nước có diện tích lớn nhất EU)."
        }
      }
    },
    {
      id: 2,
      topic: "Hợp tác công nghiệp EU (Airbus)",
      context: "Máy bay Airbus là biểu tượng hợp tác thành công của EU. Các linh kiện được sản xuất tại Đức, Pháp, Anh, Tây Ban Nha; cánh máy bay làm tại Anh, thân máy bay làm tại Đức, đuôi máy bay làm tại Tây Ban Nha và công đoạn lắp ráp hoàn thiện diễn ra tại Pa-ri (Pháp).",
      subQuestions: {
        a: {
          text: "Airbus là biểu tượng cho sự hợp tác trong sản xuất công nghiệp của EU.",
          correct: true,
          explanation: "Thông tin nêu rõ máy bay Airbus là biểu tượng hợp tác thành công trong sản xuất công nghiệp của EU."
        },
        b: {
          text: "Cánh máy bay Airbus được sản xuất tại Đức.",
          correct: false,
          explanation: "Theo thông tin, cánh máy bay được sản xuất tại Anh, còn thân máy bay làm tại Đức."
        },
        c: {
          text: "Sự hợp tác sản xuất giúp nâng cao sức cạnh tranh của Airbus với đối thủ toàn cầu Boeing.",
          correct: true,
          explanation: "Liên kết và chuyên môn hóa giữa nhiều quốc gia giúp tận dụng thế mạnh công nghệ, vốn và thị trường để cạnh tranh hiệu quả trên toàn cầu."
        },
        d: {
          text: "Việc sản xuất linh kiện ở nhiều nước thể hiện sự chia rẽ và thiếu thống nhất của EU.",
          correct: false,
          explanation: "Ngược lại, đây là minh chứng cho sự phân công lao động, chuyên môn hóa và hợp tác chặt chẽ trong nội khối EU."
        }
      }
    },
    {
      id: 3,
      topic: "Dân số khu vực Đông Nam Á",
      context: "Đông Nam Á là khu vực đông dân. Hiện nay, số dân ở Đông Nam Á vẫn tiếp tục tăng nhanh. Đến năm 2021, dân số khu vực đạt khoảng 620 triệu người, tỉ lệ gia tăng dân số là 1,5%. Có nhiều nhân tố tác động đến sự gia tăng dân số ở Đông Nam Á, trong đó có sự khác biệt về trình độ phát triển kinh tế – xã hội giữa các quốc gia. Dân cư phân bố không đều. Đây là nơi đa dạng về dân tộc, ngôn ngữ và tôn giáo.",
      subQuestions: {
        a: {
          text: "Đông Nam Á là khu vực đa dạng về văn hóa, dân tộc và tôn giáo.",
          correct: true,
          explanation: "Đông Nam Á là nơi giao thoa nhiều nền văn hóa, với hàng trăm dân tộc, ngôn ngữ và nhiều tôn giáo lớn cùng tồn tại."
        },
        b: {
          text: "Mật độ dân số ở vùng đồi núi cao hơn nhiều so với vùng đồng bằng châu thổ.",
          correct: false,
          explanation: "Dân cư Đông Nam Á tập trung đông đúc ở các đồng bằng châu thổ màu mỡ và vùng ven biển, thưa thớt hơn ở vùng đồi núi."
        },
        c: {
          text: "Gia tăng cơ học là nguyên nhân chính làm dân số Đông Nam Á tăng nhanh.",
          correct: false,
          explanation: "Gia tăng dân số tự nhiên mới là nguyên nhân chính làm quy mô dân số Đông Nam Á tăng lên."
        },
        d: {
          text: "Điều kiện tự nhiên, môi trường sống, phong tục tập quán, y tế, giáo dục đều có tác động đến sự gia tăng dân số mỗi quốc gia.",
          correct: true,
          explanation: "Quy mô và tốc độ tăng dân số chịu ảnh hưởng tổng hợp của điều kiện tự nhiên, kinh tế - xã hội, y tế, giáo dục và văn hóa."
        }
      }
    },
    {
      id: 4,
      topic: "Ngành dịch vụ khu vực Đông Nam Á",
      context: "Dịch vụ khu vực Đông Nam Á có vai trò quan trọng trong việc thúc đẩy nhanh các hoạt động kinh tế, nâng cao chất lượng cuộc sống của người dân và bảo vệ môi trường. Ngành này phát triển với tốc độ khá nhanh, tỉ trọng đóng góp ngày càng cao trong cơ cấu GDP của khu vực (năm 2020 là 49,7%). Cơ cấu ngành dịch vụ ngày càng đa dạng. Hiện nay, nhiều nước đã đầu tư cơ sở hạ tầng, mở rộng quy mô, ứng dụng công nghệ tiên tiến để nâng cao chất lượng dịch vụ.",
      subQuestions: {
        a: {
          text: "Cơ sở hạ tầng dịch vụ các nước Đông Nam Á phát triển tốp đầu thế giới.",
          correct: false,
          explanation: "Nhiều nước trong khu vực vẫn đang trong quá trình đầu tư, nâng cấp cơ sở hạ tầng; chỉ một số ít trung tâm (như Xin-ga-po) đạt trình độ hàng đầu thế giới."
        },
        b: {
          text: "Dịch vụ đóng vai trò then chốt đối với sự phát triển kinh tế của tất cả các quốc gia trong khu vực Đông Nam Á.",
          correct: false,
          explanation: "Mặc dù tỉ trọng dịch vụ cao ở khu vực, trình độ phát triển giữa các nước không đều; nhiều nước vẫn dựa nhiều vào công nghiệp hoặc nông nghiệp."
        },
        c: {
          text: "Đông Nam Á là một trong những điểm đến phổ biến của khách du lịch quốc tế.",
          correct: true,
          explanation: "Nhờ tài nguyên du lịch tự nhiên và văn hóa đặc sắc, Đông Nam Á thu hút lượng lớn khách du lịch quốc tế mỗi năm."
        },
        d: {
          text: "Một số thành phố là trung tâm dịch vụ hàng đầu của khu vực và thế giới: Xin-ga-po, Cu-a-la Lăm-pơ, Băng Cốc,…",
          correct: true,
          explanation: "Xin-ga-po, Cu-a-la Lăm-pơ và Băng Cốc là những trung tâm tài chính, thương mại, hàng không và du lịch lớn của khu vực và thế giới."
        }
      }
    },
    {
      id: 5,
      topic: "Vai trò của Việt Nam trong ASEAN",
      context: "Việt Nam có vai trò quan trọng trong việc thúc đẩy sự phát triển kinh tế, văn hóa, xã hội và giải quyết các vấn đề của khu vực, như tham gia vào quá trình hình thành các liên kết kinh tế, quảng bá hình ảnh du lịch ASEAN như một điểm đến chung, thúc đẩy giáo dục về biến đổi khí hậu,…",
      subQuestions: {
        a: {
          text: "Việt Nam là thành viên chính thức của ASEAN năm 1995.",
          correct: true,
          explanation: "Việt Nam chính thức gia nhập ASEAN ngày 28/7/1995."
        },
        b: {
          text: "Việt Nam chỉ tham gia hợp tác với ASEAN trong lĩnh vực kinh tế.",
          correct: false,
          explanation: "Việt Nam hợp tác toàn diện trên cả 3 trụ cột của Cộng đồng ASEAN: Chính trị - An ninh, Kinh tế và Văn hóa - Xã hội."
        },
        c: {
          text: "Việt Nam cần hoàn thiện cơ sở hạ tầng, nâng cao chất lượng nhân lực, chất lượng sản phẩm để có thể nâng cao vị trí trong ASEAN.",
          correct: true,
          explanation: "Nâng cao hạ tầng, nguồn nhân lực và năng lực cạnh tranh hàng hóa là giải pháp thiết yếu để Việt Nam gia tăng vị thế trong khu vực."
        },
        d: {
          text: "Là thành viên của ASEAN, Việt Nam sẽ có cơ hội tăng cường thu hút FDI cũng như mở rộng cơ hội đầu tư sang các nước ASEAN.",
          correct: true,
          explanation: "Tham gia Cộng đồng Kinh tế ASEAN giúp mở rộng thị trường, thuận lợi hóa thương mại và thu hút đầu tư hai chiều."
        }
      }
    },
    {
      id: 6,
      topic: "Kinh tế khu vực Tây Nam Á",
      context: "Trong cơ cấu kinh tế các nước Tây Nam Á, chiếm tỉ trọng cao nhất là khu vực dịch vụ, công nghiệp và xây dựng. Đây là những ngành có điều kiện để phát triển. Khu vực nông nghiệp chiếm tỉ trọng thấp. Ở một số quốc gia có nền nông nghiệp tiên tiến, sản xuất nông nghiệp được phát triển theo hướng nông nghiệp công nghệ cao.",
      subQuestions: {
        a: {
          text: "Sản xuất nông nghiệp khu vực Tây Nam Á tương đối khó khăn do khí hậu khô hạn, diện tích đất canh tác ít.",
          correct: true,
          explanation: "Khí hậu khô hạn và địa hình nhiều hoang mạc, núi cao khiến diện tích đất nông nghiệp hạn chế và thiếu nước tưới."
        },
        b: {
          text: "Công nghiệp khai thác, chế biến và xuất khẩu dầu mỏ là động lực chính cho sự phát triển kinh tế.",
          correct: true,
          explanation: "Dầu mỏ và khí tự nhiên mang lại nguồn thu ngoại tệ chủ yếu và thúc đẩy công nghiệp, dịch vụ ở nhiều nước Tây Nam Á."
        },
        c: {
          text: "Hoạt động giao thông vận tải đường biển của khu vực Tây Nam Á chưa phát triển và ít nhộn nhịp.",
          correct: false,
          explanation: "Tây Nam Á nằm trên tuyến hàng hải quốc tế nhộn nhịp bậc nhất thế giới qua kênh đào Xuy-ê, Biển Đỏ và vịnh Péc-xích."
        },
        d: {
          text: "Ô-man được xem là trung tâm thương mại, du lịch hàng đầu khu vực và thế giới.",
          correct: false,
          explanation: "Trung tâm thương mại, tài chính và du lịch hàng đầu khu vực và thế giới ở Tây Nam Á là Đu-bai (Các Tiểu vương quốc Ả-rập Thống nhất - UAE), không phải Ô-man."
        }
      }
    },
    {
      id: 7,
      topic: "Văn hóa, tôn giáo và địa chính trị Tây Nam Á",
      context: "Tây Nam Á là nơi khởi nguồn của nhiều tôn giáo chính đó là Do Thái giáo, Ki-tô giáo và Hồi giáo. Hồi giáo là tôn giáo phổ biến trên toàn khu vực. Tây Nam Á là nơi xuất hiện nhiều nền văn minh cổ đại, cũng là nơi có nhiều di sản vật thể và phi vật thể nổi tiếng thế giới được UNESCO công nhận như: thành cổ Pê-tra (Gioóc-đa-ni), thành cổ Shi-men (Y-ê-men), thành phố di sản Sa-ma-ra (I-rắc). Khu vực có nhiều lễ hội, phong tục tập quán đặc sắc, đây là điều kiện thuận lợi để phát triển du lịch.",
      subQuestions: {
        a: {
          text: "Khu vực Tây Nam Á có nhiều quốc gia có nền văn minh cổ đại.",
          correct: true,
          explanation: "Tây Nam Á là cái nôi của nhiều nền văn minh cổ đại rực rỡ như văn minh Lưỡng Hà, Ba Tư..."
        },
        b: {
          text: "Phật giáo phổ biến trên toàn khu vực là cơ sở để hình thành những nét tương đồng về văn hóa và sinh hoạt của cư dân.",
          correct: false,
          explanation: "Theo đoạn thông tin, Hồi giáo mới là tôn giáo phổ biến trên toàn khu vực Tây Nam Á."
        },
        c: {
          text: "Vườn treo Ba-bi-lon là một trong Bảy kỳ quan thế giới cổ đại.",
          correct: true,
          explanation: "Vườn treo Ba-bi-lon (thuộc nền văn minh Lưỡng Hà ở Tây Nam Á) là một trong Bảy kỳ quan của thế giới cổ đại."
        },
        d: {
          text: "Tây Nam Á là điểm nóng của thế giới, nguyên nhân chính là do chiếm khoảng 50% trữ lượng dầu mỏ trên thế giới.",
          correct: true,
          explanation: "Nguồn tài nguyên dầu mỏ khổng lồ cùng vị trí chiến lược và mâu thuẫn sắc tộc, tôn giáo khiến Tây Nam Á thường xuyên xảy ra cạnh tranh, xung đột."
        }
      }
    }
  ],

  // ==================== PHẦN III: 6 CÂU TRẢ LỜI NGẮN ====================
  part3: [
    {
      id: 1,
      topic: "Mật độ dân số EU",
      question: "Tính mật độ dân số của EU năm 2021 biết dân số là 447,1 triệu người và diện tích là 4,233 triệu km²? (Làm tròn kết quả đến hàng đơn vị của người/km²)",
      answer: "106",
      acceptable: ["105,6", "105.6", "106"],
      unit: "người/km²",
      explanation: "Mật độ dân số = Dân số / Diện tích = 447,1 / 4,233 ≈ 105,62 người/km².<br>Làm tròn đến hàng đơn vị: 106 người/km²."
    },
    {
      id: 2,
      topic: "GDP bình quân đầu người EU",
      question: "Tính GDP bình quân trên người của EU năm 2021 biết số dân là 447,1 triệu người và GDP là 17,2 nghìn tỉ USD? (Làm tròn kết quả đến hàng đơn vị của nghìn USD/người)",
      answer: "38",
      acceptable: ["38", "38,5", "38.5", "38,47", "38.47"],
      unit: "nghìn USD/người",
      explanation: "Đổi 17,2 nghìn tỉ USD = 17 200 tỉ USD.<br>GDP bình quân đầu người = 17 200 / 447,1 ≈ 38,47 nghìn USD/người.<br>Làm tròn đến hàng đơn vị: 38 nghìn USD/người."
    },
    {
      id: 3,
      topic: "Cán cân xuất nhập khẩu EU",
      question: "Tính cán cân xuất nhập khẩu của EU năm 2021 biết giá trị xuất khẩu là 8670,6 tỉ USD, giá trị nhập khẩu là 8016,6 tỉ USD? (Làm tròn kết quả đến hàng đơn vị của tỉ USD)",
      answer: "654",
      unit: "tỉ USD",
      explanation: "Cán cân xuất nhập khẩu = Xuất khẩu - Nhập khẩu = 8670,6 - 8016,6 = 654 tỉ USD."
    },
    {
      id: 4,
      topic: "Trị giá xuất khẩu EU",
      question: "Biết tổng trị giá xuất nhập khẩu của EU năm 2021 là 16 687,2 tỉ USD, trong đó trị giá xuất khẩu so với trị giá nhập khẩu là 108%. Tính trị giá xuất khẩu của EU năm 2021 (làm tròn kết quả đến hàng đơn vị của tỉ USD)",
      answer: "8665",
      unit: "tỉ USD",
      explanation: "Vì xuất khẩu bằng 108% nhập khẩu nên:<br>Xuất khẩu = 16 687,2 × 108 / (100 + 108) = 16 687,2 × 108 / 208 ≈ 8664,51 tỉ USD.<br>Làm tròn đến hàng đơn vị: 8665 tỉ USD."
    },
    {
      id: 5,
      topic: "Tỉ trọng xuất khẩu EU",
      question: `Cho bảng số liệu:<br>
      <div class="my-3 overflow-x-auto">
        <div class="text-center font-bold uppercase text-sm mb-1">
          TRỊ GIÁ XUẤT KHẨU HÀNG HÓA VÀ DỊCH VỤ CỦA THẾ GIỚI VÀ MỘT SỐ QUỐC GIA, KHU VỰC NĂM 2013 VÀ 2022
        </div>
        <div class="text-right italic text-xs text-slate-400 mb-1">(Đơn vị: Tỉ USD)</div>
        <table class="w-full border-collapse border border-slate-600 text-center text-sm">
          <thead>
            <tr class="bg-slate-800/80 font-semibold">
              <th class="border border-slate-600 px-3 py-2">Năm</th>
              <th class="border border-slate-600 px-3 py-2">2013</th>
              <th class="border border-slate-600 px-3 py-2">2022</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-slate-600 px-3 py-1.5 font-medium">EU</td>
              <td class="border border-slate-600 px-3 py-1.5">7312,6</td>
              <td class="border border-slate-600 px-3 py-1.5">6859,0</td>
            </tr>
            <tr>
              <td class="border border-slate-600 px-3 py-1.5 font-medium">Thế giới</td>
              <td class="border border-slate-600 px-3 py-1.5">37928,7</td>
              <td class="border border-slate-600 px-3 py-1.5">41773,0</td>
            </tr>
          </tbody>
        </table>
        <div class="text-right italic text-xs text-slate-400 mt-1">(Nguồn: WB, năm 2022)</div>
      </div>
      Căn cứ vào bảng số liệu, cho biết tỉ trọng giá trị xuất khẩu của EU năm 2022 giảm bao nhiêu so với năm 2013 (làm tròn kết quả đến số thập phân thứ nhất của %)`,
      answer: "2,9",
      acceptable: ["2,9", "2.9"],
      unit: "%",
      explanation: "Tỉ trọng xuất khẩu của EU năm 2013: (7312,6 / 37928,7) × 100 ≈ 19,28%<br>Tỉ trọng xuất khẩu của EU năm 2022: (6859,0 / 41773,0) × 100 ≈ 16,42%<br>Tỉ trọng năm 2022 giảm so với năm 2013: 19,28% - 16,42% = 2,86% ==> Làm tròn đến số thập phân thứ nhất: 2,9%."
    },
    {
      id: 6,
      topic: "Tỉ lệ gia tăng tự nhiên Đông Nam Á",
      question: `Cho bảng số liệu:<br>
      <div class="my-3 overflow-x-auto">
        <div class="text-center font-bold uppercase text-sm mb-1">
          TỈ LỆ SINH VÀ TỈ LỆ TỬ CỦA MỘT SỐ QUỐC GIA ĐÔNG NAM Á NĂM 2022
        </div>
        <div class="text-right italic text-xs text-slate-400 mb-1">(Đơn vị: ‰)</div>
        <table class="w-full border-collapse border border-slate-600 text-center text-sm">
          <thead>
            <tr class="bg-slate-800/80 font-semibold">
              <th class="border border-slate-600 px-3 py-2">Quốc gia</th>
              <th class="border border-slate-600 px-3 py-2">Thái Lan</th>
              <th class="border border-slate-600 px-3 py-2">Việt Nam</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="border border-slate-600 px-3 py-1.5 font-medium">Tỉ lệ sinh</td>
              <td class="border border-slate-600 px-3 py-1.5">10</td>
              <td class="border border-slate-600 px-3 py-1.5">15</td>
            </tr>
            <tr>
              <td class="border border-slate-600 px-3 py-1.5 font-medium">Tỉ lệ tử</td>
              <td class="border border-slate-600 px-3 py-1.5">8</td>
              <td class="border border-slate-600 px-3 py-1.5">6</td>
            </tr>
          </tbody>
        </table>
        <div class="text-right italic text-xs text-slate-400 mt-1">(Nguồn: Niên giám thống kê ASEAN 2023)</div>
      </div>
      Căn cứ vào bảng số liệu, cho biết tỉ lệ gia tăng tự nhiên của Việt Nam cao hơn Thái Lan bao nhiêu %? (lấy 01 số thập phân sau dấu phẩy).`,
      answer: "0,7",
      acceptable: ["0,7", "0.7"],
      unit: "%",
      explanation: "Tỉ lệ gia tăng tự nhiên = Tỉ lệ sinh - Tỉ lệ tử<br>- Thái Lan: 10 - 8 = 2‰<br>- Việt Nam: 15 - 6 = 9‰<br>Việt Nam cao hơn Thái Lan: 9 - 2 = 7‰ = 0,7%."
    },
    {
  id: 7,
  topic: "Tốc độ tăng trưởng dân số và sản lượng lương thực",
  question: `Cho bảng số liệu:<br>
  <div class="my-3 overflow-x-auto">
    <div class="text-center font-bold uppercase text-sm mb-1">
      TỔNG SỐ DÂN, SẢN LƯỢNG LƯƠNG THỰC CỦA NƯỚC TA, GIAI ĐOẠN 2010-2020
    </div>
    <table class="w-full border-collapse border border-gray-400 text-sm text-center">
      <thead>
        <tr class="bg-gray-100">
          <th class="border border-gray-400 px-2 py-1">Năm</th>
          <th class="border border-gray-400 px-2 py-1">2010</th>
          <th class="border border-gray-400 px-2 py-1">2015</th>
          <th class="border border-gray-400 px-2 py-1">2019</th>
          <th class="border border-gray-400 px-2 py-1">2020</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="border border-gray-400 px-2 py-1 text-left">Tổng dân số <em>(nghìn người)</em></td>
          <td class="border border-gray-400 px-2 py-1">86 497,2</td>
          <td class="border border-gray-400 px-2 py-1">91 713,4</td>
          <td class="border border-gray-400 px-2 py-1">96 484,1</td>
          <td class="border border-gray-400 px-2 py-1">97 582,7</td>
        </tr>
        <tr>
          <td class="border border-gray-400 px-2 py-1 text-left">Sản lượng lương thực <em>(nghìn tấn)</em></td>
          <td class="border border-gray-400 px-2 py-1">44 632,2</td>
          <td class="border border-gray-400 px-2 py-1">50 379,5</td>
          <td class="border border-gray-400 px-2 py-1">48 230,9</td>
          <td class="border border-gray-400 px-2 py-1">47 321,0</td>
        </tr>
      </tbody>
    </table>
    <div class="italic text-xs mt-1">(Nguồn: Niên giám thống kê Việt Nam 2021)</div>
  </div>
  Căn cứ vào bảng số liệu trên cho biết tốc độ tăng trưởng của dân số cao hơn tốc độ tăng trưởng của sản lượng lương thực bao nhiêu? (Làm tròn kết quả đến số thập phân thứ nhất của %).`,
  answer: "6,8",
  explanation: `<strong>Công thức:</strong><br>
  <span class="text-red-600">Tốc độ tăng trưởng = ((Năm cuối) / (Năm đầu)) × 100</span><br><br>
  <strong>Bước 1: Tính tốc độ tăng trưởng dân số</strong><br>
  ((97 582,7) / (86 497,2)) × 100 = 112,8%<br><br>
  <strong>Bước 2: Tính tốc độ tăng trưởng sản lượng lương thực</strong><br>
  ((47 321,0) / (44 632,2)) × 100 = 106,0%<br><br>
  <strong>Bước 3: Tính mức chênh lệch</strong><br>
  ==> 112,8 - 106,0 = 6,8%<br><br>
  <strong>Đáp án: 6,8%.</strong>`
},
{
  id: 8,
  topic: "Tỉ lệ dân số trong độ tuổi lao động",
  question: `Cho biết năm 2019, dân số Việt Nam là 96 208 984 người, số người trong độ tuổi dưới 15 là 23 371 882 người, số người trong độ tuổi từ 60 tuổi trở lên là 11 408 685 người. Tính tỉ lệ dân số trong độ tuổi lao động của Việt Nam năm 2019 (làm tròn kết quả đến hàng đơn vị của %).`,
  answer: "64",
  explanation: `<strong>Bước 1: Tính số dân trong độ tuổi lao động</strong><br>
  96 208 984 - 23 371 882 - 11 408 685 = 61 428 417 (người)<br><br>
  <strong>Bước 2: Tính tỉ lệ dân số trong độ tuổi lao động</strong><br>
  ((61 428 417) / (96 208 984)) × 100 = 63,8%<br><br>
  Làm tròn đến hàng đơn vị:<br><br>
  <strong>Đáp án: 64%.</strong>`
},
{
  id: 9,
  topic: "Tỉ trọng GDP khu vực Tây Nam Á",
  question: `Năm 2020, tổng sản phẩm trong nước (theo giá hiện hành) của thế giới 84 906,8 tỉ USD, khu vực Tây Nam Á là 3184,2 tỉ USD. Tính tỉ trọng tổng sản phẩm trong nước của khu vực Tây Nam Á so với thế giới năm 2020. (làm tròn kết quả đến số thập phân thứ hai của %)`,
  answer: "3,75",
  explanation: `Tỉ trọng = ((GDP khu vực) / (GDP thế giới)) × 100<br><br>
  ==> (3184,2) / (84906,8) × 100 = 3,75%<br><br>
  <strong>Đáp án: 3,75%.</strong>`
},
{
  id: 10,
  topic: "Trị giá khu vực dịch vụ Tây Nam Á",
  question: `Năm 2020, tổng sản phẩm trong nước (theo giá hiện hành) của khu vực Tây Nam Á là 3184,2 tỉ USD. Khu vực dịch vụ chiếm 57,2%. Tính trị giá khu vực dịch vụ năm 2020. (làm tròn kết quả đến hàng đơn vị của tỉ USD)`,
  answer: "1821",
  explanation: `==> ((3184,2) × (57,2)) : 100 = 1821,36 (tỉ USD)<br><br>
  Làm tròn đến hàng đơn vị:<br><br>
  <strong>Đáp án: 1821.</strong>`
},
{
  id: 11,
  topic: "Tỉ trọng GDP Tây Nam Á so với thế giới",
  question: `Cho bảng số liệu:<br>
  <div class="my-3 overflow-x-auto">
    <div class="text-center font-bold uppercase text-sm mb-1">
      GDP THEO GIÁ HIỆN HÀNH CỦA KHU VỰC TÂY NAM Á VÀ THẾ GIỚI GIAI ĐOẠN 2000 – 2020
    </div>
    <table class="w-full border-collapse border border-gray-400 text-sm text-center">
      <thead>
        <tr class="bg-gray-100">
          <th class="border border-gray-400 px-2 py-1">Năm</th>
          <th class="border border-gray-400 px-2 py-1">2000</th>
          <th class="border border-gray-400 px-2 py-1">2010</th>
          <th class="border border-gray-400 px-2 py-1">2019</th>
          <th class="border border-gray-400 px-2 py-1">2020</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="border border-gray-400 px-2 py-1 text-left">Tây Nam Á</td>
          <td class="border border-gray-400 px-2 py-1">1 083,1</td>
          <td class="border border-gray-400 px-2 py-1">3 260,9</td>
          <td class="border border-gray-400 px-2 py-1">3 602,9</td>
          <td class="border border-gray-400 px-2 py-1">3 184,2</td>
        </tr>
        <tr>
          <td class="border border-gray-400 px-2 py-1 text-left">Thế giới</td>
          <td class="border border-gray-400 px-2 py-1">33 830,9</td>
          <td class="border border-gray-400 px-2 py-1">66 596,1</td>
          <td class="border border-gray-400 px-2 py-1">87 652,9</td>
          <td class="border border-gray-400 px-2 py-1">84 906,8</td>
        </tr>
      </tbody>
    </table>
    <div class="italic text-xs mt-1 text-right">(Nguồn: Ngân hàng Thế giới, 2022; năm 2020 không bao gồm Xi-ri)</div>
  </div>
  Dựa vào bảng số liệu trên tính tỉ trọng GDP của khu vực Tây Nam Á so với thế giới năm 2010. (Làm tròn kết quả đến số thập phân thứ nhất của %)`,
  answer: "4,9",
  explanation: `==> ((3260,9) / (66596,1)) × 100 = 4,896...%<br><br>
  Làm tròn đến số thập phân thứ nhất:<br><br>
  <strong>Đáp án: 4,9%.</strong>`
},
{
  id: 12,
  topic: "Số dân nông thôn khu vực Tây Nam Á",
  question: `Dân số năm 2020 của khu vực Tây Nam Á là 402,5 triệu người. Tỉ lệ dân thành thị là 72%. Tính số dân nông thôn của khu vực Tây Nam Á năm 2020. (làm tròn kết quả đến hàng đơn vị của triệu người)`,
  answer: "113",
  explanation: `<strong>Bước 1: Tính tỉ lệ dân nông thôn</strong><br>
  100% - 72% = 28%<br><br>
  <strong>Bước 2: Tính số dân nông thôn</strong><br>
  ((402,5) × (28)) : 100 = 112,7 (triệu người)<br><br>
  Làm tròn đến hàng đơn vị:<br><br>
  <strong>Đáp án: 113.</strong>`
},
{
  id: 13,
  topic: "Kim ngạch xuất khẩu phi dầu thô Ả-rập Xê-út",
  question: `Năm 2015, kim ngạch xuất khẩu dầu thô của quốc gia Ả-rập-xê-út đạt 120 tỉ USD. Đến năm 2021, nhờ đa dạng hóa kinh tế, tổng kim ngạch xuất khẩu đạt 210 tỉ USD, trong đó dầu thô chiếm 45%. Tính kim ngạch xuất khẩu phi dầu thô của quốc gia Ả-rập-xê-út năm 2021 (tỉ USD). (Làm tròn đến 1 chữ số thập phân)`,
  answer: "115,5",
  explanation: `<strong>Bước 1: Tính tỉ trọng xuất khẩu phi dầu thô</strong><br>
  100% - 45% = 55%<br><br>
  <strong>Bước 2: Tính kim ngạch xuất khẩu phi dầu thô</strong><br>
  210 × 55 : 100 = 115,5 (tỉ USD)<br><br>
  <strong>Đáp án: 115,5.</strong>`
},
{
  id: 14,
  topic: "Sản lượng khai thác dầu mỏ toàn thế giới",
  question: `Năm 2020, tổng sản lượng khai thác dầu mỏ của khu vực Tây Nam Á đạt khoảng 25,0 triệu thùng/ngày, chiếm 30% tổng sản lượng khai thác toàn cầu. Tính tổng sản lượng khai thác dầu mỏ của toàn thế giới (triệu thùng/ngày). (Làm tròn đến 1 chữ số thập phân)`,
  answer: "83,3",
  explanation: `==> ((25,0) : (30)) × 100 = 83,3 (triệu thùng/ngày)<br><br>
  <strong>Đáp án: 83,3.</strong>`
},
{
  id: 15,
  topic: "Tỉ trọng dầu thô các khu vực còn lại",
  question: `Năm 2020, tổng sản lượng khai thác dầu thô của thế giới là 88,0 triệu thùng/ngày, trong đó Tây Nam Á khai thác 26,4 triệu thùng/ngày. Hãy tính tỉ trọng sản lượng dầu thô khai thác của các khu vực còn lại trên thế giới so với toàn thế giới. (Làm tròn đến hàng đơn vị).`,
  answer: "70",
  explanation: `<strong>Bước 1: Tính sản lượng dầu thô của các khu vực còn lại</strong><br>
  88,0 - 26,4 = 61,6 (triệu thùng/ngày)<br><br>
  <strong>Bước 2: Tính tỉ trọng</strong><br>
  ((61,6) / (88,0)) × 100 = 70%<br><br>
  <strong>Đáp án: 70%.</strong>`
},
{
  id: 16,
  topic: "Tỉ lệ gia tăng dân số Tây Nam Á",
  question: `Số dân đầu năm 2020 của khu vực Tây Nam Á là 396,2 triệu người, số dân cuối năm 2020 là 402,5 triệu người. Tính tỉ lệ gia tăng dân số của Tây Nam Á năm 2020. (làm tròn kết quả đến số thập phân thứ nhất của %)`,
  answer: "1,6",
  explanation: `==> ((402,5 - 396,2) / 396,2) × 100<br>
  = ((6,3) / (396,2)) × 100 = 1,59...%<br><br>
  Làm tròn đến số thập phân thứ nhất:<br><br>
  <strong>Đáp án: 1,6%.</strong>`
},
{
  id: 17,
  topic: "Tỉ trọng nhập khẩu của Ả-rập Xê-út",
  question: `Tổng kim ngạch xuất nhập khẩu của Ả-rập Xê-út năm 2021 là 428,2 tỉ USD, trong đó xuất khẩu là 275,8 tỉ USD. Tính tỉ trọng (%) nhập khẩu trong tổng kim ngạch xuất nhập khẩu (Làm tròn đến 1 chữ số thập phân).`,
  answer: "35,6",
  explanation: `<strong>Bước 1: Tính trị giá nhập khẩu</strong><br>
  428,2 - 275,8 = 152,4 (tỉ USD)<br><br>
  <strong>Bước 2: Tính tỉ trọng nhập khẩu</strong><br>
  ((152,4) / (428,2)) × 100 = 35,59...%<br><br>
  Làm tròn đến 1 chữ số thập phân:<br><br>
  <strong>Đáp án: 35,6%.</strong>`
}
  ]
};

if (typeof window !== 'undefined') {
  window.GEOGRAPHY_DATA = GEOGRAPHY_DATA;
}
