// ============================================================
// NGÂN HÀNG ĐỀ THI TIẾNG VIỆT LỚP 1 - HỌC KỲ 2
// Chương trình Cánh Diều - Tập 2
// Biên soạn theo SGK Tiếng Việt 1 Tập 2 - NXB ĐHSP
// ============================================================

const EXAM_BANK = {

  // ============================================================
  // ĐỀ 1: ĐỀ THI CUỐI HỌC KỲ 2 - MỨC CƠ BẢN
  // ============================================================
  de1: {
    id: "de1",
    title: "Đề 1 – Kiểm tra cuối HK2 (Cơ bản)",
    description: "Đề kiểm tra tổng hợp kiến thức học kỳ 2 – Mức độ cơ bản",
    time: 35,
    totalScore: 10,
    questions: [
      // PHẦN 1: ĐỌC HIỂU (3 điểm)
      {
        id: "d1q1",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn văn sau và trả lời câu hỏi:\n\n\"Mùa xuân, cây cối đâm chồi nảy lộc. Hoa đào nở đỏ rực. Trẻ em vui đùa dưới sân trường.\"\n\nMùa nào được nhắc đến trong đoạn văn?",
        options: ["Mùa hè", "Mùa xuân", "Mùa thu", "Mùa đông"],
        answer: 1,
        explanation: "Đoạn văn mở đầu bằng 'Mùa xuân' nên mùa được nhắc đến là mùa xuân."
      },
      {
        id: "d1q2",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Trong đoạn văn trên, hoa gì nở đỏ rực?",
        options: ["Hoa mai", "Hoa hồng", "Hoa đào", "Hoa cúc"],
        answer: 2,
        explanation: "Đoạn văn ghi rõ 'Hoa đào nở đỏ rực'."
      },
      {
        id: "d1q3",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu sau:\n\n\"Bé Lan chăm học, được cô giáo khen.\"\n\nBé Lan được ai khen?",
        options: ["Bố mẹ", "Bạn bè", "Cô giáo", "Ông bà"],
        answer: 2,
        explanation: "Câu văn nói rõ 'được cô giáo khen'."
      },
      {
        id: "d1q4",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn thơ:\n\n\"Con chim hót trên cành\nTiếng hót trong và vang\nNghe mãi không biết chán\nHát mừng buổi sáng nay\"\n\nCon chim hót ở đâu?",
        options: ["Trên mái nhà", "Trên cành cây", "Dưới đất", "Trong lồng"],
        answer: 1,
        explanation: "Bài thơ viết 'Con chim hót trên cành' tức là trên cành cây."
      },
      {
        id: "d1q5",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Câu nào dưới đây là câu hỏi?",
        options: [
          "Bạn Nam học rất giỏi.",
          "Hôm nay trời đẹp quá!",
          "Bạn tên là gì?",
          "Chúng ta cùng đi học."
        ],
        answer: 2,
        explanation: "Câu hỏi là câu dùng để hỏi, thường kết thúc bằng dấu chấm hỏi (?). 'Bạn tên là gì?' là câu hỏi."
      },
      {
        id: "d1q6",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu:\n\"Đàn cá bơi tung tăng dưới suối.\"\n\nĐàn cá đang làm gì?",
        options: ["Nhảy lên bờ", "Bơi dưới suối", "Ăn cỏ", "Ngủ trong hang"],
        answer: 1,
        explanation: "Câu văn nói 'Đàn cá bơi tung tăng dưới suối'."
      },

      // PHẦN 2: LUYỆN TỪ VÀ CÂU (3 điểm)
      {
        id: "d1q7",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây chỉ người thân trong gia đình?",
        options: ["Bàn ghế", "Ông bà", "Sách vở", "Hoa quả"],
        answer: 1,
        explanation: "'Ông bà' là từ chỉ người thân trong gia đình."
      },
      {
        id: "d1q8",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây trái nghĩa với từ \"ngoan\"?",
        options: ["Hiền", "Hư", "Chăm", "Giỏi"],
        answer: 1,
        explanation: "'Hư' là từ trái nghĩa với 'ngoan'."
      },
      {
        id: "d1q9",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Điền từ thích hợp vào chỗ trống:\n\"Con mèo ___ to và tròn.\"",
        options: ["chạy", "có đôi mắt", "ăn cơm", "học bài"],
        answer: 1,
        explanation: "'Con mèo có đôi mắt to và tròn.' là câu hoàn chỉnh và có nghĩa."
      },
      {
        id: "d1q10",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu nào dưới đây viết đúng chính tả?",
        options: [
          "con chim hót hay",
          "Con chim hót hay.",
          "Con chim hót hay",
          "con Chim hót hay."
        ],
        answer: 1,
        explanation: "Câu đúng phải viết hoa chữ đầu câu và kết thúc bằng dấu chấm: 'Con chim hót hay.'"
      },
      {
        id: "d1q11",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây chỉ hoạt động?",
        options: ["Cánh đồng", "Xanh biếc", "Nhảy dây", "Ngôi trường"],
        answer: 2,
        explanation: "'Nhảy dây' là từ chỉ hoạt động (động từ)."
      },
      {
        id: "d1q12",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Dấu câu nào dùng để kết thúc câu kể?",
        options: ["Dấu chấm hỏi (?)", "Dấu chấm than (!)", "Dấu chấm (.)", "Dấu phẩy (,)"],
        answer: 2,
        explanation: "Dấu chấm (.) dùng để kết thúc câu kể (câu trần thuật)."
      },

      // PHẦN 3: CHÍNH TẢ - VẦN (2 điểm)
      {
        id: "d1q13",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào dưới đây có vần \"ươi\"?",
        options: ["Cái bàn", "Mười", "Mặt trời", "Con cò"],
        answer: 1,
        explanation: "'Mười' có vần 'ươi'."
      },
      {
        id: "d1q14",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Chọn từ viết đúng chính tả:",
        options: ["con sâu", "con xâu", "con sậu", "kon sâu"],
        answer: 0,
        explanation: "'Con sâu' viết với chữ 's' là đúng chính tả."
      },
      {
        id: "d1q15",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào dưới đây có âm đầu \"tr\"?",
        options: ["Chim", "Trăng", "Sao", "Đêm"],
        answer: 1,
        explanation: "'Trăng' có âm đầu là 'tr'."
      },
      {
        id: "d1q16",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Tiếng \"hươu\" gồm những âm nào?",
        options: ["h + ươu", "h + iêu", "h + uơi", "h + ươi"],
        answer: 0,
        explanation: "Tiếng 'hươu' gồm âm đầu 'h' và vần 'ươu'."
      },

      // PHẦN 4: TẬP LÀM VĂN (2 điểm)
      {
        id: "d1q17",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Đề bài: \"Viết 1-2 câu về gia đình em.\"\n\nĐoạn văn nào dưới đây đúng và hay nhất?",
        options: [
          "nhà em có bố mẹ và em",
          "Gia đình em có bốn người: bố, mẹ, anh và em. Em rất yêu gia đình.",
          "Em có gia đình rất nhiều người.",
          "Gia đình là bố mẹ anh chị em."
        ],
        answer: 1,
        explanation: "Đoạn văn hay cần: viết hoa đầu câu, có dấu câu đúng, diễn đạt rõ ràng và có cảm xúc."
      },
      {
        id: "d1q18",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Muốn chào hỏi thầy/cô giáo, em nói:",
        options: [
          "Thầy/Cô ơi!",
          "Em chào thầy/cô ạ!",
          "Xin chào!",
          "Thầy/Cô đi đâu đó?"
        ],
        answer: 1,
        explanation: "Lời chào lịch sự với thầy cô là 'Em chào thầy/cô ạ!' – có thể hiện sự tôn trọng."
      },
      {
        id: "d1q19",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Câu nào dưới đây là câu hoàn chỉnh (có đủ ý)?",
        options: [
          "Bầu trời xanh",
          "Con mèo nhà em",
          "Bầu trời hôm nay trong xanh và đẹp.",
          "Rất đẹp và trong"
        ],
        answer: 2,
        explanation: "Câu hoàn chỉnh phải có chủ ngữ và vị ngữ: 'Bầu trời hôm nay trong xanh và đẹp.' là câu đầy đủ."
      },
      {
        id: "d1q20",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Khi muốn xin lỗi bạn, em nói:",
        options: [
          "Thôi được rồi!",
          "Tớ xin lỗi cậu nhé!",
          "Không phải tại tớ đâu!",
          "Cậu tự làm vỡ đấy!"
        ],
        answer: 1,
        explanation: "'Tớ xin lỗi cậu nhé!' là lời xin lỗi chân thành và lịch sự."
      }
    ]
  },

  // ============================================================
  // ĐỀ 2: ĐỀ THI CUỐI HỌC KỲ 2 - MỨC NÂNG CAO
  // ============================================================
  de2: {
    id: "de2",
    title: "Đề 2 – Kiểm tra cuối HK2 (Nâng cao)",
    description: "Đề kiểm tra tổng hợp học kỳ 2 – Mức độ nâng cao",
    time: 40,
    totalScore: 10,
    questions: [
      {
        id: "d2q1",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc bài thơ sau:\n\n\"Bé ngủ ngon lành\nGiấc mơ thật đẹp\nMẹ ngồi bên cạnh\nQuạt cho bé mát\"\n\nTrong bài thơ, mẹ đang làm gì?",
        options: ["Đọc sách cho bé nghe", "Hát ru cho bé ngủ", "Quạt cho bé mát", "Kể chuyện cho bé"],
        answer: 2,
        explanation: "Bài thơ viết 'Quạt cho bé mát' – mẹ đang quạt cho bé."
      },
      {
        id: "d2q2",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Bài thơ trên nói về tình cảm gì?",
        options: ["Tình bạn bè", "Tình thầy trò", "Tình mẹ con", "Tình anh em"],
        answer: 2,
        explanation: "Hình ảnh mẹ ngồi quạt cho con ngủ thể hiện tình mẹ con sâu nặng."
      },
      {
        id: "d2q3",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn văn:\n\n\"Sáng sớm, mặt trời mọc đằng đông, chiếu những tia nắng vàng xuống vạn vật. Chim chóc líu lo hót. Hoa cỏ lung linh trong sương mai.\"\n\nMặt trời mọc ở hướng nào?",
        options: ["Hướng Tây", "Hướng Nam", "Hướng Đông", "Hướng Bắc"],
        answer: 2,
        explanation: "Đoạn văn ghi rõ 'mặt trời mọc đằng đông' – tức hướng Đông."
      },
      {
        id: "d2q4",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Trong đoạn văn trên, buổi nào trong ngày được miêu tả?",
        options: ["Buổi trưa", "Buổi chiều", "Buổi tối", "Buổi sáng sớm"],
        answer: 3,
        explanation: "Đoạn văn bắt đầu bằng 'Sáng sớm' và có hình ảnh sương mai."
      },
      {
        id: "d2q5",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đoạn văn trên có mấy câu?",
        options: ["1 câu", "2 câu", "3 câu", "4 câu"],
        answer: 2,
        explanation: "Đoạn văn có 3 câu: (1)Sáng sớm...vạn vật. (2)Chim chóc...hót. (3)Hoa cỏ...sương mai."
      },
      {
        id: "d2q6",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu:\n\"Chú bộ đội đứng gác suốt đêm để bảo vệ bình yên cho nhân dân.\"\n\nChú bộ đội làm gì suốt đêm?",
        options: ["Ngủ nghỉ", "Đứng gác", "Tuần tra", "Tập luyện"],
        answer: 1,
        explanation: "Câu văn ghi rõ 'Chú bộ đội đứng gác suốt đêm'."
      },

      // PHẦN 2: LUYỆN TỪ VÀ CÂU
      {
        id: "d2q7",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây là từ chỉ màu sắc?",
        options: ["Chạy nhảy", "Tím biếc", "Ngôi nhà", "Học bài"],
        answer: 1,
        explanation: "'Tím biếc' là từ chỉ màu sắc (tính từ chỉ màu)."
      },
      {
        id: "d2q8",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Chọn từ đồng nghĩa với từ \"vui\":",
        options: ["Buồn", "Khóc", "Vui vẻ", "Lo lắng"],
        answer: 2,
        explanation: "'Vui vẻ' là từ đồng nghĩa (cùng nghĩa) với 'vui'."
      },
      {
        id: "d2q9",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Điền từ thích hợp:\n\"Bầu trời mùa thu ___ và trong xanh.\"",
        options: ["ồn ào", "cao vút", "tối tăm", "ẩm ướt"],
        answer: 1,
        explanation: "Bầu trời mùa thu thường được miêu tả là 'cao vút và trong xanh'."
      },
      {
        id: "d2q10",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu \"Ôi, hoa đẹp quá!\" là loại câu gì?",
        options: ["Câu kể", "Câu hỏi", "Câu cảm", "Câu khiến"],
        answer: 2,
        explanation: "Câu có dấu chấm than và thể hiện cảm xúc là câu cảm thán (câu cảm)."
      },
      {
        id: "d2q11",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Sắp xếp các từ thành câu đúng:\n\"trường / em / đến / sáng / Mỗi / học\"",
        options: [
          "Mỗi sáng em đến trường học.",
          "Em đến học trường mỗi sáng.",
          "Học trường mỗi sáng em đến.",
          "Mỗi em sáng học đến trường."
        ],
        answer: 0,
        explanation: "'Mỗi sáng em đến trường học.' là câu đúng ngữ pháp và tự nhiên nhất."
      },
      {
        id: "d2q12",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây viết đúng chính tả?",
        options: ["sân trường", "xân trường", "săn trường", "san trường"],
        answer: 0,
        explanation: "'Sân trường' viết với 's' là đúng chính tả."
      },

      // PHẦN 3: CHÍNH TẢ - VẦN
      {
        id: "d2q13",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào dưới đây có vần \"ươn\"?",
        options: ["Vườn cây", "Cái ghế", "Bông hoa", "Cuốn sách"],
        answer: 0,
        explanation: "'Vườn' có vần 'ươn' (vườn cây)."
      },
      {
        id: "d2q14",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Tiếng \"nghề\" gồm âm đầu nào?",
        options: ["n", "ng", "ngh", "nh"],
        answer: 2,
        explanation: "Tiếng 'nghề' có âm đầu là 'ngh' (trước e, ê, i thì viết 'ngh')."
      },
      {
        id: "d2q15",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào dưới đây có thanh hỏi?",
        options: ["Cá vàng", "Cả nhà", "Cà phê", "Ca hát"],
        answer: 1,
        explanation: "'Cả' có thanh hỏi (dấu hỏi ~)."
      },
      {
        id: "d2q16",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Chọn cách viết đúng:",
        options: ["con Sông", "Con sông", "con sông.", "Con sông."],
        answer: 3,
        explanation: "Câu phải viết hoa chữ đầu và kết thúc bằng dấu chấm. Đây là câu ngắn không có vị ngữ, nhưng nếu là tên riêng thì viết hoa. Chọn 'Con sông.' – viết đúng quy tắc đầu câu."
      },

      // PHẦN 4: TẬP LÀM VĂN
      {
        id: "d2q17",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Đoạn văn nào viết về con vật nuôi hay nhất?",
        options: [
          "Em có con mèo tên Mimi. Mimi có bộ lông trắng mượt. Em rất thích chơi với Mimi.",
          "con mèo nhà em tên là mimi nó có lông trắng",
          "Em nuôi mèo tên Mimi.",
          "Mèo nhà em tên Mimi rất đẹp bộ lông trắng mượt."
        ],
        answer: 0,
        explanation: "Đoạn văn hay cần: viết hoa đầu câu, có dấu câu đúng, diễn đạt mạch lạc và có cảm xúc cá nhân."
      },
      {
        id: "d2q18",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Khi nhận quà từ người lớn, em nên nói gì?",
        options: [
          "Cho con thêm cái nữa đi!",
          "Con cảm ơn ạ!",
          "Cái này con đã có rồi.",
          "Con không thích cái này."
        ],
        answer: 1,
        explanation: "Nói 'Con cảm ơn ạ!' thể hiện sự biết ơn và lịch sự với người lớn."
      },
      {
        id: "d2q19",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Câu nào dưới đây tả đúng về mùa hè?",
        options: [
          "Mùa hè trời rét cắt da.",
          "Mùa hè hoa đào nở đỏ rực.",
          "Mùa hè nắng nóng, ve kêu rộn ràng.",
          "Mùa hè lá vàng rơi đầy sân."
        ],
        answer: 2,
        explanation: "Mùa hè có đặc điểm: nắng nóng, ve kêu là đặc trưng đúng nhất."
      },
      {
        id: "d2q20",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Chủ đề \"Trường học\" có thể viết về điều gì?",
        options: [
          "Chỉ viết về thầy cô giáo",
          "Chỉ viết về sân trường",
          "Có thể viết về lớp học, thầy cô, bạn bè, sân trường...",
          "Chỉ viết về môn học yêu thích"
        ],
        answer: 2,
        explanation: "Chủ đề 'Trường học' rộng, có thể viết về nhiều sự vật, con người liên quan đến trường."
      }
    ]
  },

  // ============================================================
  // ĐỀ 3: ÔN TẬP CHỦ ĐỀ - CÁC MÙA TRONG NĂM
  // ============================================================
  de3: {
    id: "de3",
    title: "Đề 3 – Ôn tập chủ đề \"Bốn mùa\"",
    description: "Đề ôn tập chủ đề Bốn mùa – Thiên nhiên xung quanh em",
    time: 30,
    totalScore: 10,
    questions: [
      {
        id: "d3q1",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Bài thơ \"Hạt gạo làng ta\" (Trần Đăng Khoa) nhắc đến mùa nào?",
        options: ["Mùa xuân", "Mùa hè", "Mùa thu", "Cả bốn mùa"],
        answer: 3,
        explanation: "Bài thơ của Trần Đăng Khoa nhắc đến cả bốn mùa trong năm qua hình ảnh hạt gạo."
      },
      {
        id: "d3q2",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn:\n\"Mùa thu đến. Lá vàng rơi rụng đầy sân. Gió heo may thổi nhẹ. Không khí mát mẻ, trong lành.\"\n\nMùa thu có đặc điểm gì?",
        options: [
          "Nóng bức, oi ả",
          "Lạnh giá, tuyết rơi",
          "Lá vàng rơi, gió heo may, mát mẻ",
          "Mưa nhiều, lũ lụt"
        ],
        answer: 2,
        explanation: "Đoạn văn miêu tả mùa thu với lá vàng rơi, gió heo may và không khí mát mẻ."
      },
      {
        id: "d3q3",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Loài hoa nào thường nở vào mùa xuân ở miền Bắc?",
        options: ["Hoa mai vàng", "Hoa đào hồng", "Hoa sen", "Hoa hướng dương"],
        answer: 1,
        explanation: "Hoa đào hồng thường nở vào mùa xuân ở miền Bắc Việt Nam."
      },
      {
        id: "d3q4",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Con vật nào thường kêu vào mùa hè?",
        options: ["Con dế", "Con ve sầu", "Con ếch", "Con chim"],
        answer: 1,
        explanation: "Con ve sầu (ve) thường kêu rộn ràng vào mùa hè."
      },
      {
        id: "d3q5",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Tết Nguyên Đán thường rơi vào mùa nào?",
        options: ["Mùa hè", "Mùa thu", "Mùa xuân", "Mùa đông"],
        answer: 2,
        explanation: "Tết Nguyên Đán là Tết đầu năm mới, rơi vào đầu mùa xuân."
      },
      {
        id: "d3q6",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "\"Mùa đông lạnh giá\" – Từ nào trong câu chỉ đặc điểm của mùa đông?",
        options: ["Mùa đông", "Lạnh giá", "Cả hai từ", "Không có từ nào"],
        answer: 1,
        explanation: "'Lạnh giá' là từ chỉ đặc điểm (tính từ) của mùa đông."
      },

      // PHẦN 2
      {
        id: "d3q7",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Điền từ còn thiếu:\n\"Mùa hè, học sinh được nghỉ ___.\"",
        options: ["Tết", "hè", "đông", "xuân"],
        answer: 1,
        explanation: "Mùa hè, học sinh được nghỉ hè – nghỉ hè tương ứng với mùa hè."
      },
      {
        id: "d3q8",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào miêu tả đúng mùa xuân?",
        options: ["Oi bức", "Đâm chồi nảy lộc", "Lá rụng vàng", "Gió rét căm căm"],
        answer: 1,
        explanation: "'Đâm chồi nảy lộc' là hình ảnh đặc trưng của mùa xuân – cây cối đâm chồi mới."
      },
      {
        id: "d3q9",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu nào dưới đây có hình ảnh liên quan đến mùa đông?",
        options: [
          "Ve kêu rộn rã trên cây phượng.",
          "Hoa đào hé nở đón xuân về.",
          "Em khoác áo ấm ra đường đi học.",
          "Lá vàng bay bay đầy sân trường."
        ],
        answer: 2,
        explanation: "'Em khoác áo ấm' là hình ảnh điển hình của mùa đông lạnh giá."
      },
      {
        id: "d3q10",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Trong câu \"Mùa thu lá vàng bay\", từ nào là từ chỉ màu sắc?",
        options: ["Mùa thu", "Lá", "Vàng", "Bay"],
        answer: 2,
        explanation: "'Vàng' là từ chỉ màu sắc trong câu này."
      },
      {
        id: "d3q11",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Chọn từ thích hợp điền vào: \"Mùa hè, em thích đi ___ ở biển.\"",
        options: ["trượt tuyết", "tắm biển", "trượt băng", "đắp chăn"],
        answer: 1,
        explanation: "Mùa hè đi tắm biển là hoạt động phù hợp và thường thấy."
      },
      {
        id: "d3q12",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu nào dưới đây viết đúng chính tả và đúng ngữ pháp?",
        options: [
          "mùa xuân đến rồi!",
          "Mùa xuân đến rồi!",
          "Mùa Xuân đến rồi!",
          "Mùa xuân Đến rồi!"
        ],
        answer: 1,
        explanation: "Viết hoa chữ đầu câu, không viết hoa giữa câu trừ tên riêng: 'Mùa xuân đến rồi!'"
      },

      // PHẦN 3
      {
        id: "d3q13",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ \"suối\" có vần là gì?",
        options: ["uôi", "uối", "ươi", "uoi"],
        answer: 1,
        explanation: "Tiếng 'suối' có vần là 'uối' (u-ô-i với thanh sắc)."
      },
      {
        id: "d3q14",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Chọn từ viết đúng chính tả để điền vào: \"Con ___ đang bơi dưới ao.\"",
        options: ["vịt", "vịch", "vịc", "bịt"],
        answer: 0,
        explanation: "'Vịt' viết với 'v' và kết thúc bằng 't' là đúng chính tả."
      },
      {
        id: "d3q15",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Âm \"gh\" đứng trước chữ nào?",
        options: ["a, o, u", "e, ê, i", "ă, â", "ia, ua"],
        answer: 1,
        explanation: "Âm 'gh' chỉ đứng trước các nguyên âm e, ê, i. Ví dụ: ghế, ghi, ghé."
      },
      {
        id: "d3q16",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào có vần \"ươi\" giống từ \"tươi\"?",
        options: ["bướm", "mười", "buồi", "tưới"],
        answer: 1,
        explanation: "'Mười' cũng có vần 'ười' tương tự 'tươi' (đều có vần ươi)."
      },

      // PHẦN 4
      {
        id: "d3q17",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Em thích mùa nào nhất? Câu trả lời nào thể hiện đúng cách nói cảm xúc cá nhân?",
        options: [
          "Mùa hè.",
          "Em thích mùa hè vì được nghỉ học.",
          "Mùa hè nóng.",
          "Tất cả các mùa."
        ],
        answer: 1,
        explanation: "Câu trả lời đầy đủ nhất là nêu mùa mình thích và lý do tại sao."
      },
      {
        id: "d3q18",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Điền vào chỗ trống để hoàn thành câu:\n\"Mùa xuân, em cùng gia đình đi ___.\"",
        options: ["ngủ", "chơi hội xuân", "đi làm", "đi học thêm"],
        answer: 1,
        explanation: "Mùa xuân có các hoạt động lễ hội, đi hội xuân là hoạt động phù hợp."
      },
      {
        id: "d3q19",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Đoạn văn nào tả mùa hè đúng và hay nhất?",
        options: [
          "Mùa hè có nắng. Trẻ em vui.",
          "Mùa hè nắng chói chang. Ve kêu inh ỏi trên những tán cây xanh. Em được nghỉ hè và đi tắm biển.",
          "mùa hè em đi biển và ăn kem",
          "Mùa hè là mùa trẻ em thích nhất đi biển và ăn kem và vui chơi rất vui."
        ],
        answer: 1,
        explanation: "Đoạn văn 2 viết đúng chính tả, có hình ảnh cụ thể (ve kêu, tán cây xanh) và diễn đạt mạch lạc."
      },
      {
        id: "d3q20",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Khi gặp người lớn hơn tuổi, em chào như thế nào?",
        options: [
          "Gật đầu im lặng",
          "Chào bạn!",
          "Cháu chào ông/bà/chú/bác/cô/dì ạ!",
          "Ơi!"
        ],
        answer: 2,
        explanation: "Lời chào lịch sự với người lớn cần có chủ ngữ và tiếng xưng hô phù hợp."
      }
    ]
  },

  // ============================================================
  // ĐỀ 4: KIỂM TRA GIỮA HỌC KỲ 2
  // ============================================================
  de4: {
    id: "de4",
    title: "Đề 4 – Kiểm tra giữa HK2",
    description: "Đề kiểm tra giữa học kỳ 2 – Tổng hợp âm vần và đọc hiểu",
    time: 30,
    totalScore: 10,
    questions: [
      {
        id: "d4q1",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn:\n\"Bé Hà có chú mèo con rất đáng yêu. Chú mèo có bộ lông vàng óng. Mỗi buổi sáng, chú mèo ngồi sưởi nắng trên cửa sổ.\"\n\nChú mèo của bé Hà có màu lông gì?",
        options: ["Trắng muốt", "Đen bóng", "Vàng óng", "Xám tro"],
        answer: 2,
        explanation: "Đoạn văn ghi rõ 'Chú mèo có bộ lông vàng óng'."
      },
      {
        id: "d4q2",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Mỗi buổi sáng, chú mèo làm gì?",
        options: [
          "Chạy nhảy ngoài sân",
          "Ngủ trong nhà",
          "Ngồi sưởi nắng trên cửa sổ",
          "Bắt chuột trong bếp"
        ],
        answer: 2,
        explanation: "Đoạn văn viết 'Mỗi buổi sáng, chú mèo ngồi sưởi nắng trên cửa sổ'."
      },
      {
        id: "d4q3",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đoạn văn về chú mèo có mấy câu?",
        options: ["2 câu", "3 câu", "4 câu", "5 câu"],
        answer: 1,
        explanation: "Đoạn văn có 3 câu: (1)Bé Hà...(2)Chú mèo...(3)Mỗi buổi sáng..."
      },
      {
        id: "d4q4",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu thơ:\n\"Quê hương là chùm khế ngọt\nCho con trèo hái mỗi ngày\"\n(Đỗ Trung Quân)\n\nHình ảnh quê hương được so sánh với gì?",
        options: ["Cánh đồng lúa", "Chùm khế ngọt", "Con đường làng", "Dòng sông quê"],
        answer: 1,
        explanation: "Tác giả so sánh quê hương với 'chùm khế ngọt' – hình ảnh gần gũi, thân thương."
      },
      {
        id: "d4q5",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu:\n\"Em học bài chăm chỉ để được điểm mười.\"\n\nEm học chăm chỉ để làm gì?",
        options: [
          "Để được đi chơi",
          "Để được điểm mười",
          "Để bố mẹ vui",
          "Để không bị phạt"
        ],
        answer: 1,
        explanation: "Câu văn nói rõ mục đích: 'để được điểm mười'."
      },
      {
        id: "d4q6",
        type: "multiple_choice",
        part: "Phần 1: Đọc hiểu",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc đoạn:\n\"Trường em có vườn hoa rất đẹp. Hoa hồng đỏ thắm. Hoa cúc vàng tươi. Buổi sáng, hương hoa thơm ngát cả sân trường.\"\n\nĐoạn văn miêu tả điều gì?",
        options: [
          "Lớp học của em",
          "Vườn hoa trường em",
          "Buổi sáng đi học",
          "Các loài hoa"
        ],
        answer: 1,
        explanation: "Câu đầu giới thiệu chủ đề: 'Trường em có vườn hoa rất đẹp' – toàn đoạn nói về vườn hoa trường."
      },

      // PHẦN 2
      {
        id: "d4q7",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào dưới đây là từ chỉ nghề nghiệp?",
        options: ["Siêng năng", "Bác sĩ", "Trường học", "Khám bệnh"],
        answer: 1,
        explanation: "'Bác sĩ' là từ chỉ nghề nghiệp (danh từ chỉ người theo nghề)."
      },
      {
        id: "d4q8",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Điền từ phù hợp: \"Chú bộ đội rất ___ và dũng cảm.\"",
        options: ["lười biếng", "nhút nhát", "kiên cường", "ốm yếu"],
        answer: 2,
        explanation: "'Kiên cường' là từ phù hợp để miêu tả phẩm chất của chú bộ đội."
      },
      {
        id: "d4q9",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu nào dưới đây có dùng dấu phẩy đúng?",
        options: [
          "Em học Toán, Tiếng Việt và Tự nhiên Xã hội.",
          "Em học Toán Tiếng Việt, và Tự nhiên Xã hội.",
          "Em học, Toán Tiếng Việt và Tự nhiên Xã hội.",
          "Em, học Toán Tiếng Việt và Tự nhiên Xã hội."
        ],
        answer: 0,
        explanation: "Dấu phẩy dùng để ngăn cách các từ trong liệt kê: 'Toán, Tiếng Việt và...' là đúng."
      },
      {
        id: "d4q10",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Từ nào là từ chỉ phương tiện giao thông?",
        options: ["Bến xe", "Xe đạp", "Đường phố", "Tài xế"],
        answer: 1,
        explanation: "'Xe đạp' là từ chỉ phương tiện giao thông."
      },
      {
        id: "d4q11",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "\"Em rất ___ khi được điểm mười.\" Điền từ thích hợp:",
        options: ["buồn", "lo lắng", "vui sướng", "tức giận"],
        answer: 2,
        explanation: "'Vui sướng' là cảm xúc phù hợp khi được điểm mười."
      },
      {
        id: "d4q12",
        type: "multiple_choice",
        part: "Phần 2: Luyện từ và câu",
        partColor: "#4CAF50",
        score: 0.5,
        question: "Câu nào sau đây là câu kể (câu trần thuật)?",
        options: [
          "Bạn ơi, cho tớ mượn bút nhé!",
          "Sao bạn lại làm vậy?",
          "Bông hoa này đẹp quá!",
          "Hôm nay trời nắng đẹp."
        ],
        answer: 3,
        explanation: "'Hôm nay trời nắng đẹp.' kết thúc bằng dấu chấm, dùng để kể/thông báo – là câu kể."
      },

      // PHẦN 3
      {
        id: "d4q13",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ \"khuya\" có vần là gì?",
        options: ["uya", "ua", "ia", "uya"],
        answer: 0,
        explanation: "Tiếng 'khuya' có vần là 'uya'."
      },
      {
        id: "d4q14",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Chọn từ viết đúng:",
        options: ["con giế", "con giế", "con giếng", "con giêng"],
        answer: 2,
        explanation: "'Con giếng' là từ đúng chính tả."
      },
      {
        id: "d4q15",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào dưới đây có âm cuối là \"ng\"?",
        options: ["Con kiến", "Cái bàn", "Vầng trăng", "Hoa sen"],
        answer: 2,
        explanation: "'Trăng' có âm cuối là 'ng' (tr-ă-ng)."
      },
      {
        id: "d4q16",
        type: "multiple_choice",
        part: "Phần 3: Chính tả – Vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Điền chữ \"s\" hay \"x\" vào chỗ trống:\n\"Buổi ___ áng, em đến trường học.\" (điền âm đầu cho tiếng 'áng')",
        options: ["s", "x", "Cả hai đều được", "Không điền được"],
        answer: 0,
        explanation: "'Buổi sáng' viết với 's': s-á-ng. Âm 's' đứng trước nguyên âm 'a'."
      },

      // PHẦN 4
      {
        id: "d4q17",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Em viết thiệp chúc mừng sinh nhật bạn. Câu chúc nào hay nhất?",
        options: [
          "Chúc mừng sinh nhật.",
          "Chúc bạn sinh nhật vui vẻ, luôn học giỏi và mạnh khoẻ nhé!",
          "Happy Birthday!",
          "Bạn thêm một tuổi rồi."
        ],
        answer: 1,
        explanation: "Lời chúc hay cần có đầy đủ lời chúc chân thành và thân thiện bằng tiếng Việt."
      },
      {
        id: "d4q18",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Câu văn nào tả người hay nhất?",
        options: [
          "Bà nội em có tóc.",
          "Bà nội em có mái tóc bạc trắng, nụ cười hiền từ và đôi mắt sáng.",
          "Bà nội em già rồi.",
          "Bà nội em tóc bạc mắt sáng."
        ],
        answer: 1,
        explanation: "Câu tả người hay cần có chi tiết cụ thể về ngoại hình và cảm nhận: tóc bạc, nụ cười, đôi mắt."
      },
      {
        id: "d4q19",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Khi bị lạc ở siêu thị, em cần làm gì?",
        options: [
          "Ngồi khóc một mình",
          "Chạy khắp nơi tìm",
          "Đứng yên tại chỗ hoặc nhờ nhân viên giúp đỡ",
          "Đi ra ngoài siêu thị"
        ],
        answer: 2,
        explanation: "Khi bị lạc, cần đứng yên hoặc nhờ người lớn giúp – đây là kỹ năng an toàn quan trọng."
      },
      {
        id: "d4q20",
        type: "multiple_choice",
        part: "Phần 4: Tập làm văn",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Đề bài yêu cầu: \"Viết 2-3 câu về con vật em yêu thích.\"\nCâu trả lời nào đúng yêu cầu đề?",
        options: [
          "Con chó.",
          "Em thích con chó. Chó nhà em tên là Milo. Milo rất thông minh và trung thành.",
          "Em thích rất nhiều con vật trong đó có chó mèo thỏ gà vịt và các loài khác.",
          "Con vật em thích là chó vì chó dễ thương và đáng yêu và chạy nhanh."
        ],
        answer: 1,
        explanation: "Đáp án 2 đủ 2-3 câu, mỗi câu một ý, viết hoa đầu câu, có dấu chấm câu đúng."
      }
    ]
  },

  // ============================================================
  // ĐỀ 5: ÔN TẬP VẦN VÀ CHÍNH TẢ CHUYÊN SÂU
  // ============================================================
  de5: {
    id: "de5",
    title: "Đề 5 – Ôn tập Vần và Chính tả",
    description: "Đề ôn tập chuyên sâu về vần, âm, chính tả Tiếng Việt lớp 1",
    time: 25,
    totalScore: 10,
    questions: [
      {
        id: "d5q1",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào có vần \"iêu\"?",
        options: ["Yêu thương", "Diều sáo", "Chiều chiều", "Đều đặn"],
        answer: 1,
        explanation: "'Diều' có vần 'iêu'. Đây là vần có nguyên âm đôi iê + u."
      },
      {
        id: "d5q2",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào có vần \"ươu\"?",
        options: ["Con hươu", "Tươi sáng", "Mướp đắng", "Bướm bay"],
        answer: 0,
        explanation: "'Hươu' có vần 'ươu' – là vần khó trong chương trình lớp 1."
      },
      {
        id: "d5q3",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Tiếng \"chuyện\" có vần là gì?",
        options: ["uyên", "uyen", "yên", "iên"],
        answer: 0,
        explanation: "Tiếng 'chuyện' có vần 'uyên' (thanh nặng)."
      },
      {
        id: "d5q4",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ nào có vần \"ươc\"?",
        options: ["Ước mơ", "Buộc dây", "Muốn ăn", "Được rồi"],
        answer: 3,
        explanation: "'Được' có vần 'ược' (đ + ược) – vần 'ươc' có thanh nặng thành 'ược'."
      },
      {
        id: "d5q5",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Cặp từ nào có cùng vần?",
        options: [
          "hoa – hòa",
          "bàn – bán",
          "chân – trăn",
          "mưa – mừa"
        ],
        answer: 0,
        explanation: "'hoa' và 'hòa' đều có vần 'oa' (chỉ khác thanh điệu)."
      },
      {
        id: "d5q6",
        type: "multiple_choice",
        part: "Phần 1: Nhận biết vần",
        partColor: "#FF9800",
        score: 0.5,
        question: "Từ \"ngoài\" có vần là gì?",
        options: ["oai", "oài", "ngoai", "goai"],
        answer: 1,
        explanation: "Tiếng 'ngoài' có vần 'oài' (oa + i + thanh huyền)."
      },
      {
        id: "d5q7",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Điền \"c\" hay \"k\":\n\"Con ___ ì kêu\"\n(điền vào trước chữ 'ì')",
        options: ["c", "k", "Cả hai đều được", "Không điền được"],
        answer: 1,
        explanation: "Trước 'i, e, ê' phải dùng 'k'. Đây là 'con ki kêu' – con dế. Viết 'k' trước 'i'."
      },
      {
        id: "d5q8",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Từ nào dưới đây viết đúng chính tả?",
        options: ["quê hương", "que hương", "quê hưong", "qùe hương"],
        answer: 0,
        explanation: "'Quê hương' viết đúng chính tả với dấu huyền trên 'ê'."
      },
      {
        id: "d5q9",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Chọn từ viết đúng: \"___ vàng\" (loại kim loại quý)",
        options: ["vàn", "vàng", "vầng", "vảng"],
        answer: 1,
        explanation: "'Vàng' (kim loại quý) viết với 'ng' ở cuối và dấu huyền."
      },
      {
        id: "d5q10",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Từ nào viết sai chính tả?",
        options: ["con trâu", "hạt thóc", "con xâu", "cái liềm"],
        answer: 2,
        explanation: "'Con xâu' viết sai – đúng là 'con sâu' (viết với 's' không phải 'x')."
      },
      {
        id: "d5q11",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Điền \"d\", \"gi\" hay \"r\" vào chỗ trống:\n\"Con ___ ế đang kêu\"\n(điền âm đầu cho tiếng 'dế' – loài côn trùng)",
        options: ["d", "gi", "r", "Cả ba đều sai"],
        answer: 0,
        explanation: "'Con dế' – loài côn trùng hay kêu – âm đầu là 'd'. Viết đúng: 'con dế'."
      },
      {
        id: "d5q12",
        type: "multiple_choice",
        part: "Phần 2: Chính tả",
        partColor: "#E91E63",
        score: 0.5,
        question: "Câu nào sau đây viết đúng hoàn toàn?",
        options: [
          "em đi học cùng bạn nam.",
          "Em đi học cùng bạn Nam.",
          "Em đi Học cùng bạn Nam.",
          "em Đi học cùng bạn nam."
        ],
        answer: 1,
        explanation: "Viết hoa đầu câu, viết hoa tên riêng (Nam): 'Em đi học cùng bạn Nam.'"
      },
      {
        id: "d5q13",
        type: "multiple_choice",
        part: "Phần 3: Đọc và nhận biết",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đọc câu: \"Bé Hoa giúp mẹ nấu cơm.\"\n\nChủ ngữ của câu là gì?",
        options: ["Mẹ", "Nấu cơm", "Bé Hoa", "Giúp mẹ"],
        answer: 2,
        explanation: "Chủ ngữ là từ/cụm từ chỉ người/vật thực hiện hành động: 'Bé Hoa'."
      },
      {
        id: "d5q14",
        type: "multiple_choice",
        part: "Phần 3: Đọc và nhận biết",
        partColor: "#2196F3",
        score: 0.5,
        question: "Câu: \"Mùa xuân đến rồi!\"\nDấu câu nào ở cuối câu?",
        options: ["Dấu chấm", "Dấu hỏi", "Dấu chấm than", "Dấu phẩy"],
        answer: 2,
        explanation: "Cuối câu là dấu chấm than (!) thể hiện cảm xúc vui mừng."
      },
      {
        id: "d5q15",
        type: "multiple_choice",
        part: "Phần 3: Đọc và nhận biết",
        partColor: "#2196F3",
        score: 0.5,
        question: "Đoạn thơ:\n\"Ông mặt trời bé nhỏ\nMà sáng khắp muôn nơi\nHạt nắng vàng xinh đẹp\nNhảy múa khắp bầu trời\"\n\nTiếng \"trời\" có vần là gì?",
        options: ["ơi", "ời", "rời", "trời"],
        answer: 1,
        explanation: "Tiếng 'trời' có vần 'ời' (thanh huyền). Âm đầu: tr, vần: ời."
      },
      {
        id: "d5q16",
        type: "multiple_choice",
        part: "Phần 3: Đọc và nhận biết",
        partColor: "#2196F3",
        score: 0.5,
        question: "Trong bài thơ trên, ông mặt trời được miêu tả như thế nào?",
        options: [
          "To lớn và hùng vĩ",
          "Bé nhỏ nhưng sáng khắp muôn nơi",
          "Nóng bức và chói chang",
          "Buồn và cô đơn"
        ],
        answer: 1,
        explanation: "Bài thơ viết 'Ông mặt trời bé nhỏ / Mà sáng khắp muôn nơi' – bé nhỏ nhưng rất sáng."
      },
      {
        id: "d5q17",
        type: "multiple_choice",
        part: "Phần 4: Tổng hợp",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Câu văn nào dưới đây dùng đúng dấu câu?",
        options: [
          "Em ơi đi học thôi!",
          "Em ơi, đi học thôi!",
          "Em, ơi đi học thôi!",
          "Em ơi đi, học thôi!"
        ],
        answer: 1,
        explanation: "Dấu phẩy đứng sau tiếng gọi (Em ơi,) rồi mới đến nội dung câu."
      },
      {
        id: "d5q18",
        type: "multiple_choice",
        part: "Phần 4: Tổng hợp",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Từ nào dưới đây có số âm tiết (tiếng) nhiều hơn?",
        options: ["Học sinh", "Trường", "Lớp", "Bảng"],
        answer: 0,
        explanation: "'Học sinh' có 2 tiếng (âm tiết): Học / sinh. Các từ còn lại chỉ có 1 tiếng."
      },
      {
        id: "d5q19",
        type: "multiple_choice",
        part: "Phần 4: Tổng hợp",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Chọn từ điền vào chỗ trống:\n\"Bé ___ bài thơ rất hay.\"",
        options: ["vẽ", "đọc", "hát", "ném"],
        answer: 1,
        explanation: "Bài thơ thì phải 'đọc' hoặc 'học thuộc'. 'Đọc bài thơ' là cụm từ tự nhiên nhất."
      },
      {
        id: "d5q20",
        type: "multiple_choice",
        part: "Phần 4: Tổng hợp",
        partColor: "#9C27B0",
        score: 0.5,
        question: "Hoàn thành câu đúng nhất:\n\"Mỗi ngày đến trường, em ___\"",
        options: [
          "...rất không thích.",
          "...được học những điều hay và gặp bạn bè.",
          "...buồn lắm.",
          "...muốn về nhà."
        ],
        answer: 1,
        explanation: "Câu hoàn chỉnh, có ý nghĩa tích cực và phù hợp với chủ đề trường học."
      }
    ]
  }
};

