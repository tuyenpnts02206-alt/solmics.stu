const IT_DATA = {
  meta: {
    id: "tinhoc",
    title: "ĐỀ CƯƠNG ÔN TẬP HKI MÔN TIN HỌC KHỐI 11",
    subject: "TIN HỌC 11",
    subtitle: "Ôn tập Hệ điều hành, Phần mềm, Lưu trữ & Cơ sở dữ liệu (74 câu hỏi kèm lời giải)",
    badge: "Tin Học 11 - Chuẩn GDPT 2018",
    icon: "fas fa-laptop-code",
    themeColor: "from-sky-600 to-blue-500",
    schoolYear: "Năm học 2026 - 2027",
    totalQuestions: 74,
    parts: [
      { id: 1, name: "Phần I", desc: "Câu trắc nghiệm nhiều phương án lựa chọn (66 câu)", count: 66 },
      { id: 2, name: "Phần II", desc: "Câu trắc nghiệm Đúng / Sai (8 câu - 32 ý)", count: 8 }
    ]
  },
  part1: [
            // ================= CHỦ ĐỀ 1: HỆ ĐIỀU HÀNH & PHẦN MỀM (12 CÂU) =================
            {
                id: 'P1_01',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 1',
                question: 'Khi bạn khởi động máy tính, chương trình nào được tải đầu tiên để quản lý và điều khiển phần cứng, cung cấp nền tảng cho các phần mềm ứng dụng khác hoạt động?',
                options: [
                    'Trình duyệt web',
                    'Phần mềm diệt virus',
                    'Ứng dụng văn phòng',
                    'Hệ điều hành'
                ],
                answer: 3, // D
                explanation: 'Hệ điều hành (Operating System) là phần mềm hệ thống được nạp đầu tiên khi khởi động máy tính, đóng vai trò trung gian quản lý toàn bộ tài nguyên phần cứng và tạo môi trường cho các phần mềm ứng dụng chạy.'
            },
            {
                id: 'P1_02',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 2',
                question: 'Người dùng tương tác với hệ điều hành thông qua giao diện người dùng. Loại giao diện nào cho phép người dùng sử dụng chuột và biểu tượng để thực hiện lệnh thay vì gõ dòng lệnh văn bản?',
                options: [
                    'Giao diện dòng lệnh (CLI)',
                    'Giao diện đồ họa (GUI)',
                    'Giao diện lập trình ứng dụng (API)',
                    'Giao diện phần cứng'
                ],
                answer: 1, // B
                explanation: 'GUI (Graphical User Interface - Giao diện đồ họa người dùng) sử dụng cửa sổ, biểu tượng (icon), bảng chọn (menu) và con trỏ chuột giúp thao tác trực quan, dễ dùng hơn so với CLI (Command Line Interface).'
            },
            {
                id: 'P1_03',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 3',
                question: 'Bước phát triển quan trọng của hệ điều hành máy tính cá nhân giúp phổ cập máy tính tới đông đảo người dùng phổ thông là gì?',
                options: [
                    'Cơ chế plug & play',
                    'Giao diện dễ sử dụng',
                    'Có hệ điều hành',
                    'Đáp án khác'
                ],
                answer: 1, // B
                explanation: 'Theo SGK Tin học 11 (Kết nối tri thức – Bài 1), sự ra đời của giao diện đồ họa dễ sử dụng (thay thế giao diện dòng lệnh phức tạp) là bước phát triển quan trọng giúp máy tính cá nhân trở nên thân thiện và phổ biến rộng rãi (cùng với cơ chế Plug & Play hỗ trợ kết nối thiết bị).'
            },
            {
                id: 'P1_04',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 4',
                question: 'Tính năng "Plug and Play" (PnP) mang lại lợi ích gì khi sử dụng các thiết bị ngoại vi như máy in, USB, hoặc webcam với máy tính?',
                options: [
                    'Tự động nhận diện và cài đặt trình điều khiển thiết bị ngoại vi khi kết nối',
                    'Tăng tốc độ truyền dữ liệu giữa máy tính và thiết bị ngoại vi',
                    'Giảm thiểu điện năng tiêu thụ của thiết bị ngoại vi',
                    'Tự động cập nhật firmware cho thiết bị ngoại vi'
                ],
                answer: 0, // A
                explanation: 'Cơ chế Plug and Play (Cắm là chạy) cho phép hệ điều hành tự động phát hiện thiết bị phần cứng mới kết nối và tự nạp/cài đặt trình điều khiển (driver) phù hợp mà người dùng không cần cấu hình thủ công phức tạp.'
            },
            {
                id: 'P1_05',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 5',
                question: 'Khi máy tính gặp sự cố (ví dụ: treo máy, lỗi hệ thống), hệ điều hành thường cung cấp cơ chế nào để người dùng có thể khắc phục hoặc khởi động lại hệ thống?',
                options: [
                    'Tự động gọi điện báo cho nhà sản xuất phần cứng',
                    'Cung cấp các công cụ chẩn đoán và phục hồi hệ thống, khởi động lại',
                    'Tự động gỡ bỏ các phần mềm gây ra sự cố',
                    'Yêu cầu người dùng phải cài đặt lại toàn bộ hệ điều hành'
                ],
                answer: 1, // B
                explanation: 'Hệ điều hành tích hợp sẵn các tiện ích chẩn đoán lỗi (Troubleshoot), chế độ an toàn (Safe Mode), điểm khôi phục hệ thống (System Restore) và cơ chế khởi động lại để xử lý sự cố.'
            },
            {
                id: 'P1_06',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 6',
                question: 'Hệ điều hành có vai trò quan trọng trong việc quản lý tài nguyên phần cứng. Tài nguyên nào sau đây là do hệ điều hành quản lý trực tiếp?',
                options: [
                    'Nguồn điện',
                    'Vỏ máy tính',
                    'Bàn phím và chuột (chỉ thiết bị nhập liệu)',
                    'CPU, bộ nhớ RAM, thiết bị lưu trữ và thiết bị ngoại vi'
                ],
                answer: 3, // D
                explanation: 'Hệ điều hành quản lý toàn diện các tài nguyên tính toán bên trong và bên ngoài máy tính gồm: bộ xử lý (CPU), bộ nhớ trong (RAM), bộ nhớ ngoài (ổ đĩa) và toàn bộ thiết bị ngoại vi vào/ra.'
            },
            {
                id: 'P1_07',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 7',
                question: 'Hệ điều hành Windows đã trải qua nhiều phiên bản phát triển. Phiên bản nào được xem là bước ngoặt lớn, đánh dấu sự chuyển mình sang giao diện đồ họa người dùng hiện đại và tích hợp nhiều tính năng mới?',
                options: [
                    'Windows 3.1',
                    'Windows 95',
                    'Windows XP',
                    'Windows 7'
                ],
                answer: 1, // B
                explanation: 'Windows 95 (ra mắt năm 1995) là bước ngoặt lịch sử của Microsoft với nút Start, thanh tác vụ (Taskbar), hỗ trợ Plug & Play hoàn chỉnh và tách rời sự phụ thuộc vào MS-DOS.'
            },
            {
                id: 'P1_08',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 8',
                question: 'Phiên bản Windows nào được xem là một trong những phiên bản thành công nhất của Microsoft với số người dùng rất lớn và có nâng cấp quan trọng cho bộ xử lí 64 bit?',
                options: [
                    'Windows XP',
                    'Windows 95',
                    'Windows 3.1',
                    'Windows 1.0'
                ],
                answer: 0, // A
                explanation: 'Windows XP (ra mắt năm 2001) đạt độ ổn định cực cao, giao diện thân thiện, trở thành một trong những hệ điều hành thành công nhất lịch sử và có phiên bản hỗ trợ kiến trúc 64-bit.'
            },
            {
                id: 'P1_09',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 9',
                question: 'Hệ điều hành Linux nổi tiếng với tính linh hoạt và khả năng tùy biến cao. Điều gì làm cho Linux có được tính chất này?',
                options: [
                    'Là hệ điều hành nguồn mở, cho phép người dùng tùy chỉnh mã nguồn',
                    'Chỉ sử dụng giao diện dòng lệnh, không có giao diện đồ họa',
                    'Được phát triển bởi một tập đoàn lớn với nguồn lực mạnh mẽ',
                    'Yêu cầu phần cứng máy tính phải rất mạnh mẽ'
                ],
                answer: 0, // A
                explanation: 'Linux được phát hành theo giấy phép phần mềm tự do nguồn mở (GPL), cho phép bất kỳ ai cũng có thể xem, sửa đổi, phân phối lại mã nguồn để tạo ra các bản phân phối (Ubuntu, Fedora, Mint...) phù hợp nhu cầu.'
            },
            {
                id: 'P1_10',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 10',
                question: 'LINUX có nguồn gốc từ hệ điều hành nào?',
                options: [
                    'Windows',
                    'mac OS',
                    'DOS',
                    'UNIX'
                ],
                answer: 3, // D
                explanation: 'Năm 1991, Linus Torvalds phát triển nhân Linux dựa trên kiến trúc và nguyên lý thiết kế của hệ điều hành UNIX.'
            },
            {
                id: 'P1_11',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 11',
                question: 'Chức năng kéo thả tiện lợi của hệ điều hành Windows có từ phiên bản nào?',
                options: [
                    'Phiên bản 3.1',
                    'Phiên bản 1',
                    'Phiên bản 2',
                    'Phiên bản 3.2'
                ],
                answer: 0, // A
                explanation: 'Theo lịch sử phát triển hệ điều hành Windows trong SGK Tin học 11, phiên bản Windows 3.1 (năm 1992) đã bổ sung chức năng kéo thả (drag and drop) rất tiện lợi.'
            },
            {
                id: 'P1_12',
                part: 1,
                topic: 'topic1',
                numberLabel: 'Phần I - Câu 12',
                question: 'Giao diện ban đầu của hệ điều hành máy tính cá nhân là:',
                options: [
                    'Giao diện dòng lệnh',
                    'Giao diện dòng chữ',
                    'Giao diện đồ họa',
                    'Giao diện dòng lệnh đơn'
                ],
                answer: 0, // A
                explanation: 'Các hệ điều hành máy tính cá nhân đời đầu (như MS-DOS) sử dụng giao diện dòng lệnh (CLI), yêu cầu người dùng phải nhớ và gõ chính xác các câu lệnh từ bàn phím.'
            },

            // ================= CHỦ ĐỀ 2: PHẦN CỨNG & THIẾT BỊ SỐ (15 CÂU) =================
            {
                id: 'P1_13',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 13',
                question: 'Tốc độ của CPU thường được đo bằng đơn vị nào?',
                options: [
                    'Vòng quay mỗi phút (RPM)',
                    'Gigahertz (GHz)',
                    'Gigabyte (GB)',
                    'Megabit trên giây (Mbps)'
                ],
                answer: 1, // B
                explanation: 'Tốc độ xử lý (tần số xung nhịp) của CPU được đo bằng Hertz (Hz), phổ biến hiện nay là Gigahertz (GHz) – tương đương hàng tỉ chu kỳ xung nhịp mỗi giây.'
            },
            {
                id: 'P1_14',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 14',
                question: 'Tần số xung nhịp của CPU được đo bằng GHz (Gigahertz). Đại lượng này thể hiện điều gì về khả năng xử lý của CPU?',
                options: [
                    'Dung lượng dữ liệu CPU có thể lưu trữ.',
                    'Số chu kỳ xung nhịp mà CPU thực hiện trong một giây.',
                    'Kích thước vật lý của CPU.',
                    'Điện áp hoạt động yêu cầu của CPU.'
                ],
                answer: 1, // B
                explanation: '1 GHz = 10^9 Hz (1 tỉ chu kỳ/giây). Tần số xung nhịp cho biết số chu kỳ dao động (xung nhịp) mà CPU thực hiện được trong 1 giây.'
            },
            {
                id: 'P1_15',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 15',
                question: 'Điều gì xảy ra khi bạn thực hiện thao tác "copy" một đoạn văn bản trên máy tính? Dữ liệu tạm thời được lưu trữ ở đâu trước khi bạn "paste" nó?',
                options: [
                    'Ổ đĩa cứng (HDD)',
                    'Bộ nhớ truy cập ngẫu nhiên (RAM)',
                    'Bộ nhớ chỉ đọc (ROM)',
                    'Bộ nhớ cache của CPU'
                ],
                answer: 1, // B
                explanation: 'Khi sao chép (Copy), dữ liệu được đưa vào vùng nhớ đệm Clipboard nằm trong bộ nhớ RAM để sẵn sàng dán (Paste) nhanh chóng. Nếu tắt máy, dữ liệu này sẽ mất.'
            },
            {
                id: 'P1_16',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 16',
                question: 'Loại bộ nhớ trong nào sẽ bị xóa dữ liệu khi tắt máy?',
                options: [
                    'Đĩa cứng',
                    'RAM',
                    'ROM',
                    'SSD'
                ],
                answer: 1, // B
                explanation: 'RAM (Random Access Memory) là bộ nhớ khả biến (bay hơi), chỉ lưu trữ dữ liệu tạm thời khi có nguồn điện nuôi và sẽ bị xóa sạch khi tắt máy hoặc mất điện.'
            },
            {
                id: 'P1_17',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 17',
                question: 'Để máy tính có thể hoạt động ngay sau khi bật nguồn, chương trình khởi động đầu tiên thường được lưu trữ ở đâu?',
                options: [
                    'Ổ cứng HDD',
                    'RAM',
                    'ROM',
                    'Bộ nhớ Cache'
                ],
                answer: 2, // C
                explanation: 'ROM (Read Only Memory) là bộ nhớ không mất dữ liệu khi tắt máy, dùng để lưu chương trình khởi động cơ bản (BIOS/UEFI) giúp kiểm tra phần cứng và nạp hệ điều hành khi bật nguồn.'
            },
            {
                id: 'P1_18',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 18',
                question: 'Sự khác biệt chính giữa ổ cứng SSD (Solid State Drive) và HDD (Hard Disk Drive) là gì về mặt công nghệ lưu trữ?',
                options: [
                    'SSD sử dụng bộ nhớ flash bán dẫn, trong khi HDD sử dụng đĩa từ quay.',
                    'SSD có giá thành rẻ hơn HDD.',
                    'HDD có kích thước nhỏ gọn hơn SSD.',
                    'HDD tiêu thụ ít điện năng hơn SSD.'
                ],
                answer: 0, // A
                explanation: 'SSD lưu dữ liệu trên các chip nhớ Flash bán dẫn không có bộ phận chuyển động cơ học, còn HDD lưu dữ liệu trên các phiến đĩa từ quay kết hợp đầu đọc/ghi cơ học.'
            },
            {
                id: 'P1_19',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 19',
                question: 'Ưu điểm chính của việc sử dụng ổ cứng thể rắn SSD so với ổ cứng cơ học HDD trong máy tính xách tay là gì?',
                options: [
                    'Dung lượng lưu trữ lớn hơn với chi phí thấp hơn.',
                    'Tốc độ truy cập dữ liệu nhanh hơn, độ bền cao hơn và tiêu thụ điện năng ít hơn.',
                    'Khả năng phục hồi dữ liệu tốt hơn khi bị lỗi vật lý.',
                    'Tuổi thọ sử dụng dài hơn và ít bị phân mảnh dữ liệu hơn.'
                ],
                answer: 1, // B
                explanation: 'Do không dùng đĩa quay cơ học nên SSD truy xuất dữ liệu nhanh gấp nhiều lần HDD, chống sốc tốt hơn (độ bền cao khi di chuyển laptop), không gây tiếng ồn và tiết kiệm pin hơn.'
            },
            {
                id: 'P1_20',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 20',
                question: 'Phát biểu nào sau đây là SAI?',
                options: [
                    'CPU có tốc độ càng cao thì máy tính có hiệu năng càng cao.',
                    'Dung lượng ổ cứng đo bằng GHz.',
                    'Khi tắt máy, dữ liệu trong ROM không bị mất đi.',
                    'Dung lượng RAM có ảnh hưởng tới hiệu năng của máy tính.'
                ],
                answer: 1, // B
                explanation: 'Phát biểu B SAI vì dung lượng ổ cứng được đo bằng đơn vị lưu trữ như GB (Gigabyte) hoặc TB (Terabyte), còn GHz là đơn vị đo tần số xung nhịp của CPU.'
            },
            {
                id: 'P1_21',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 21',
                question: 'Sự khác biệt cơ bản giữa máy in laser và máy in phun là gì?',
                options: [
                    'Máy in laser dùng mực lỏng, in nhanh; máy in phun dùng mực bột, in màu đẹp.',
                    'Máy in laser có độ phân giải thấp; máy in phun có độ phân giải cao hơn và in tài liệu tốt.',
                    'Máy in laser dùng mực bột, tốc độ nhanh; máy in phun dùng mực lỏng, in ảnh màu.',
                    'Máy in laser chỉ in đen trắng, kết nối HDMI; máy in phun in được màu, kết nối VGA.'
                ],
                answer: 2, // C
                explanation: 'Máy in laser dùng tia laser và mực bột (toner) nên in văn bản tốc độ cao, sắc nét; máy in phun phun các giọt mực lỏng siêu nhỏ lên giấy nên pha trộn và in ảnh màu rất đẹp.'
            },
            {
                id: 'P1_22',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 22',
                question: 'Kích thước của màn hình máy tính được đo như thế nào?',
                options: [
                    'Đo độ dài đường chéo màn hình, tính bằng inch.',
                    'Đo chu vi của màn hình, tính bằng cm.',
                    'Đo chiều ngang của màn hình, tính bằng cm.',
                    'Đo chiều dọc của màn hình, tính bằng inch.'
                ],
                answer: 0, // A
                explanation: 'Theo quy chuẩn quốc tế, kích thước màn hình (máy tính, TV, điện thoại) được đo bằng độ dài đường chéo của phần hiển thị và tính theo đơn vị inch (1 inch ≈ 2,54 cm).'
            },
            {
                id: 'P1_23',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 23',
                question: 'Tần số quét (refresh rate) của màn hình có ý nghĩa gì đối với trải nghiệm người dùng?',
                options: [
                    'Tần số quét cao thường làm màn hình tiêu thụ ít điện năng.',
                    'Tần số quét xác định số lượng màu sắc hiển thị của màn hình.',
                    'Tần số quét thấp thường làm màn hình hiển thị sáng hơn.',
                    'Tần số quét cao, hình ảnh hiển thị nhanh và mượt hơn.'
                ],
                answer: 3, // D
                explanation: 'Tần số quét (tính bằng Hz, VD: 60Hz, 120Hz, 144Hz) là số lần màn hình làm mới khung hình trong 1 giây. Tần số quét càng cao thì chuyển động hình ảnh càng mượt mà, giảm mỏi mắt.'
            },
            {
                id: 'P1_24',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 24',
                question: 'Ưu điểm chính của cổng USB so với các cổng kết nối thế hệ trước (như COM, PS/2) là gì?',
                options: [
                    'Thiết kế có kích thước lớn hơn, cổng kết nối chắc chắn và bền hơn.',
                    'Tốc độ truyền dữ liệu chậm hơn nhưng ổn định hơn.',
                    'Chỉ dành riêng để kết nối chuột và bàn phím.',
                    'Truyền dữ liệu tuần tự, đa năng, tốc độ ngày càng cải thiện nhanh.'
                ],
                answer: 3, // D
                explanation: 'USB (Universal Serial Bus) là chuẩn kết nối tuần tự đa năng, hỗ trợ cắm nóng (hot-swap), cấp nguồn điện và có tốc độ truyền dữ liệu ngày càng cao qua các thế hệ (USB 2.0, 3.0, USB4).'
            },
            {
                id: 'P1_25',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 25',
                question: 'Cổng kết nối nào có khả năng truyền đồng thời cả âm thanh và hình ảnh với tín hiệu số?',
                options: [
                    'VGA',
                    'HDMI',
                    'USB Type-C',
                    'Cổng mạng (Ethernet)'
                ],
                answer: 1, // B
                explanation: 'HDMI (High-Definition Multimedia Interface) là chuẩn giao tiếp chuyên dụng truyền tải đồng thời cả tín hiệu hình ảnh độ phân giải cao và âm thanh kỹ thuật số qua một sợi cáp duy nhất (VGA chỉ truyền hình ảnh tương tự).'
            },
            {
                id: 'P1_26',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 26',
                question: 'Độ phân giải của chuột máy tính được đo bằng đơn vị nào?',
                options: [
                    'GB (Gigabyte)',
                    'Hz (Hertz)',
                    'dpi (dots per inch)',
                    'ms (mili giây)'
                ],
                answer: 2, // C
                explanation: 'Độ nhạy/độ phân giải của chuột máy tính được đo bằng DPI (dots per inch) – số điểm ảnh mà con trỏ chuột di chuyển được trên màn hình khi bạn di chuột đi 1 inch trên mặt bàn.'
            },
            {
                id: 'P1_27',
                part: 1,
                topic: 'topic2',
                numberLabel: 'Phần I - Câu 27',
                question: 'Phát biểu nào sau đây SAI?',
                options: [
                    'Bàn phím là thiết bị thông dụng nhất để nhập dữ liệu.',
                    'Máy in là thiết bị vào thông dụng nhất.',
                    'Chuột là thiết bị vào rất phổ biến vì dễ điều khiển chính xác.',
                    'Màn hình là thiết bị ra phổ biến nhất.'
                ],
                answer: 1, // B
                explanation: 'Phát biểu B SAI vì máy in là thiết bị RA (xuất thông tin từ máy tính ra giấy), không phải thiết bị vào.'
            },

            // ================= CHỦ ĐỀ 3: LƯU TRỮ ĐÁM MÂY & AN TOÀN SỐ (16 CÂU) =================
            {
                id: 'P1_28',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 28',
                question: 'Theo hướng dẫn trong tài liệu, để tải một tệp từ máy tính lên Google Drive, bước đầu tiên cần làm là gì?',
                options: [
                    'Nháy nút phải chuột vào màn hình',
                    'Nháy chuột vào lệnh "+" ở góc trên bên trái',
                    'Vào menu "File" và chọn "Upload"',
                    'Kéo thả tệp trực tiếp vào cửa sổ'
                ],
                answer: 1, // B
                explanation: 'Theo quy trình chuẩn trong SGK Tin học 11 (Bài 9 – Giao tiếp an toàn trên Internet / Thực hành lưu trữ trực tuyến), bước 1 để tải tệp lên Google Drive là nháy chuột vào nút lệnh "+ Mới" (+ New) ở góc trên bên trái.'
            },
            {
                id: 'P1_29',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 29',
                question: 'Quyền nào sau đây là quyền cao nhất khi chia sẻ một tệp tin trên dịch vụ lưu trữ trực tuyến?',
                options: [
                    'Quyền chỉ xem',
                    'Quyền tải xuống',
                    'Quyền được nhận xét',
                    'Quyền chỉnh sửa'
                ],
                answer: 3, // D
                explanation: 'Trong 3 mức quyền chia sẻ cơ bản (Người xem - Viewer, Người nhận xét - Commenter, Người chỉnh sửa - Editor), Quyền chỉnh sửa là cao nhất vì cho phép thay đổi nội dung, xóa hoặc chia sẻ tiếp tệp.'
            },
            {
                id: 'P1_30',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 30',
                question: 'Tại sao dịch vụ lưu trữ tệp tin trên Internet còn được gọi là "lưu trữ đám mây"?',
                options: [
                    'Vì tốc độ tải lên các tệp tin thường rất nhanh, giống như bay trên mây.',
                    'Vì dữ liệu được lưu trữ phân tán trên các máy chủ và truy cập từ nhiều thiết bị.',
                    'Vì giao diện của dịch vụ lưu trữ thường có hình ảnh minh họa giống như một đám mây.',
                    'Vì dịch vụ này chỉ cho phép người dùng lưu trữ được các tệp có dung lượng nhỏ.'
                ],
                answer: 1, // B
                explanation: 'Lưu trữ đám mây (Cloud Storage) lưu trữ dữ liệu trên hệ thống máy chủ trực tuyến của nhà cung cấp, giúp người dùng truy cập, đồng bộ và chia sẻ từ mọi nơi, mọi thiết bị có kết nối Internet.'
            },
            {
                id: 'P1_31',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 31',
                question: 'Không gian lưu trữ trực tuyến được cấp cho người dùng khi đăng ký dịch vụ lưu trữ đám mây được gọi là gì?',
                options: [
                    'Ổ cứng ảo',
                    'Bộ nhớ Internet',
                    'Thư mục đám mây',
                    'Đĩa trực tuyến'
                ],
                answer: 3, // D
                explanation: 'Theo SGK Tin học 11 (Kết nối tri thức – Bài 9), không gian lưu trữ trực tuyến mà nhà cung cấp dịch vụ cấp cho mỗi tài khoản người dùng được gọi là "đĩa trực tuyến" (online drive).'
            },
            {
                id: 'P1_32',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 32',
                question: 'Dịch vụ lưu trữ và chia sẻ tệp tin trực tuyến nào được cung cấp bởi Google?',
                options: [
                    'iCloud',
                    'Dropbox',
                    'OneDrive',
                    'Google Drive'
                ],
                answer: 3, // D
                explanation: 'Google Drive thuộc Google; iCloud thuộc Apple; OneDrive thuộc Microsoft; Dropbox là dịch vụ độc lập của Dropbox Inc.'
            },
            {
                id: 'P1_33',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 33',
                question: 'Khi chia sẻ tệp cho một nhóm, tại sao cần phải nhập địa chỉ thư điện tử (email) của các thành viên?',
                options: [
                    'Đây là một bước tùy chọn, không cần phải thực hiện.',
                    'Để hệ thống thu thập thông tin về người dùng và nhóm.',
                    'Để máy tính người nhận tự động tải tệp về thiết bị.',
                    'Để hệ thống gửi thông báo và xác định quyền truy cập.'
                ],
                answer: 3, // D
                explanation: 'Địa chỉ email đóng vai trò định danh tài khoản người nhận để hệ thống gửi thông báo mời truy cập và cấp đúng quyền hạn (xem/nhận xét/chỉnh sửa) cho từng người.'
            },
            {
                id: 'P1_34',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 34',
                question: 'Hình thức lừa đảo nào cố gắng thuyết phục rằng thiết bị của nạn nhân đang gặp sự cố và yêu cầu thanh toán để khắc phục?',
                options: [
                    'Lừa đảo qua website giả mạo.',
                    'Lừa đảo thông báo tin xấu.',
                    'Lừa đảo hỗ trợ kĩ thuật.',
                    'Lừa đảo thông báo tin tốt.'
                ],
                answer: 2, // C
                explanation: 'Lừa đảo hỗ trợ kĩ thuật (Tech Support Scam) thường hiện cảnh báo giả mạo (nhiễm virus, lỗi hệ thống nghiêm trọng) và dụ nạn nhân gọi điện hoặc trả tiền mua phần mềm sửa lỗi giả.'
            },
            {
                id: 'P1_35',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 35',
                question: 'Trong lừa đảo dưới dạng thông báo tin tốt, kẻ lừa đảo thường yêu cầu nạn nhân làm gì để được nhận thưởng?',
                options: [
                    'Thanh toán một khoản phí nhỏ.',
                    'Cung cấp địa chỉ nhà.',
                    'Chia sẻ thông báo cho 10 người bạn.',
                    'Chụp ảnh căn cước công dân.'
                ],
                answer: 0, // A
                explanation: 'Kẻ lừa đảo đánh vào lòng tham bằng cách báo trúng thưởng lớn/nhận quà giá trị cao, sau đó yêu cầu nạn nhân chuyển trước một khoản "phí vận chuyển", "phí làm hồ sơ" hoặc "thuế" để chiếm đoạt.'
            },
            {
                id: 'P1_36',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 36',
                question: 'Bạn thấy một trang web bán một đôi giày hàng hiệu với giá chỉ bằng 1/10 giá thị trường. Giao diện trang web có nhiều lỗi chính tả và yêu cầu chuyển khoản trước. Bạn nên làm gì?',
                options: [
                    'Chuyển khoản ngay để không bỏ lỡ cơ hội mua hàng giá rẻ.',
                    'Chia sẻ trang web cho bạn bè để họ cùng mua hàng.',
                    'Dừng lại, kiểm tra, không gửi tiền vì có dấu hiệu lừa đảo.',
                    'Mặc cả với người bán để có giá tốt hơn trước khi đặt hàng.'
                ],
                answer: 2, // C
                explanation: 'Giá rẻ bất thường, website sai chính tả, bắt chuyển khoản trước là dấu hiệu điển hình của website thương mại điện tử giả mạo. Cần tuân thủ nguyên tắc: Dừng lại, kiểm tra và tuyệt đối không chuyển tiền.'
            },
            {
                id: 'P1_37',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 37',
                question: 'Ba nguyên tắc cơ bản để phòng tránh lừa đảo trên không gian số là gì?',
                options: [
                    'Hãy chậm lại, Kiểm tra ngay, Dừng lại, không gửi.',
                    'Tin tưởng, Trả lời ngay, Không kiểm tra.',
                    'Nhanh lên, Báo cáo ngay, Chuyển tiền.',
                    'Bỏ qua, Xóa ngay, Không nói gì.'
                ],
                answer: 0, // A
                explanation: 'Theo SGK Tin học 11 (Bài 10 – Thực hành khai thác tài nguyên trên Internet / Phòng tránh lừa đảo số), 3 nguyên tắc vàng là: 1. Hãy chậm lại; 2. Kiểm tra ngay; 3. Dừng lại, không gửi.'
            },
            {
                id: 'P1_38',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 38',
                question: 'Tại sao nguyên tắc "Hãy chậm lại" lại quan trọng trong việc phòng chống lừa đảo?',
                options: [
                    'Vì bạn cần thời gian dừng lại để tìm kiếm, xác minh thông tin về đối tượng lừa đảo và kiểm tra giao dịch.',
                    'Vì tốc độ truy cập internet hiện nay rất nhanh, khó để ngăn chặn kịp thời các hành vi lừa đảo.',
                    'Vì kẻ lừa đảo thường tạo cảm giác cấp bách, khiến nạn nhân không có thời gian suy nghĩ kĩ và sáng suốt.',
                    'Vì các giao dịch chuyển tiền trên môi trường mạng thường cần nhiều thời gian để xử lý và xác minh.'
                ],
                answer: 2, // C
                explanation: 'Kẻ gian luôn tạo áp lực thời gian ("khóa tài khoản sau 5 phút", "chỉ còn 1 suất cuối") để nạn nhân hoảng loạn và hành động theo cảm xúc. "Hãy chậm lại" giúp lấy lại bình tĩnh để nhận diện bẫy.'
            },
            {
                id: 'P1_39',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 39',
                question: 'Khi thấy một thông tin tiêu cực, chưa được kiểm chứng về một người nổi tiếng đang lan truyền trên mạng, hành động nào sau đây thể hiện bạn là một công dân số có văn hóa?',
                options: [
                    'Bình luận bằng những lời lẽ thù ghét, chỉ trích nặng nề.',
                    'Chia sẻ thông tin này ngay lập tức để mọi người cùng biết đến.',
                    'Tạo ra một phiên bản tin tức còn tiêu cực hơn để thu hút sự chú ý.',
                    'Không chia sẻ, không bình luận tiêu cực, báo cáo tin giả.'
                ],
                answer: 3, // D
                explanation: 'Ứng xử văn minh trên mạng xã hội đòi hỏi không tiếp tay lan truyền tin chưa kiểm chứng, không công kích cá nhân và chủ động báo cáo (report) nội dung sai sự thật.'
            },
            {
                id: 'P1_40',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 40',
                question: 'Quy tắc ứng xử nào trong môi trường số đòi hỏi mọi hành vi phải phù hợp với các giá trị đạo đức, văn hoá, truyền thống tốt đẹp của dân tộc?',
                options: [
                    'Quy tắc lành mạnh.',
                    'Quy tắc an toàn, bảo mật thông tin.',
                    'Quy tắc tôn trọng, tuân thủ pháp luật.',
                    'Quy tắc trách nhiệm.'
                ],
                answer: 0, // A
                explanation: 'Theo Bộ Quy tắc ứng xử trên mạng xã hội (QĐ 874/QĐ-BTTTT): "Quy tắc lành mạnh" yêu cầu hành vi ứng xử trên mạng xã hội phù hợp với các giá trị đạo đức, văn hóa, truyền thống tốt đẹp của dân tộc Việt Nam.'
            },
            {
                id: 'P1_41',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 41',
                question: 'Có 5 điều nên làm khi tham gia mạng xã hội, điều đầu tiên là:',
                options: [
                    'Chia sẻ thông tin chính thống, thông tin tích cực.',
                    'Tìm hiểu và tuân thủ các điều khoản quy định khi tham gia mạng xã hội.',
                    'Quản lí, bảo mật thông tin cá nhân, thông báo kịp thời cho cơ quan chức năng và người thân khi bị mất quyền kiểm soát.',
                    'Tuyên truyền và tham gia hướng dẫn sử dụng mạng xã hội an toàn, có văn hoá.'
                ],
                answer: 1, // B
                explanation: 'Điều đầu tiên trong "Những điều nên làm" khi tham gia mạng xã hội là tìm hiểu kỹ và tuân thủ các điều khoản hướng dẫn sử dụng của nhà cung cấp dịch vụ mạng xã hội trước khi tham gia.'
            },
            {
                id: 'P1_42',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 42',
                question: 'Kẻ lừa đảo có thể bất ngờ thông báo nạn nhân có cơ hội trúng thưởng hay nhận phiếu mua hàng trị giá cao, nhưng phải thanh toán một khoản phí để được nhận thưởng. Đây là tình huống lừa đảo nào?',
                options: [
                    'Lừa đảo dưới dạng thông báo tin xấu.',
                    'Lừa đảo dưới dạng thông báo tin tốt.',
                    'Lừa đảo hỗ trợ kĩ thuật.',
                    'Lừa đảo qua website giả mạo các trang thương mại điện tử.'
                ],
                answer: 1, // B
                explanation: 'Đây chính là hình thức "Lừa đảo dưới dạng thông báo tin tốt" (thông báo trúng thưởng, nhận quà miễn phí, thừa kế tài sản... kèm điều kiện đóng phí trước).'
            },
            {
                id: 'P1_43',
                part: 1,
                topic: 'topic3',
                numberLabel: 'Phần I - Câu 43',
                question: 'Có 4 quy tắc ứng xử trong môi trường số, quy tắc đầu tiên là:',
                options: [
                    'Quy tắc tôn trọng, tuân thủ pháp luật.',
                    'Quy tắc lành mạnh.',
                    'Quy tắc an toàn, bảo mật thông tin.',
                    'Quy tắc trách nhiệm.'
                ],
                answer: 0, // A
                explanation: '4 quy tắc ứng xử chung trên mạng xã hội theo thứ tự gồm: (1) Quy tắc tôn trọng, tuân thủ pháp luật; (2) Quy tắc lành mạnh; (3) Quy tắc an toàn, bảo mật thông tin; (4) Quy tắc trách nhiệm.'
            },

            // ================= CHỦ ĐỀ 4: CƠ SỞ DỮ LIỆU & HỆ QTCSDL (23 CÂU) =================
            {
                id: 'P1_44',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 44',
                question: 'Lợi ích chính của việc thu thập dữ liệu tự động so với nhập liệu thủ công là gì?',
                options: [
                    'Làm tăng tính thẩm mỹ và chỉ áp dụng được trong ngành điện lực.',
                    'Giảm công sức thu thập, cung cấp khối lượng dữ liệu lớn.',
                    'Chỉ áp dụng được trong ngành điện lực.',
                    'Chỉ giúp tiết kiệm giấy, tăng tính thẩm mỹ cho dữ liệu.'
                ],
                answer: 1, // B
                explanation: 'Thu thập dữ liệu tự động (qua cảm biến, máy quét mã vạch, thiết bị IoT...) giúp giảm đáng kể công sức con người, hạn chế sai sót và thu nhận được khối lượng dữ liệu lớn một cách nhanh chóng.'
            },
            {
                id: 'P1_45',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 45',
                question: 'Ví dụ nào sau đây là hình thức thu thập dữ liệu tự động được đề cập trong bài học?',
                options: [
                    'Đầu đọc mã vạch ở siêu thị.',
                    'Giáo viên ghi điểm vào sổ điểm.',
                    'Nhân viên nhập liệu bằng tay.',
                    'Bệnh nhân khai báo thông tin y tế.'
                ],
                answer: 0, // A
                explanation: 'Đầu đọc mã vạch (Barcode Scanner) ở quầy thu ngân siêu thị tự động quét mã sản phẩm và đưa dữ liệu vào máy tính mà không cần gõ phím thủ công.'
            },
            {
                id: 'P1_46',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 46',
                question: 'Việc ghép dữ liệu từ các bảng điểm môn học để tạo thành bảng điểm tổng kết cuối kì của cả lớp là một ví dụ về hoạt động gì?',
                options: [
                    'Một ví dụ về thu thập dữ liệu tự động.',
                    'Một ví dụ đơn giản của cập nhật dữ liệu.',
                    'Một ví dụ về sai sót dữ liệu.',
                    'Một ví dụ phức tạp của truy xuất dữ liệu.'
                ],
                answer: 1, // B
                explanation: 'Theo SGK Tin học 11 (Kết nối tri thức – Bài 11/12), việc tổng hợp, ghép nối dữ liệu từ các bảng điểm môn học để bổ sung/tạo lập dữ liệu cho bảng điểm tổng kết là một ví dụ đơn giản của hoạt động cập nhật dữ liệu.'
            },
            {
                id: 'P1_47',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 47',
                question: 'Việc lập bảng phân loại kết quả học tập từ dữ liệu điểm số có sẵn được gọi là gì?',
                options: [
                    'Nhập liệu thủ công.',
                    'Truy xuất dữ liệu.',
                    'Cập nhật dữ liệu.',
                    'Khai thác thông tin.'
                ],
                answer: 3, // D
                explanation: 'Khai thác thông tin là quá trình xử lý, thống kê, phân tích trên dữ liệu đã lưu trữ để rút ra thông tin mới hữu ích phục vụ đánh giá và ra quyết định (như xếp loại học lực).'
            },
            {
                id: 'P1_48',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 48',
                question: 'Việc tìm kiếm, sắp xếp hay lọc ra các dữ liệu theo những tiêu chí nào đó từ dữ liệu đã có thường được gọi là gì?',
                options: [
                    'Cập nhật dữ liệu.',
                    'Truy xuất dữ liệu.',
                    'Khai thác thông tin.',
                    'Thu thập dữ liệu.'
                ],
                answer: 1, // B
                explanation: 'Truy xuất dữ liệu (Data Retrieval) là việc tìm kiếm, lọc hoặc sắp xếp các bản ghi thỏa mãn tiêu chí cho trước từ tập dữ liệu đã lưu mà không làm thay đổi dữ liệu gốc.'
            },
            {
                id: 'P1_49',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 49',
                question: 'Theo tài liệu, hoạt động nào sau đây được gọi chung là "cập nhật dữ liệu"?',
                options: [
                    'Phân tích và thống kê dữ liệu.',
                    'Tìm kiếm và sắp xếp dữ liệu.',
                    'Thêm, xoá, và chỉnh sửa dữ liệu.',
                    'Thu thập và lưu trữ dữ liệu.'
                ],
                answer: 2, // C
                explanation: 'Cập nhật dữ liệu (Data Update) bao gồm 3 thao tác cơ bản làm thay đổi nội dung dữ liệu: Thêm bản ghi mới (Insert), Xóa bản ghi (Delete) và Chỉnh sửa giá trị dữ liệu (Update/Modify).'
            },
            {
                id: 'P1_50',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 50',
                question: 'Một thư viện muốn lập danh sách các cuốn sách được mượn nhiều nhất trong năm để lên kế hoạch mua sắm. Hoạt động này thuộc loại nào?',
                options: [
                    'Khai thác thông tin.',
                    'Cập nhật dữ liệu.',
                    'Truy xuất dữ liệu đơn giản.',
                    'Thu thập dữ liệu thủ công.'
                ],
                answer: 0, // A
                explanation: 'Thống kê tần suất mượn sách trong năm để tìm ra xu hướng và hỗ trợ quyết định nhập thêm sách mới chính là hoạt động Khai thác thông tin.'
            },
            {
                id: 'P1_51',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 51',
                question: 'Tại sao dữ liệu cần được cập nhật thường xuyên trong các bài toán quản lí?',
                options: [
                    'Để dữ liệu phản ánh đúng thực tế, sửa lỗi và ghi nhận thay đổi.',
                    'Để đảm bảo cơ sở dữ liệu có kích thước lớn hơn.',
                    'Do nhu cầu hoặc sở thích của người quản lí hệ thống thay đổi.',
                    'Để giúp cho máy tính có thể hoạt động được nhanh hơn và ổn định.'
                ],
                answer: 0, // A
                explanation: 'Đối tượng quản lý trong thực tế luôn biến động (học sinh chuyển trường, hàng hóa xuất/nhập...). Cập nhật thường xuyên giúp dữ liệu luôn chính xác, kịp thời và phản ánh đúng thực tế.'
            },
            {
                id: 'P1_52',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 52',
                question: 'Khi khách hàng trả phòng khách sạn, nhân viên lễ tân thay đổi trạng thái của phòng từ "Đang có khách" thành "Trống, cần dọn dẹp" trong hệ thống. Đây là hành động gì?',
                options: [
                    'Sửa đổi dữ liệu.',
                    'Truy xuất dữ liệu.',
                    'Xoá dữ liệu.',
                    'Khai thác thông tin.'
                ],
                answer: 0, // A
                explanation: 'Việc thay đổi giá trị thuộc tính trạng thái của một bản ghi phòng đã có sẵn thuộc thao tác Sửa đổi dữ liệu (một phần của cập nhật dữ liệu).'
            },
            {
                id: 'P1_53',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 53',
                question: 'Đâu là sự khác biệt cơ bản giữa "truy xuất dữ liệu" và "khai thác thông tin"?',
                options: [
                    'Truy xuất chỉ dùng cho số liệu, còn khai thác sử dụng được cho cả chữ và hình ảnh.',
                    'Truy xuất tìm kiếm dữ liệu có sẵn, khai thác tạo ra thông tin mới từ dữ liệu.',
                    'Truy xuất dữ liệu là hoạt động hoàn toàn tự động, khai thác thông tin là thủ công.',
                    'Không có sự khác biệt, chúng là hai tên gọi dùng để chỉ cùng một hoạt động.'
                ],
                answer: 1, // B
                explanation: 'Truy xuất chỉ lấy ra các dữ liệu đã có sẵn theo điều kiện; còn khai thác thông tin phải tổng hợp, tính toán, phân tích để tạo ra tri thức/thông tin mới phục vụ quyết định.'
            },
            {
                id: 'P1_54',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 54',
                question: 'Khi bạn đặt vé xem phim online, hệ thống phải đảm bảo rằng một ghế không thể được bán cho hai người dùng khác nhau cùng một lúc. Yêu cầu này liên quan chặt chẽ nhất đến thuộc tính nào?',
                options: [
                    'Tính bảo mật',
                    'Tính toàn vẹn',
                    'Tính nhất quán',
                    'Tính độc lập dữ liệu'
                ],
                answer: 1, // B
                explanation: 'Tính toàn vẹn (Data Integrity) đảm bảo dữ liệu luôn tuân thủ các ràng buộc nghiệp vụ hợp lệ (ví dụ: mỗi ghế trong một suất chiếu chỉ gắn với tối đa 1 vé đã bán).'
            },
            {
                id: 'P1_55',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 55',
                question: 'Một hệ thống quản lí thư viện quy định rằng mỗi quyển sách phải có một mã sách (ID) duy nhất và không được trùng lặp. Ràng buộc này nhằm đảm bảo thuộc tính nào của CSDL?',
                options: [
                    'Tính bảo mật',
                    'Tính toàn vẹn',
                    'Tính không dư thừa',
                    'Tính nhất quán'
                ],
                answer: 1, // B
                explanation: 'Ràng buộc khóa chính (mã định danh duy nhất, không trùng lặp, không rỗng) là quy tắc điển hình để bảo vệ tính toàn vẹn thực thể của CSDL.'
            },
            {
                id: 'P1_56',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 56',
                question: 'Khả năng các mô đun phần mềm ứng dụng không cần phải cập nhật khi thay đổi cách thức tổ chức hoặc lưu trữ dữ liệu được gọi là gì?',
                options: [
                    'Tính cấu trúc của CSDL',
                    'Tính độc lập dữ liệu',
                    'Tính toàn vẹn dữ liệu',
                    'Tính nhất quán dữ liệu'
                ],
                answer: 1, // B
                explanation: 'Tính độc lập dữ liệu (Data Independence) giúp tách biệt phần mềm ứng dụng khỏi cấu trúc lưu trữ vật lý/logic của CSDL; khi thay đổi cách lưu trữ thì phần mềm ứng dụng vẫn chạy bình thường.'
            },
            {
                id: 'P1_57',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 57',
                question: 'Ngoài việc dữ liệu không bị mâu thuẫn ở nhiều nơi, thuộc tính "tính nhất quán" của CSDL còn bao hàm điều gì?',
                options: [
                    'Đảm bảo dữ liệu đúng đắn sau các thao tác cập nhật, ngay cả khi có sự cố.',
                    'Đảm bảo chỉ người có thẩm quyền mới được phép cập nhật dữ liệu CSDL.',
                    'Đảm bảo phần mềm không cần thay đổi khi cách thức lưu trữ dữ liệu thay đổi.',
                    'Đảm bảo dữ liệu nhập vào phải tuân thủ một định dạng (ví dụ: là số 0-10).'
                ],
                answer: 0, // A
                explanation: 'Tính nhất quán (Consistency) đảm bảo mọi giao dịch cập nhật đều chuyển CSDL từ trạng thái hợp lệ này sang trạng thái hợp lệ khác, không để xảy ra trạng thái dở dang hay mâu thuẫn kể cả khi mất điện hoặc lỗi hệ thống.'
            },
            {
                id: 'P1_58',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 58',
                question: 'Việc ngăn chặn những truy xuất trái phép và bảo vệ dữ liệu khỏi mất mát liên quan đến thuộc tính cơ bản nào của CSDL?',
                options: [
                    'Tính cấu trúc dữ liệu',
                    'Tính bảo mật và an toàn',
                    'Tính toàn vẹn dữ liệu',
                    'Tính độc lập phần mềm'
                ],
                answer: 1, // B
                explanation: 'Tính bảo mật và an toàn (Security & Safety) bao gồm việc phân quyền ngăn truy cập trái phép và cơ chế sao lưu/phục hồi dữ liệu khi gặp sự cố phần cứng hay thiên tai.'
            },
            {
                id: 'P1_59',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 59',
                question: 'Chức năng nào sau đây KHÔNG thuộc các nhóm chức năng chính của Hệ QTCSDL?',
                options: [
                    'Nhóm chức năng cập nhật và truy xuất dữ liệu.',
                    'Nhóm chức năng định nghĩa dữ liệu (khai báo, tạo lập).',
                    'Nhóm chức năng bảo mật và an toàn CSDL (kiểm soát, sao lưu).',
                    'Chức năng thiết kế giao diện đồ hoạ cho hệ điều hành.'
                ],
                answer: 3, // D
                explanation: 'Hệ QTCSDL (DBMS) có 3 nhóm chức năng chính: Định nghĩa dữ liệu, Cập nhật & truy xuất dữ liệu, Bảo mật & an toàn CSDL. Thiết kế giao diện cho hệ điều hành không phải chức năng của Hệ QTCSDL.'
            },
            {
                id: 'P1_60',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 60',
                question: 'Hệ CSDL tập trung được định nghĩa là gì?',
                options: [
                    'Là hệ CSDL cho phép truy cập dữ liệu ở nhiều máy tính khác nhau.',
                    'Là hệ CSDL bắt buộc phải sử dụng mô hình máy chủ tệp.',
                    'Là hệ CSDL mà CSDL được lưu trữ tập trung trên một máy tính.',
                    'Là hệ CSDL chỉ cho phép một người dùng duy nhất truy cập.'
                ],
                answer: 2, // C
                explanation: 'Hệ CSDL tập trung là hệ thống mà toàn bộ cơ sở dữ liệu được lưu trữ tập trung tại một máy tính (hoặc một cụm máy chủ tại một địa điểm duy nhất).'
            },
            {
                id: 'P1_61',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 61',
                question: 'Tại sao Hệ QTCSDL cần nhóm chức năng bảo mật, an toàn (ví dụ: kiểm soát quyền truy cập)?',
                options: [
                    'Vì để tăng tốc độ nhập dữ liệu và sao lưu dự phòng cho máy tính.',
                    'Vì để đảm bảo mọi người đều có thể dễ dàng đọc nội dung các bảng dữ liệu.',
                    'Vì dữ liệu cần được bảo mật, chỉ cung cấp cho người có thẩm quyền truy cập.',
                    'Vì tất cả người dùng đều cần biết về cấu trúc các tệp lưu dữ liệu.'
                ],
                answer: 2, // C
                explanation: 'Dữ liệu của tổ chức thường chứa thông tin quan trọng hoặc riêng tư, do đó Hệ QTCSDL phải xác thực và phân quyền để chỉ người có thẩm quyền mới được xem hoặc chỉnh sửa phần dữ liệu tương ứng.'
            },
            {
                id: 'P1_62',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 62',
                question: 'Một thư viện xây dựng website cho phép sinh viên tìm kiếm sách trực tuyến. Website này được xem là thành phần nào trong hệ CSDL của thư viện?',
                options: [
                    'Là Hệ quản trị CSDL (Hệ QTCSDL).',
                    'Là phần mềm ứng dụng CSDL.',
                    'Là Cơ sở dữ liệu (CSDL).',
                    'Là CSDL cục bộ của một trạm.'
                ],
                answer: 1, // B
                explanation: 'Website tra cứu sách cung cấp giao diện thân thiện cho người dùng cuối tương tác với dữ liệu thông qua Hệ QTCSDL, nên nó đóng vai trò là Phần mềm ứng dụng CSDL.'
            },
            {
                id: 'P1_62B',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 5 (Bổ sung)',
                question: 'Theo tài liệu, Hệ quản trị cơ sở dữ liệu (Hệ QTCSDL) là gì?',
                options: [
                    'Là một hệ thống bao gồm cơ sở dữ liệu, phần cứng và các ứng dụng chạy trên đó.',
                    'Là tập hợp các chương trình dùng để lưu trữ, bảo mật các ứng dụng tra cứu điểm thi.',
                    'Là ngôn ngữ lập trình chuyên biệt được dùng để viết các hệ thống cơ sở dữ liệu lớn.',
                    'Là phần mềm hỗ trợ người dùng truy cập, cập nhật và quản lý cơ sở dữ liệu.'
                ],
                answer: 3, // D
                explanation: 'Hệ quản trị cơ sở dữ liệu (DBMS) là phần mềm cung cấp phương thức để lưu trữ, cập nhật và truy xuất dữ liệu của CSDL, bảo mật và an toàn dữ liệu.'
            },
            {
                id: 'P1_63',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 63',
                question: 'Phát biểu nào mô tả đúng về ưu điểm của hệ CSDL phân tán so với hệ CSDL tập trung?',
                options: [
                    'Đơn giản hơn trong thiết kế, triển khai và bảo mật dữ liệu.',
                    'Chỉ phù hợp cho CSDL một người dùng trên một máy tính cá nhân.',
                    'Chi phí duy trì thấp hơn và đảm bảo tính nhất quán dễ dàng hơn.',
                    'Dễ dàng mở rộng và nâng cao tính sẵn sàng, độ tin cậy khi có sự cố.'
                ],
                answer: 3, // D
                explanation: 'Trong hệ CSDL phân tán, dữ liệu được lưu ở nhiều trạm khác nhau nên dễ mở rộng quy mô; nếu một trạm gặp sự cố thì các trạm khác vẫn hoạt động, giúp nâng cao tính sẵn sàng và độ tin cậy.'
            },
            {
                id: 'P1_64',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 64',
                question: 'Một Hệ cơ sở dữ liệu (Hệ CSDL) bao gồm ba thành phần nào?',
                options: [
                    'CSDL, Hệ QTCSDL và các phần mềm ứng dụng CSDL.',
                    'CSDL, Phần mềm khách và Máy tính CSDL.',
                    'CSDL, Mạng máy tính và Người dùng cuối.',
                    'CSDL, Dữ liệu cục bộ và Ứng dụng toàn cục.'
                ],
                answer: 0, // A
                explanation: 'Theo SGK Tin học 11, một Hệ cơ sở dữ liệu hoàn chỉnh gồm 3 thành phần: (1) Cơ sở dữ liệu (CSDL), (2) Hệ quản trị CSDL (Hệ QTCSDL) và (3) Các phần mềm ứng dụng CSDL.'
            },
            {
                id: 'P1_65',
                part: 1,
                topic: 'topic4',
                numberLabel: 'Phần I - Câu 65',
                question: 'Đâu là một ví dụ về Hệ QTCSDL phổ biến?',
                options: [
                    'MySQL.',
                    'Microsoft Excel.',
                    'Facebook.',
                    'Windows.'
                ],
                answer: 0, // A
                explanation: 'MySQL là một Hệ quản trị CSDL quan hệ mã nguồn mở rất phổ biến (cùng với PostgreSQL, SQL Server, Oracle, Access). Excel là phần mềm bảng tính, Windows là hệ điều hành, Facebook là mạng xã hội.'
            },
  ],

  // ================= PHẦN II: TRẮC NGHIỆM ĐÚNG / SAI (8 CÂU TÌNH HUỐNG) =================
  part2: [
            {
                id: 'P2_01',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 1',
                scenario: 'Một nhiếp ảnh gia tự do đang tìm kiếm một phần mềm chỉnh sửa ảnh. Anh ấy cân nhắc giữa việc trả phí hàng tháng để sử dụng Adobe Photoshop hoặc tải miễn phí phần mềm GIMP. Cả hai đều có những tính năng mạnh mẽ nhưng cách thức hoạt động và hỗ trợ lại khác nhau.',
                statements: [
                    {
                        label: 'a)',
                        text: 'Theo bảng phân loại trong tài liệu, Adobe Photoshop là một ví dụ về phần mềm thương mại.',
                        answer: true,
                        explanation: 'Đúng. Adobe Photoshop được phát triển bởi hãng Adobe để kinh doanh thu phí bản quyền (thuê bao tháng/năm), thuộc nhóm phần mềm thương mại.'
                    },
                    {
                        label: 'b)',
                        text: 'GIMP là một phần mềm nguồn mở, có nghĩa là nhiếp ảnh gia được cung cấp cả mã nguồn của nó.',
                        answer: true,
                        explanation: 'Đúng. GIMP (GNU Image Manipulation Program) là phần mềm nguồn mở miễn phí, công khai mã nguồn để người dùng tự do sử dụng, nghiên cứu và cải tiến.'
                    },
                    {
                        label: 'c)',
                        text: 'Ưu điểm chính khi nhiếp ảnh gia chọn GIMP là chi phí thấp, nhưng anh ấy sẽ không nhận được hỗ trợ kĩ thuật chính thức từ nhà sản xuất mà phải dựa vào cộng đồng người dùng.',
                        answer: true,
                        explanation: 'Đúng. Phần mềm nguồn mở giúp tiết kiệm chi phí bản quyền nhưng không có cam kết bảo hành hay đội ngũ hỗ trợ kỹ thuật chính thức từ công ty thương mại.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu nhiếp ảnh gia này cũng là một lập trình viên, anh ấy có quyền hợp pháp để sửa đổi mã nguồn của Photoshop để thêm tính năng mới cho riêng mình.',
                        answer: false,
                        explanation: 'Sai. Adobe Photoshop là phần mềm thương mại nguồn đóng (Closed Source); mọi hành vi dịch ngược hoặc sửa đổi mã nguồn đều vi phạm bản quyền và pháp luật.'
                    }
                ]
            },
            {
                id: 'P2_02',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 2',
                scenario: 'Một ngân hàng cần một hệ thống phần mềm ATM (rút tiền tự động) để quản lí các giao dịch. Hệ thống này phải kết nối liên tục với cơ sở dữ liệu trung tâm của ngân hàng để kiểm tra số dư và cập nhật giao dịch theo thời gian thực. An ninh và độ tin cậy là những yêu cầu quan trọng hàng đầu.',
                statements: [
                    {
                        label: 'a)',
                        text: 'Phần mềm tại các trạm ATM là một ví dụ về phần mềm thương mại dạng "Đóng gói".',
                        answer: false,
                        explanation: 'Sai. Phần mềm vận hành hệ thống ATM của ngân hàng là phần mềm "Đặt hàng" (thiết kế riêng theo nghiệp vụ và chuẩn bảo mật khắt khe của ngân hàng), không phải phần mềm đóng gói bán đại trà.'
                    },
                    {
                        label: 'b)',
                        text: 'Hệ thống này yêu cầu kết nối mạng liên tục, do đó nó có đặc điểm của một phần mềm trực tuyến.',
                        answer: true,
                        explanation: 'Đúng. Máy ATM phải kết nối trực tuyến liên tục qua mạng với máy chủ ngân hàng để xác thực thẻ, kiểm tra số dư và ghi nhận giao dịch tức thời.'
                    },
                    {
                        label: 'c)',
                        text: 'Ngân hàng sẽ không chọn một phần mềm nguồn mở cho hệ thống ATM vì khó có thể tìm thấy một giải pháp đáp ứng chính xác các yêu cầu an ninh và quy trình nghiệp vụ riêng của họ, cũng như thiếu sự hỗ trợ kĩ thuật và bảo hành chính thức.',
                        answer: true,
                        explanation: 'Đúng. Các tổ chức tài chính cần phần mềm đặt hàng chuyên biệt có hợp đồng bảo hành, chịu trách nhiệm pháp lý và hỗ trợ kỹ thuật 24/7 từ nhà cung cấp uy tín.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu ngân hàng sử dụng phần mềm này, họ sẽ bị phụ thuộc hoàn toàn vào nhà cung cấp về giải pháp và hỗ trợ kĩ thuật.',
                        answer: true,
                        explanation: 'Đúng. Nhược điểm của phần mềm thương mại đặt hàng/độc quyền là chi phí cao và đơn vị sử dụng phụ thuộc vào nhà cung cấp khi muốn nâng cấp, bảo trì.'
                    }
                ]
            },
            {
                id: 'P2_03',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 3',
                scenario: 'Một máy tính được trang bị CPU 4 nhân, 16 GB RAM và 1 TB ổ cứng. Khi người dùng chạy một chương trình chỉnh sửa video, CPU sẽ thực hiện hàng tỉ phép tính để xử lí các khung hình, trong khi RAM sẽ lưu trữ tạm thời các đoạn video đang được chỉnh sửa để truy cập nhanh.',
                statements: [
                    {
                        label: 'a)',
                        text: '16 GB RAM là thông số chỉ dung lượng của bộ nhớ trong.',
                        answer: true,
                        explanation: 'Đúng. RAM là thành phần chính của bộ nhớ trong, dung lượng 16 GB cho biết không gian lưu trữ dữ liệu tạm thời cho các chương trình đang chạy.'
                    },
                    {
                        label: 'b)',
                        text: 'ROM là bộ phận chính được sử dụng để lưu các đoạn video đang chỉnh sửa trong ví dụ này.',
                        answer: false,
                        explanation: 'Sai. ROM là bộ nhớ chỉ đọc chứa chương trình khởi động máy; RAM mới là nơi lưu tạm thời các đoạn video đang xử lý.'
                    },
                    {
                        label: 'c)',
                        text: 'Việc CPU có 4 nhân giúp chương trình chỉnh sửa video hoạt động hiệu quả hơn vì nó có thể phân chia các tác vụ xử lí video cho các nhân khác nhau thực hiện đồng thời.',
                        answer: true,
                        explanation: 'Đúng. CPU đa nhân (4 nhân) cho phép xử lý song song nhiều luồng công việc cùng lúc, giúp kết xuất (render) và chỉnh sửa video nhanh hơn.'
                    },
                    {
                        label: 'd)',
                        text: 'Dung lượng ổ cứng 1 TB tương đương với chính xác 1000 GB.',
                        answer: false,
                        explanation: 'Sai. Theo chuẩn đơn vị đo thông tin nhị phân trong Tin học (SGK Tin học 11), 1 TB = 2^10 GB = 1024 GB (chỉ quy ước thương mại thập phân mới làm tròn 1000 GB).'
                    }
                ]
            },
            {
                id: 'P2_04',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 4',
                scenario: 'Một người dùng đang nâng cấp máy tính xách tay cũ của mình. Họ nhận thấy máy chạy rất chậm khi mở nhiều tab trình duyệt web cùng lúc. Sau khi tìm hiểu, họ quyết định tăng dung lượng RAM từ 4 GB lên 16 GB. Họ cũng cân nhắc việc thay thế ổ cứng HDD bằng ổ cứng SSD để cải thiện tốc độ.',
                statements: [
                    {
                        label: 'a)',
                        text: 'RAM là bộ nhớ chỉ đọc, chứa các chương trình khởi động cơ bản của máy tính.',
                        answer: false,
                        explanation: 'Sai. Mô tả đó thuộc về ROM (Read Only Memory). RAM là bộ nhớ truy cập ngẫu nhiên dùng để đọc/ghi dữ liệu tạm thời trong lúc máy hoạt động.'
                    },
                    {
                        label: 'b)',
                        text: 'Các bộ phận chính bên trong máy tính gồm có bảng mạch chính, CPU, RAM, ROM, và thiết bị lưu trữ.',
                        answer: true,
                        explanation: 'Đúng. Đây là các linh kiện phần cứng cốt lõi nằm bên trong thân máy tính.'
                    },
                    {
                        label: 'c)',
                        text: 'Việc máy tính chạy chậm khi mở nhiều tab có thể là do dung lượng RAM 4 GB không đủ để lưu trữ dữ liệu tạm thời cho tất cả các tab, dẫn đến hiệu năng giảm.',
                        answer: true,
                        explanation: 'Đúng. Mỗi tab trình duyệt đều chiếm dụng một lượng RAM nhất định; khi thiếu RAM, hệ điều hành phải dùng bộ nhớ ảo trên ổ cứng khiến máy giật lag nghiêm trọng.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu sau khi nâng cấp RAM, người dùng sao chép một tệp tin 10 GB từ ổ cứng này sang ổ cứng khác, toàn bộ tệp tin 10 GB đó sẽ được lưu trữ vĩnh viễn trong RAM.',
                        answer: false,
                        explanation: 'Sai. RAM chỉ làm bộ nhớ đệm trung chuyển tạm thời từng phần dữ liệu khi sao chép; tệp tin được lưu trữ lâu dài trên ổ cứng và RAM sẽ xóa sạch khi tắt máy.'
                    }
                ]
            },
            {
                id: 'P2_05',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 5',
                scenario: 'Trong một trường học, giáo viên chủ nhiệm quản lí hồ sơ học sinh của lớp mình. Khi có học sinh mới chuyển đến, cô giáo đã thêm hồ sơ của em đó vào danh sách lớp. Khi một học sinh thay đổi địa chỉ nhà, cô đã sửa lại thông tin này. Cuối năm, cô lập danh sách những học sinh có điểm tổng kết trên 8.0 để đề nghị khen thưởng.',
                statements: [
                    {
                        label: 'a)',
                        text: 'Việc thêm hồ sơ học sinh mới chuyển đến là một hoạt động thuộc về cập nhật dữ liệu.',
                        answer: true,
                        explanation: 'Đúng. Thêm bản ghi mới vào danh sách quản lý là một trong ba thao tác cơ bản (Thêm, Sửa, Xóa) của cập nhật dữ liệu.'
                    },
                    {
                        label: 'b)',
                        text: 'Việc sửa lại địa chỉ nhà cho học sinh cũng được gọi là cập nhật dữ liệu.',
                        answer: true,
                        explanation: 'Đúng. Thay đổi thông tin thuộc tính của bản ghi hiện có là thao tác sửa dữ liệu, thuộc nhóm cập nhật dữ liệu.'
                    },
                    {
                        label: 'c)',
                        text: 'Danh sách học sinh có điểm tổng kết trên 8.0 là kết quả của việc khai thác thông tin từ bảng điểm có sẵn.',
                        answer: true,
                        explanation: 'Đúng. Từ dữ liệu điểm thành phần, tính điểm tổng kết và lọc ra nhóm đủ điều kiện khen thưởng cuối năm là hoạt động khai thác thông tin phục vụ quản lý.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu cô giáo muốn tìm thông tin về ngày sinh của một học sinh cụ thể trong danh sách lớp, cô đang thực hiện thao tác "truy xuất dữ liệu".',
                        answer: true,
                        explanation: 'Đúng. Tìm kiếm một thông tin cụ thể đã được lưu sẵn trong hồ sơ là thao tác truy xuất dữ liệu.'
                    }
                ]
            },
            {
                id: 'P2_06',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 6',
                scenario: 'Một siêu thị sử dụng hệ thống quản lí bán hàng hiện đại. Mỗi sản phẩm đều có mã vạch. Khi thanh toán, thu ngân dùng máy quét để đọc mã vạch, hệ thống sẽ tự động trừ số lượng hàng trong kho và ghi nhận doanh thu. Dựa vào dữ liệu này, cuối tháng người quản lí có thể xem báo cáo về các mặt hàng bán chạy nhất.',
                statements: [
                    {
                        label: 'a)',
                        text: 'Việc thu ngân dùng máy quét mã vạch để ghi nhận sản phẩm bán ra là một hình thức thu thập dữ liệu tự động.',
                        answer: true,
                        explanation: 'Đúng. Máy quét mã vạch đọc trực tiếp thông tin sản phẩm vào hệ thống thay cho việc nhập mã thủ công.'
                    },
                    {
                        label: 'b)',
                        text: 'Hành động hệ thống tự động trừ số lượng hàng trong kho sau khi bán là một dạng của "cập nhật dữ liệu".',
                        answer: true,
                        explanation: 'Đúng. Hệ thống sửa đổi lại giá trị trường "Số lượng tồn kho" sau mỗi giao dịch bán hàng.'
                    },
                    {
                        label: 'c)',
                        text: 'Báo cáo về các mặt hàng bán chạy nhất là thông tin được khai thác từ dữ liệu bán hàng thô, giúp người quản lí ra quyết định nhập hàng.',
                        answer: true,
                        explanation: 'Đúng. Phân tích, xếp hạng sản phẩm bán chạy từ nhật ký hóa đơn là khai thác thông tin hỗ trợ ra quyết định kinh doanh.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu một mặt hàng mới về kho nhưng nhân viên quên không thêm vào hệ thống, thì khách hàng vẫn có thể mua được qua máy quét mã vạch.',
                        answer: false,
                        explanation: 'Sai. Nếu mã vạch sản phẩm mới chưa được nhập (cập nhật) vào CSDL hàng hóa, máy quét sẽ báo không tìm thấy sản phẩm và không thể tính tiền.'
                    }
                ]
            },
            {
                id: 'P2_07',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 7',
                scenario: 'Một thư viện xây dựng CSDL để quản lí sách và lượt mượn. CSDL này lưu thông tin về sách (ID sách, Tên sách, Trạng thái) và thông tin độc giả. Khi một độc giả mượn sách, hệ thống tạo một bản ghi mượn và cập nhật trạng thái của sách từ "Có sẵn" sang "Đã mượn".',
                statements: [
                    {
                        label: 'a)',
                        text: 'Việc CSDL được tổ chức lưu trữ dưới dạng bảng gồm các hàng và các cột thể hiện "tính cấu trúc" của CSDL.',
                        answer: true,
                        explanation: 'Đúng. Dữ liệu được tổ chức theo khuôn mẫu xác định (bảng, cột/trường, hàng/bản ghi) thể hiện tính cấu trúc của CSDL.'
                    },
                    {
                        label: 'b)',
                        text: 'Yêu cầu "trạng thái" của sách chỉ có thể là một trong các giá trị "Có sẵn", "Đã mượn", "Đã mất" là một ví dụ về "tính toàn vẹn".',
                        answer: true,
                        explanation: 'Đúng. Ràng buộc miền giá trị hợp lệ (chỉ nhận các trạng thái quy định trước) nhằm đảm bảo tính toàn vẹn dữ liệu.'
                    },
                    {
                        label: 'c)',
                        text: 'Nếu thư viện thay đổi cách lưu trữ dữ liệu mà phần mềm tra cứu sách của độc giả không cần viết lại, điều này thể hiện "tính độc lập dữ liệu".',
                        answer: true,
                        explanation: 'Đúng. Phần mềm ứng dụng không bị ảnh hưởng khi cấu trúc lưu trữ dữ liệu bên dưới thay đổi chính là tính độc lập dữ liệu.'
                    },
                    {
                        label: 'd)',
                        text: 'Việc lưu tên tác giả trong bảng "Sách" và cũng lưu lại tên tác giả trong mỗi bản ghi "Lượt mượn" là một ví dụ tốt về "tính không dư thừa".',
                        answer: false,
                        explanation: 'Sai. Lưu lặp lại tên tác giả ở cả hai bảng gây dư thừa dữ liệu, lãng phí bộ nhớ và dễ gây mâu thuẫn khi sửa tên tác giả (vi phạm tính không dư thừa).'
                    }
                ]
            },
            {
                id: 'P2_08',
                part: 2,
                topic: 'part2',
                numberLabel: 'Phần II - Câu 8',
                scenario: 'Một trường học quyết định xây dựng một cơ sở dữ liệu (CSDL) để quản lí điểm của học sinh, thay vì dùng các tệp văn bản riêng lẻ cho từng giáo viên môn học như mô tả trong tài liệu. Mục tiêu là để giảm thiểu sai sót, đảm bảo tính nhất quán và giúp giáo viên chủ nhiệm dễ dàng xem báo cáo tổng hợp. Hệ thống này được thiết kế với các thuộc tính cơ bản của một CSDL.',
                statements: [
                    {
                        label: 'a)',
                        text: 'Việc lưu điểm của Nguyễn Kì Duyên là 9 ở tệp này nhưng là 8 ở tệp khác là một ví dụ về tính không nhất quán dữ liệu.',
                        answer: true,
                        explanation: 'Đúng. Cùng một thông tin điểm số của một học sinh nhưng lại có hai giá trị mâu thuẫn ở hai nơi lưu trữ khác nhau là biểu hiện điển hình của sự không nhất quán dữ liệu.'
                    },
                    {
                        label: 'b)',
                        text: 'Định nghĩa "CSDL là một tập hợp dữ liệu có liên quan với nhau, được lưu trữ một cách có tổ chức" là đúng theo tài liệu.',
                        answer: true,
                        explanation: 'Đúng. Đây là định nghĩa chuẩn xác về Cơ sở dữ liệu trong SGK Tin học 11.'
                    },
                    {
                        label: 'c)',
                        text: 'Việc giáo viên chủ nhiệm không cần lưu "bảng điểm lớp học" mà có thể tạo báo cáo từ CSDL chung là một ứng dụng của việc đảm bảo tính độc lập dữ liệu.',
                        answer: false,
                        explanation: 'Sai. Việc không phải lưu trùng lặp "bảng điểm lớp học" riêng mà tổng hợp trực tiếp từ CSDL chung là lợi ích của việc hạn chế dư thừa dữ liệu (tính không dư thừa) và khai thác thông tin tập trung, không phải tính độc lập dữ liệu.'
                    },
                    {
                        label: 'd)',
                        text: 'Nếu hệ thống yêu cầu "điểm môn học phải là số trong khoảng từ 0 đến 10", đây là một ràng buộc để đảm bảo tính nhất quán dữ liệu.',
                        answer: false,
                        explanation: 'Sai. Ràng buộc miền giá trị (0 ≤ điểm ≤ 10) nhằm ngăn nhập dữ liệu sai quy tắc nghiệp vụ, thuộc về thuộc tính "tính toàn vẹn" dữ liệu chứ không phải tính nhất quán.'
                    }
                ]
            }
  ],
  part3: []
};

