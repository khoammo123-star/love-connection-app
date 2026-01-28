/* ============================================
   QUESTIONS DATABASE - VIETNAMESE
   Ngân hàng câu hỏi cho các trò chơi
   ============================================ */

const QuestionsDB = {
    // ============================================
    // TRUTH OR DARE
    // ============================================
    truthOrDare: {
        romantic: {
            truth: [
                "Khoảnh khắc nào bạn nhận ra mình yêu người kia?",
                "Điều gì ở người yêu khiến bạn thích nhất?",
                "Bạn thích được ôm hay được hôn hơn?",
                "Lần đầu tiên gặp, ấn tượng đầu tiên của bạn về người kia là gì?",
                "Bạn hay nghĩ về người yêu nhất vào lúc nào trong ngày?",
                "Nickname bạn thầm gọi người yêu trong đầu là gì?",
                "Kỷ niệm đẹp nhất của hai người đến giờ là gì?",
                "Bạn thích điều gì nhất khi ở bên người yêu?",
                "Nếu được quay lại, bạn có thay đổi gì trong lần đầu hẹn hò không?",
                "Điều gì ở người yêu làm tim bạn đập nhanh nhất?",
                "Bạn thích nhìn vào mắt người yêu hay ôm họ từ phía sau?",
                "Món quà từ người yêu mà bạn trân trọng nhất là gì?",
                "Bạn thích được khen về điều gì nhất?",
                "Điều lãng mạn nhất bạn muốn làm cho người yêu là gì?",
                "Bạn hay mơ về người yêu không? Mơ gì?",
                "Nơi mơ ước để cùng du lịch với người yêu là đâu?",
                "Bạn thích được người yêu chăm sóc kiểu gì nhất?",
                "Điều bạn thầm cảm ơn người yêu nhất là gì?",
                "Bạn có tin vào duyên số không? Vì sao?",
                "Nếu mai là ngày cuối cùng, bạn muốn làm gì với người yêu?"
            ],
            dare: [
                "Ôm người yêu 30 giây không buông",
                "Hôn má người yêu thật dịu dàng",
                "Nhìn vào mắt người yêu 1 phút không nói gì",
                "Nói 5 điều bạn yêu ở người kia",
                "Hát một bài tình ca cho người yêu nghe",
                "Massage vai cho người yêu 2 phút",
                "Viết tên người yêu lên lòng bàn tay mình",
                "Tạo tư thế selfie lãng mạn nhất",
                "Nói 'Anh/Em yêu em/anh' bằng 3 ngôn ngữ khác nhau",
                "Đọc một bài thơ tình cho người yêu",
                "Nắm tay người yêu và kể về tương lai của hai người",
                "Gọi điện cho người thân khoe về người yêu",
                "Vẽ trái tim lên má người yêu",
                "Nhảy slow dance một bài với người yêu",
                "Khen người yêu liên tục trong 30 giây không ngừng"
            ]
        },
        fun: {
            truth: [
                "Thói quen kỳ lạ nhất của bạn là gì?",
                "Lần xấu hổ nhất trong cuộc đời bạn là gì?",
                "Bạn có bao giờ nói chuyện với thú cưng/đồ vật không?",
                "Điều ngốc nghếch nhất bạn đã làm vì người yêu?",
                "Bạn sợ con vật gì nhất?",
                "Nếu được làm siêu anh hùng, bạn chọn quyền năng gì?",
                "Bí mật ngốc nghếch nào bạn chưa kể cho ai?",
                "Món ăn kỳ lạ nhất bạn đã thử là gì?",
                "Bạn có giấu bánh kẹo để ăn một mình không?",
                "Lần gần nhất bạn khóc vì phim/nhạc là khi nào?",
                "Bạn có tin ma không? Đã gặp chưa?",
                "Nếu được đổi thân với người yêu 1 ngày, bạn sẽ làm gì đầu tiên?",
                "Bạn có bao giờ nói dối người yêu chưa? Về việc gì?",
                "Điều gì ở bản thân bạn nghĩ người yêu không biết?",
                "Bạn có bao giờ giả vờ ngủ để tránh làm việc nhà không?"
            ],
            dare: [
                "Selfie với biểu cảm ngốc nghếch nhất",
                "Nhại lại giọng người yêu trong 30 giây",
                "Đóng vai động vật mà người yêu chọn",
                "Gọi pizza bằng giọng hát opera",
                "Làm 10 cái squat",
                "Nói chuyện bằng tiếng Anh giả trong 1 phút",
                "Làm mặt xấu nhất có thể và chụp ảnh",
                "Kể một chuyện cười cho người yêu",
                "Nhảy một điệu dance ngẫu hứng",
                "Bắt chước cel của người nổi tiếng",
                "Hát karaoke một đoạn không nhạc",
                "Làm tư thế yoga kỳ lạ nhất bạn biết",
                "Nói 'Tôi yêu bạn' theo 5 cách khác nhau",
                "Đọc to dòng tin nhắn cuối với bạn bè",
                "Làm nhại lại đoạn quảng cáo yêu thích"
            ]
        },
        deep: {
            truth: [
                "Điều gì trong quá khứ bạn muốn thay đổi nhất?",
                "Bạn sợ mất điều gì nhất trong cuộc đời?",
                "Ước mơ lớn nhất của bạn là gì?",
                "Điều gì khiến bạn khóc trong im lặng?",
                "Bạn cảm thấy cô đơn nhất khi nào?",
                "Có điều gì bạn hối hận chưa nói với ai không?",
                "Bạn muốn con cái của mình như thế nào?",
                "Điều gì bạn học được từ mối quan hệ này?",
                "Bạn tin vào điều gì nhất trong tình yêu?",
                "Nỗi sợ lớn nhất về tương lai là gì?",
                "Điều gì ở bản thân bạn muốn cải thiện?",
                "Bạn cảm thấy được yêu thương nhất khi nào?",
                "Điều gì bạn ngưỡng mộ nhất ở người yêu?",
                "Khi buồn, bạn cần gì từ người yêu?",
                "Bạn định nghĩa hạnh phúc là gì?",
                "Điều gì bạn sẵn sàng hy sinh vì người yêu?",
                "Bạn muốn được nhớ đến như thế nào?",
                "Có điều gì về cuộc sống bạn muốn người yêu hiểu hơn không?",
                "Lần đầu tiên bạn cảm thấy trưởng thành là khi nào?",
                "Điều gì bạn cảm thấy biết ơn nhất hôm nay?"
            ],
            dare: [
                "Viết 3 điều bạn muốn người yêu biết nhưng chưa nói",
                "Kể về ước mơ lớn nhất và cách người yêu có thể giúp",
                "Xin lỗi về 1 điều bạn từng làm tổn thương người yêu",
                "Nói lời cảm ơn chân thành nhất với người yêu",
                "Chia sẻ 1 nỗi sợ mà bạn chưa từng kể",
                "Hứa một điều sẽ làm cho mối quan hệ",
                "Viết một lá thư ngắn cho người yêu về tương lai",
                "Kể về khoảnh khắc bạn tự hào nhất về người yêu",
                "Nói về điều bạn muốn hai người cùng đạt được",
                "Chia sẻ bài học lớn nhất từ mối quan hệ"
            ]
        }
    },

    // ============================================
    // WOULD YOU RATHER
    // ============================================
    wouldYouRather: [
        {
            optionA: "Luôn biết người yêu đang nghĩ gì",
            optionB: "Người yêu luôn biết bạn đang nghĩ gì"
        },
        {
            optionA: "Có một kỳ nghỉ dài 1 tháng mỗi năm",
            optionB: "Làm việc 4 ngày/tuần mãi mãi"
        },
        {
            optionA: "Sống trong căn hộ nhỏ ở thành phố lớn",
            optionB: "Sống trong biệt thự ở nông thôn"
        },
        {
            optionA: "Luôn nói sự thật dù đau lòng",
            optionB: "Đôi khi nói dối để người yêu vui"
        },
        {
            optionA: "Có siêu năng lực đọc suy nghĩ",
            optionB: "Có siêu năng lực xuyên không"
        },
        {
            optionA: "Không bao giờ phải nấu ăn",
            optionB: "Không bao giờ phải dọn dẹp"
        },
        {
            optionA: "Có 10 người bạn thân",
            optionB: "Có 1 người bạn tri kỷ"
        },
        {
            optionA: "Du lịch khám phá thế giới",
            optionB: "Ở một nơi yêu thích mãi mãi"
        },
        {
            optionA: "Được người yêu nấu ăn mỗi ngày",
            optionB: "Được người yêu massage mỗi ngày"
        },
        {
            optionA: "Luôn nhớ tất cả mọi thứ",
            optionB: "Có thể quên đi những ký ức buồn"
        },
        {
            optionA: "Có khả năng nói chuyện với động vật",
            optionB: "Nói được tất cả ngôn ngữ trên thế giới"
        },
        {
            optionA: "Luôn biết trước tương lai",
            optionB: "Có thể thay đổi quá khứ một lần"
        },
        {
            optionA: "Sống 100 năm bình thường",
            optionB: "Sống 50 năm với cuộc sống hoàn hảo"
        },
        {
            optionA: "Không có điện thoại 1 tháng",
            optionB: "Không gặp người yêu 1 tuần"
        },
        {
            optionA: "Được tặng hoa mỗi tuần",
            optionB: "Được viết thư tình mỗi tháng"
        },
        {
            optionA: "Đi date ở nhà hàng sang trọng",
            optionB: "Picnic ngoài trời dưới ánh sao"
        },
        {
            optionA: "Người yêu luôn chiều theo ý mình",
            optionB: "Cả hai cùng quyết định mọi thứ"
        },
        {
            optionA: "Cãi nhau to nhưng làm hòa nhanh",
            optionB: "Không cãi nhau nhưng giận lâu"
        },
        {
            optionA: "Kết hôn sớm ở tuổi 25",
            optionB: "Kết hôn muộn ở tuổi 35"
        },
        {
            optionA: "Có em bé sinh đôi",
            optionB: "Có nhiều con sinh từng đứa"
        },
        {
            optionA: "Sống gần bố mẹ",
            optionB: "Sống ở thành phố xa lập nghiệp"
        },
        {
            optionA: "Người yêu giỏi nấu ăn",
            optionB: "Người yêu giỏi kiếm tiền"
        },
        {
            optionA: "Đi du lịch bụi một mình với người yêu",
            optionB: "Đi tour sang trọng với gia đình"
        },
        {
            optionA: "Làm đám cưới lớn hoành tráng",
            optionB: "Đám cưới nhỏ và du lịch hưởng tuần trăng mật dài"
        },
        {
            optionA: "Người yêu hay ghen",
            optionB: "Người yêu thờ ơ không quan tâm"
        }
    ],

    // ============================================
    // LOVE QUIZ - Sample Questions
    // ============================================
    loveQuiz: [
        {
            question: "Màu sắc yêu thích của người yêu là gì?",
            options: ["Hồng", "Xanh dương", "Đen", "Trắng", "Tím", "Đỏ"]
        },
        {
            question: "Món ăn yêu thích của người yêu là gì?",
            options: ["Phở", "Bún", "Cơm tấm", "Bánh mì", "Lẩu", "Pizza"]
        },
        {
            question: "Khi stress, người yêu thường làm gì?",
            options: ["Nghe nhạc", "Ngủ", "Ăn vặt", "Xem phim", "Chơi game", "Nói chuyện"]
        },
        {
            question: "Người yêu sợ điều gì nhất?",
            options: ["Côn trùng", "Ma", "Độ cao", "Bóng tối", "Cô đơn", "Thất bại"]
        },
        {
            question: "Buổi sáng người yêu thường thức dậy lúc mấy giờ?",
            options: ["5-6h", "6-7h", "7-8h", "8-9h", "9-10h", "Sau 10h"]
        },
        {
            question: "Thể loại phim yêu thích của người yêu?",
            options: ["Hành động", "Tình cảm", "Hài", "Kinh dị", "Hoạt hình", "Tài liệu"]
        },
        {
            question: "Mùa yêu thích của người yêu là gì?",
            options: ["Xuân", "Hạ", "Thu", "Đông"]
        },
        {
            question: "Người yêu thích được khen về điều gì nhất?",
            options: ["Ngoại hình", "Thông minh", "Tính cách", "Tài năng", "Sự chu đáo", "Hài hước"]
        },
        {
            question: "Kỹ năng đặc biệt của người yêu là gì?",
            options: ["Nấu ăn", "Vẽ", "Hát", "Chơi thể thao", "Chơi game", "Làm thủ công"]
        },
        {
            question: "Nếu có 1 ngày nghỉ, người yêu sẽ làm gì?",
            options: ["Ngủ cả ngày", "Đi chơi", "Xem phim ở nhà", "Gặp bạn bè", "Tập thể dục", "Làm việc cá nhân"]
        },
        {
            question: "Người yêu thích uống gì nhất?",
            options: ["Trà sữa", "Cà phê", "Nước ép", "Sinh tố", "Nước lọc", "Soda"]
        },
        {
            question: "Phong cách thời trang của người yêu?",
            options: ["Năng động", "Thanh lịch", "Đơn giản", "Cá tính", "Dễ thương", "Sexy"]
        }
    ],

    // ============================================
    // DAILY CHALLENGES
    // ============================================
    dailyChallenges: [
        {
            title: "Bữa sáng bất ngờ",
            description: "Chuẩn bị bữa sáng cho người yêu trước khi họ thức dậy",
            icon: "🍳",
            points: 50
        },
        {
            title: "Lời khen ngọt ngào",
            description: "Nói 5 lời khen khác nhau cho người yêu trong ngày hôm nay",
            icon: "💕",
            points: 30
        },
        {
            title: "Selfie cùng nhau",
            description: "Chụp 3 tấm ảnh selfie ở 3 địa điểm khác nhau",
            icon: "📸",
            points: 40
        },
        {
            title: "Thư tình bí mật",
            description: "Viết một lá thư tình nhỏ và giấu ở nơi người yêu sẽ tìm thấy",
            icon: "💌",
            points: 50
        },
        {
            title: "Nấu ăn cùng nhau",
            description: "Cùng nhau nấu một món ăn mới chưa từng thử",
            icon: "👨‍🍳",
            points: 60
        },
        {
            title: "Cuộc gọi dài",
            description: "Gọi điện nói chuyện ít nhất 30 phút (nếu ở xa)",
            icon: "📞",
            points: 30
        },
        {
            title: "Massage thư giãn",
            description: "Massage cho người yêu ít nhất 15 phút",
            icon: "💆",
            points: 40
        },
        {
            title: "Xem phim marathon",
            description: "Cùng xem 2 bộ phim liên tiếp ở nhà",
            icon: "🎬",
            points: 40
        },
        {
            title: "Đi dạo lãng mạn",
            description: "Đi dạo cùng nhau ít nhất 30 phút, nắm tay suốt đường",
            icon: "🚶‍♂️",
            points: 35
        },
        {
            title: "Kỷ niệm số",
            description: "Tạo một album ảnh kỷ niệm trên điện thoại",
            icon: "🖼️",
            points: 45
        },
        {
            title: "Kiêng điện thoại",
            description: "Không dùng điện thoại khi ở bên nhau trong 2 giờ",
            icon: "📵",
            points: 50
        },
        {
            title: "Học điều mới",
            description: "Cùng học một điều gì đó mới (nhảy, nấu ăn, ngôn ngữ...)",
            icon: "📚",
            points: 60
        },
        {
            title: "Ôm 10 phút",
            description: "Ôm nhau im lặng trong 10 phút không làm gì khác",
            icon: "🤗",
            points: 30
        },
        {
            title: "Date đêm khuya",
            description: "Cùng thức khuya xem sao hoặc nói chuyện đến đêm",
            icon: "🌙",
            points: 45
        }
    ]
};

// Make it globally available
window.QuestionsDB = QuestionsDB;