// Thông tin hiển thị danh sách đề thi
const EXAM_LIST = [
  {
    id: "de1",
    title: "Đề 1 – Cuối HK2 (Cơ bản)",
    icon: "📝",
    difficulty: "Cơ bản",
    diffClass: "basic",
    time: 35,
    questionCount: 20,
    description: "Kiểm tra tổng hợp cuối học kỳ 2, phù hợp mức độ cơ bản"
  },
  {
    id: "de2",
    title: "Đề 2 – Cuối HK2 (Nâng cao)",
    icon: "🏆",
    difficulty: "Nâng cao",
    diffClass: "advanced",
    time: 40,
    questionCount: 20,
    description: "Kiểm tra tổng hợp cuối học kỳ 2, mức độ nâng cao"
  },
  {
    id: "de3",
    title: "Đề 3 – Chủ đề Bốn mùa",
    icon: "🌸",
    difficulty: "Trung bình",
    diffClass: "medium",
    time: 30,
    questionCount: 20,
    description: "Ôn tập chủ đề Thiên nhiên – Bốn mùa trong năm"
  },
  {
    id: "de4",
    title: "Đề 4 – Giữa HK2",
    icon: "✏️",
    difficulty: "Trung bình",
    diffClass: "medium",
    time: 30,
    questionCount: 20,
    description: "Kiểm tra giữa học kỳ 2 – Đọc hiểu và luyện từ câu"
  },
  {
    id: "de5",
    title: "Đề 5 – Vần và Chính tả",
    icon: "🔤",
    difficulty: "Chuyên sâu",
    diffClass: "advanced",
    time: 25,
    questionCount: 20,
    description: "Ôn tập chuyên sâu về vần, âm, quy tắc chính tả"
  }
];