// Chuẩn hóa schema về định dạng chuẩn của app.js
(function normalizeITData(data) {
  const keys = ['A', 'B', 'C', 'D'];
  data.part1 = (data.part1 || []).map((q, idx) => {
    const optionsObj = Array.isArray(q.options)
      ? { A: q.options[0] || '', B: q.options[1] || '', C: q.options[2] || '', D: q.options[3] || '' }
      : q.options;
    const correctKey = typeof q.answer === 'number' ? (keys[q.answer] || 'A') : (q.correct || q.answer || 'A');
    return {
      id: idx + 1,
      topic: q.topic || '',
      question: q.question || '',
      options: optionsObj,
      correct: correctKey,
      explanation: q.explanation || ''
    };
  });

  data.part2 = (data.part2 || []).map((q, idx) => {
    const subKeys = ['a', 'b', 'c', 'd'];
    const subQuestions = q.subQuestions || {};
    if (Array.isArray(q.statements)) {
      q.statements.forEach((st, i) => {
        const k = subKeys[i];
        if (k) {
          subQuestions[k] = {
            text: st.text || '',
            correct: Boolean(st.answer),
            explanation: st.explanation || ''
          };
        }
      });
    }
    return {
      id: idx + 1,
      topic: q.topic || 'Tình huống',
      context: q.context || q.scenario || '',
      subQuestions
    };
  });
})(IT_DATA);

if (typeof window !== 'undefined') {
  window.IT_DATA = IT_DATA;
}