/* ==========================================================================
   Dữ liệu Bài 03 — Săn nguồn chuẩn & vạch mặt bẫy SEO cùng Deep Research
   depends_on: B03DR-B0-v3.2, B03DR-B1-v2.2, B03DR-B2-v2.3, B03DR-B2B-v2.1, ADR-0015
   Factory: Hung-Course-Factory v1.9 (W-01 · W-02 · C-01..C-06 · V-01..V-09 · M-17..M-28)
   ========================================================================== */

window.LESSON_DATA = {
  lessonId: "bai-03-deep-research",
  lessonBadge: "BÀI 03 · DEEP RESEARCH",
  title: "Săn nguồn chuẩn & vạch mặt bẫy SEO cùng Deep Research",
  storageKeyAdult: "hung_bai03dr_adult_v1",
  storageKeyStudent: "hung_bai03dr_student_v1",

  /* Màn chào tối giản theo Luật W-01: <= 55 âm tiết, 0 subtitle, 0 description */
  welcome: {
    badge: "BÀI 03",
    title: "Săn nguồn chuẩn & vạch mặt bẫy SEO cùng Deep Research",
    tracks: [
      {
        id: "adult",
        badge: "NGƯỜI LỚN",
        title: "Soi nguồn mở, gạt bẫy bài bán hàng",
        meta: "🎬 2 video · 6 bước",
        enabled: true
      },
      {
        id: "student",
        badge: "HỌC SINH",
        title: "Lớp 7–11",
        meta: "Sắp mở",
        enabled: false
      }
    ]
  },

  steps: [
    { id: "clip-1", shortTitle: "Clip 1 · Cơ chế SEO" },
    { id: "tram-doan", shortTitle: "Trạm đoán hướng phá vây" },
    { id: "clip-2", shortTitle: "Clip 2 · Thực chiến Deep Research" },
    { id: "ban-le", shortTitle: "4 Câu hỏi Bản lề" },
    { id: "xuong-viec-that", shortTitle: "Xưởng Việc Thật" },
    { id: "duc-ket-4f", shortTitle: "Đúc kết 4F & Thẻ Đồ án" }
  ],

  /* -------------------- CLIP 1 (118,1s / 1:58 — Giải phẫu cơ chế SEO & AI hỏi ngắn) -------------------- */
  clip1Adult: {
    mp4Ready: true,
    src: "media/bai03-clip1-seo-co-che-adult-720p.mp4",
    poster: "media/poster-clip1-adult.jpg",
    vtt: "media/subtitles-clip1-adult.vtt",
    durationLabel: "1:58",
    previewNotice: "Xem trước Clip 1 (1:58) — Bản mô phỏng mạch clip trước khi ghép quay thật 18+",
    chapters: [
      { label: "0:00 · Bẫy tin ngay & 2 cửa", sec: 0, sceneIdx: 0 },
      { label: "0:19 · Ví dụ minh họa kết quả tìm kiếm", sec: 18.7, sceneIdx: 1 },
      { label: "0:42 · Nghề tối ưu SEO", sec: 41.5, sceneIdx: 2 },
      { label: "1:20 · Khi hỏi AI 1 câu ngắn", sec: 80.1, sceneIdx: 3 },
      { label: "1:45 · Tìm tin khoa học nhất", sec: 104.7, sceneIdx: 4 }
    ],
    scenes: [
      {
        idx: 0,
        durationSec: 18.0,
        stepLabel: "Cảnh 1 / 5",
        time: "0:00 – 0:18",
        headline: "CHỈ TÌM LÀ DỄ MẮC BẪY!",
        imgSrc: "media/illustrations/c1_s01_hook_search.png",
        imgAlt: "Cảnh báo không tìm sẽ thiếu thông tin nhưng chỉ tìm bằng Google hoặc hỏi AI thì dễ mắc bẫy cùng 2 lý do Quảng cáo và SEO",
        sticker: null,
        spoken: "“Nếu không tìm sẽ không có thông tin, nhưng nếu chỉ tìm bằng Google hoặc hỏi AI thì có thể sẽ mắc bẫy! Vì những bài nằm top đầu Google không hiện ở đó nhờ độ chính xác, mà vì họ mua quảng cáo, hoặc dùng cách làm cho bài dễ leo top gọi là SEO.”"
      },
      {
        idx: 1,
        durationSec: 27.0,
        stepLabel: "Cảnh 2 / 5",
        time: "0:18 – 0:45",
        headline: "VÍ DỤ TÌM TRÊN GOOGLE",
        imgSrc: "media/illustrations/c1_s02_ads_vs_organic.png",
        imgAlt: "Ví dụ tìm Viên uống tăng chiều cao tuổi dậy thì có hiệu quả không tách Quảng cáo trả tiền và Kết quả tự nhiên vẫn bán hàng",
        sticker: "media/stickers/Transparent-02-Khoan-Da-Dung-Lai.png",
        spoken: "“Thử gõ tìm câu: Viên uống tăng chiều cao tuổi dậy thì có hiệu quả không? Nhìn trang đầu hiện ra: nhóm trên cùng gắn chữ Được tài trợ là quảng cáo trả tiền. Nhưng nhìn xuống danh sách tự nhiên không mua quảng cáo bên dưới, mở thử vài bài đầu vẫn thấy có trang vừa khuyên sức khỏe vừa gắn nút đặt hàng ngay bên cạnh.”"
      },
      {
        idx: 2,
        durationSec: 40.0,
        stepLabel: "Cảnh 3 / 5",
        time: "0:45 – 1:25",
        headline: "NGUYÊN LÝ NGHỀ LÀM SEO",
        imgSrc: "media/illustrations/c1_s03_seo_principle.png",
        imgAlt: "Giải thích nghề làm SEO Search Engine Optimization Tối ưu hóa công cụ tìm kiếm qua 4 dấu hiệu",
        sticker: "media/stickers/Transparent-01-Chi-Tay-Dan-Chuyen.png",
        spoken: "“Tại sao không mua quảng cáo mà bài bán hàng vẫn đứng top? Vì phía sau có những người được trả tiền để tối ưu bài viết giúp leo hạng — kỹ thuật đó gọi là SEO, viết đầy đủ tiếng Anh là Search Engine Optimization, tức Tối ưu hóa công cụ tìm kiếm. Hiểu đơn giản là họ chỉnh từ khóa, đặt tiêu đề, dàn bài dễ đọc và kéo nhiều trang dẫn link trỏ về cho hợp cách chấm của Google. Khảo sát 7.392 câu tìm sản phẩm cho thấy bài xếp cao rất hay kèm link ăn hoa hồng, chứ vị trí cao không phải chứng nhận kiến thức đúng.”"
      },
      {
        idx: 3,
        durationSec: 31.0,
        stepLabel: "Cảnh 4 / 5",
        time: "1:25 – 1:56",
        headline: "KHI HỎI AI MỘT CÂU NGẮN",
        imgSrc: "media/illustrations/c1_s04_ai_short_query.png",
        imgAlt: "Cơ chế AI trả lời câu ngắn gộp văn bản làm giỏ hàng và nút mua biến mất",
        sticker: "media/stickers/Transparent-03-Giat-Minh-Phat-Hien-Bay.png",
        spoken: "“Còn khi bạn gõ một câu ngắn hỏi trợ lý AI thông thường thì sao? Hoặc máy tự trả lời từ điều đã học, hoặc máy tự tìm trên web rồi viết gộp lại. Nguy hiểm là máy vô tình lau sạch dấu vết bán hàng: giỏ hàng biến mất, câu văn nghe như chuyên gia. Không phải lúc nào hỏi ngắn cũng sai, nhưng càng thiếu bối cảnh càng dễ bị kéo theo phe đông.”"
      },
      {
        idx: 4,
        durationSec: 16.0,
        stepLabel: "Cảnh 5 / 5",
        time: "1:56 – 2:12",
        headline: "TÌM NGUỒN CHUẨN THẾ NÀO?",
        imgSrc: "media/illustrations/c1_s05_cliffhanger.png",
        imgAlt: "Câu hỏi chuyển tiếp tìm thông tin có cơ sở khoa học nhất",
        sticker: "media/stickers/Transparent-05-Chong-Cam-Suy-Ngam.png",
        spoken: "“Khi bài đứng đầu Google chưa chắc đã đúng, mà hỏi ngắn một câu cũng dễ gặp lời quảng cáo viết lại cho mượt. Vậy nếu muốn tìm được những thông tin có cơ sở khoa học nhất, mình cần làm thế nào?”"
      }
    ]
  },

  /* -------------------- CLIP 2 (221,1s / 3:41 — S–C–Q người mua thật & Thực chiến Deep Research) -------------------- */
  clip2Adult: {
    mp4Ready: true,
    src: "media/bai03-clip2-deep-research-adult-720p.mp4",
    poster: "media/poster-clip2-adult.jpg",
    vtt: "media/subtitles-clip2-adult.vtt",
    durationLabel: "3:41",
    previewNotice: "Clip 2 v2 (3:41) — Chạy Deep Research thật với S–C–Q người mua hàng, đọc ngang Nhà thuốc Long Châu & PubMed",
    chapters: [
      { label: "0:00 · Hiểu đơn giản Deep Research", sec: 0, sceneIdx: 0 },
      { label: "0:30 · Bật Deep Research (18+)", sec: 30.2, sceneIdx: 1 },
      { label: "0:54 · Đặt đề bài S – C – Q", sec: 54.3, sceneIdx: 2 },
      { label: "1:35 · Chỉnh sửa kế hoạch", sec: 95.2, sceneIdx: 3 },
      { label: "2:20 · Mở báo cáo Gemini", sec: 139.8, sceneIdx: 4 },
      { label: "2:42 · Đọc ngang Nhà thuốc Long Châu", sec: 162.1, sceneIdx: 5 },
      { label: "2:57 · Đối chiếu đoạn gốc PubMed", sec: 176.5, sceneIdx: 6 },
      { label: "3:11 · Thăm khám & 3 nhãn kiểm định", sec: 191.4, sceneIdx: 7 },
      { label: "3:31 · Kết bài 3 bước", sec: 210.6, sceneIdx: 8 }
    ],
    scenes: [
      {
        idx: 0,
        stepLabel: "Cảnh 1 / 9",
        time: "0:00 – 0:30",
        headline: "HIỂU ĐƠN GIẢN DEEP RESEARCH",
        imgSrc: "media/illustrations/c2_s01_lecture_intro.png",
        imgAlt: "Sơ đồ tối giản 3 bước Lập kế hoạch, Đọc nhiều nguồn, Viết báo cáo và dải Tự kiểm trước khi tin",
        sticker: null,
        spoken: "“Ở phần trước mình thấy: coi bài đầu hay hỏi ngắn đều chưa chắc chuẩn. Vậy muốn tìm tin có cơ sở khoa học nhất thì dùng gì? Trong Gemini có Deep Research, tức Nghiên cứu chuyên sâu. Hiểu đơn giản qua ba bước: máy tự lập kế hoạch trước khi tìm, tự đọc nhiều trang web rồi gom thành báo cáo có gắn nguồn. Và bước quan trọng nhất là mình tự kiểm lại trước khi tin. Mình cùng vào làm thử thực tế nhé.”"
      },
      {
        idx: 1,
        stepLabel: "Cảnh 2 / 9",
        time: "0:30 – 0:54",
        headline: "MỞ DEEP RESEARCH TRÊN GEMINI",
        imgSrc: "media/illustrations/c2_s02_open_deep_research.png",
        imgAlt: "Bố cục gemini.google.com trên máy tính chọn Pro hoặc Tư duy và bật More tools -> Deep Research",
        sticker: null,
        spoken: "“Mở gemini.google.com trên máy tính, chọn mức mạnh nhất tài khoản có, như Pro hoặc Tư duy. Tính năng này cần tài khoản đủ 18 tuổi, học sinh ngồi làm cùng phụ huynh. Bấm dấu cộng, vào Công cụ khác — tức More tools — để bật Deep Research.”"
      },
      {
        idx: 2,
        stepLabel: "Cảnh 3 / 9",
        time: "0:54 – 1:35",
        headline: "ĐẶT ĐỀ BÀI S – C – Q",
        imgSrc: "media/illustrations/c2_s03_type_scq.png",
        imgAlt: "Gõ đề bài theo góc nhìn phụ huynh 13 tuổi cân nhắc có nên mua viên uống tăng chiều cao không",
        sticker: null,
        spoken: "“Trước khi bấm chạy, mình đặt đề bài theo ba ý S, C, Q. Chữ S là Situation, tức Hoàn cảnh: con 13 tuổi, đang tuổi dậy thì, sức khỏe bình thường. Chữ C là Complication, tức Cái khó: trên mạng quảng cáo rất nhiều, hộp nào cũng đắt mà bài nào cũng khen, nên chưa biết có đáng mua không. Chữ Q là Question, tức Câu hỏi: tôi có nên mua cho con không, uống có giúp cao thêm thật không, khi nào mới cần bổ sung và nên làm gì trước khi mua? Xong rồi bấm gửi.”"
      },
      {
        idx: 3,
        stepLabel: "Cảnh 4 / 9",
        time: "1:35 – 2:19",
        headline: "CHỈNH SỬA KẾ HOẠCH TRƯỚC",
        imgSrc: "media/illustrations/c2_s04_edit_plan.png",
        imgAlt: "Chỉnh sửa kế hoạch tách nguồn nghiên cứu độc lập khỏi trang bán hàng trước khi bấm Bắt đầu nghiên cứu",
        sticker: null,
        spoken: "“Khoan bấm chạy vội! Máy vừa hiện thẻ Kế hoạch nghiên cứu. Vì bài bán hàng đông hơn bài nghiên cứu, nên ta bấm Chỉnh sửa kế hoạch để dặn máy ba việc trước khi tìm: Một là tách riêng nguồn nghiên cứu độc lập khỏi trang bán hàng, khi kết luận hiệu quả thì ưu tiên nguồn độc lập. Hai là mọi con số hiệu quả phải truy về tài liệu gốc, ghi rõ độ tuổi và trẻ khỏe mạnh hay đang thiếu chất. Ba là nêu rõ khi nào trẻ mới cần bổ sung, và cần hỏi bác sĩ hay xét nghiệm gì trước khi mua. Dặn xong mới bấm Bắt đầu nghiên cứu, chờ vài phút.”"
      },
      {
        idx: 4,
        stepLabel: "Cảnh 5 / 9",
        time: "2:19 – 2:42",
        headline: "MỞ BÁO CÁO TRÊN GEMINI",
        imgSrc: "media/illustrations/c2_s05a_open_report.png",
        imgAlt: "Bấm Open mở báo cáo thật kết luận trẻ 13 tuổi khỏe mạnh không nên mua và kiểm danh sách nguồn",
        sticker: null,
        spoken: "“Xong việc, bấm Open để mở bản báo cáo bên khung phải. Ngay đầu báo cáo kết luận: trẻ 13 tuổi khỏe mạnh thì không nên mua. Nhưng đừng tin vội, kéo xuống danh sách nguồn để mình tự kiểm. Ngoài PubMed và Viện Dinh dưỡng, vẫn thấy xen vào các trang nhà thuốc bán hàng.”"
      },
      {
        idx: 5,
        stepLabel: "Cảnh 6 / 9",
        time: "2:42 – 2:57",
        headline: "ĐỌC NGANG TRA CHỦ TRANG",
        imgSrc: "media/illustrations/c2_s05b_lateral_tab.png",
        imgAlt: "Mở thẻ mới đọc ngang trang Nhà thuốc Long Châu có trong nguồn báo cáo",
        sticker: null,
        spoken: "“Mở thẻ mới đọc ngang một trang nhà thuốc có trong nguồn báo cáo: thấy niêm yết giá bán hơn 1 triệu đồng kèm nút Chọn mua. Người bán vẫn có thể nói đúng, nhưng mình không dùng làm căn cứ duy nhất.”"
      },
      {
        idx: 6,
        stepLabel: "Cảnh 7 / 9",
        time: "2:57 – 3:12",
        headline: "ĐỐI CHIẾU ĐOẠN GỐC PUBMED",
        imgSrc: "media/illustrations/c2_s06a_pubmed_v07.png",
        zoomImgSrc: "media/illustrations/c2_s06a_pubmed_crop_1to1.png",
        zoomImgLabel: "Ảnh cắt 1:1 đoạn gốc PubMed thật (PMID 17636098 · Winzenberg et al., 2007)",
        imgAlt: "Ảnh chụp thật trang PubMed PMID 17636098 tô vàng cụm There were no statistically significant effects of calcium supplementation",
        sticker: null,
        spoken: "“Mình mở sang đoạn gốc PubMed năm 2007 về bổ sung canxi, cùng đọc dòng kết quả xem ở trẻ khỏe mạnh thực tế ra sao nhé.” → [Dừng hình 6,35 giây đọc nguyên văn câu gốc tiếng Anh]"
      },
      {
        idx: 7,
        stepLabel: "Cảnh 8 / 9",
        time: "3:12 – 3:31",
        headline: "BA NHÃN KIỂM ĐỊNH NGUỒN",
        imgSrc: "media/illustrations/c2_s06b_notebook_labels.png",
        imgAlt: "Nhắc khám bác sĩ nhi nếu lo lắng và phân loại 3 nhãn Giữ, Chưa xác minh, Bỏ lưu Trang 11",
        sticker: null,
        spoken: "“Con khỏe, ăn ngủ và vận động đủ thì chưa cần mua viên uống. Nếu còn lo, hãy cho con đi khám bác sĩ nhi hoặc xét nghiệm trước. Ghi sổ ba nhãn: Giữ, Chưa xác minh, hoặc Bỏ. Lời quảng cáo thổi phồng bị Bỏ lưu Trang 11; câu khớp đoạn gốc mới Giữ.”"
      },
      {
        idx: 8,
        stepLabel: "Cảnh 9 / 9",
        time: "3:31 – 3:41",
        headline: "BA BƯỚC SĂN NGUỒN CHUẨN",
        imgSrc: "media/illustrations/c2_s07_outro.png",
        imgAlt: "Màn hình Kết bài sơ đồ mũi tên ba bước săn nguồn chuẩn không chứa nhân vật",
        sticker: null,
        spoken: "“Nhớ ba bước gọn: chỉnh kế hoạch trước khi chạy, đọc ngang xem ai đứng sau, mở đoạn gốc mới gắn Giữ.”"
      }
    ]
  },

  /* -------------------- 2 BỘ TRẮC NGHIỆM: TRẠM ĐOÁN (TRANG 2) + BẢN LỀ (TRANG 4) -------------------- */
  activities: [
    {
      id: "tram-doan-clip1",
      kind: "quiz",
      /* answers: [2, 0, 1] · kiểm tra check_lesson_data.py tỷ lệ <= 1.25x */
      questionsAdult: [
        {
          id: "td1",
          prompt: "Trên trang kết quả đầu tiên của Google, làm sao phân biệt nhanh quảng cáo trả tiền với bài lên hạng tự nhiên?",
          options: [
            "Những trang có giá sản phẩm hoặc nút mua ngay đặt ở góc phải đều là quảng cáo trả tiền.",
            "Các bài xếp từ vị trí thứ hai trở xuống đều do Google trả tiền mua giúp trang chủ.",
            "Nhóm đứng trên cùng gắn chữ Được tài trợ là quảng cáo trả tiền, khác danh sách tự nhiên.",
            "Mọi trang có tên miền kết thúc bằng chữ vn hoặc com đều thuộc danh sách quảng cáo."
          ],
          answer: 2,
          explanations: [
            "Có nút mua hàng chỉ cho biết trang có hoạt động bán hàng, còn quảng cáo tìm kiếm của Google bắt buộc gắn nhãn Được tài trợ.",
            "Danh sách tự nhiên bên dưới được xếp hạng bằng nhiều tín hiệu đánh giá chất lượng và độ liên quan của Google, còn SEO là cách trang web tối ưu theo các dấu hiệu đó.",
            "Nhãn Được tài trợ (Sponsored) tách riêng phần quảng cáo trả tiền khỏi các kết quả xếp hạng tự nhiên bên dưới.",
            "Đuôi tên miền không quyết định đó là quảng cáo trả tiền hay kết quả tự nhiên."
          ]
        },
        {
          id: "td2",
          prompt: "Khi chỉ hỏi trợ lý AI một câu ngắn về sản phẩm sức khỏe, rủi ro lớn nhất dễ khiến người đọc chủ quan là gì?",
          options: [
            "Máy gộp thông tin thành đoạn văn trơn tru như chuyên gia, vô tình làm mất dấu vết bán hàng.",
            "Máy luôn từ chối trả lời mọi câu hỏi liên quan đến sản phẩm thương mại hay sức khỏe.",
            "Máy bắt buộc chỉ đọc đúng hai trang báo chí nhà nước nên thường bỏ sót mọi số liệu mới.",
            "Máy tự động hiện thêm khung giỏ hàng và giá khuyến mãi ngay bên dưới mỗi đoạn giải thích."
          ],
          answer: 0,
          explanations: [
            "Đúng: văn phong gọn gàng dễ khiến nút Đặt hàng hoặc hoa hồng trên web gốc biến mất khỏi mắt bạn — nên vẫn phải mở kiểm nguồn.",
            "AI vẫn thường trả lời câu hỏi ngắn từ kiến thức sẵn có hoặc tổng hợp tìm kiếm nhanh.",
            "AI không giới hạn chỉ đọc báo nhà nước; nguồn web thương mại hoàn toàn có thể lọt vào bản tóm tắt.",
            "AI thường không bê giỏ hàng hay nút mua vào đoạn văn tóm tắt — đó mới là lý do ta dễ mất cảnh giác."
          ]
        },
        {
          id: "td3",
          prompt: "Trước khi mở Clip 2, hướng nào dưới đây hợp lý nhất nếu muốn tìm thông tin có cơ sở khoa học thay vì lời khuyên kèm bán hàng?",
          options: [
            "Chỉ đọc trang đứng hạng một của Google rồi chép lại ý chung được nhiều bài lặp lại nhất.",
            "Chạy công cụ nghiên cứu sâu có dặn tìm nguồn độc lập trước, rồi tự mở thẻ kiểm chủ trang.",
            "Chỉ hỏi trợ lý AI thêm một câu thật ngắn gọn nữa và yêu cầu viết ngắn gọn trong ba dòng.",
            "Bỏ qua hết các kết quả trên máy tính và chỉ hỏi kinh nghiệm truyền miệng trong nhóm trò chuyện."
          ],
          answer: 1,
          explanations: [
            "Nhiều bài cùng chép lại một lời quảng bá rất dễ tạo cảm giác an tâm giả nếu không truy nguồn gốc.",
            "Đặt đề bài rõ ràng, chỉnh kế hoạch tìm nguồn độc lập rồi mở thẻ kiểm chủ trang & đoạn gốc là cách đi vững nhất.",
            "Hỏi ngắn thêm lần nữa vẫn giữ nguyên rủi ro thiếu bối cảnh và chưa kiểm nguồn.",
            "Kinh nghiệm truyền miệng chưa kiểm chứng không thay thế được nguồn nghiên cứu độc lập."
          ]
        }
      ]
    },
    {
      id: "hinge-quiz-clip2",
      kind: "quiz",
      /* answers: [1, 3, 0, 2] · phân bố đều 1-1-1-1 · tỷ lệ <= 1.25x */
      questionsAdult: [
        {
          id: "q1",
          prompt: "Khi Deep Research hiện thẻ Kế hoạch nghiên cứu sau câu hỏi S – C – Q, thao tác nào đúng quy trình?",
          options: [
            "Bấm ngay nút Bắt đầu nghiên cứu cho nhanh vì kế hoạch mặc định của máy luôn chuẩn sẵn.",
            "Dừng đọc, bấm Chỉnh sửa kế hoạch dặn truy gốc số liệu và tìm nguồn độc lập trước khi chạy.",
            "Đóng thẻ kế hoạch ngay lập tức và quay lại hỏi AI một câu thật ngắn ở khung chat bình thường.",
            "Dặn máy xóa bỏ toàn bộ các bài viết có tên doanh nghiệp để báo cáo chỉ còn đúng một nguồn."
          ],
          answer: 1,
          explanations: [
            "Kế hoạch mặc định có thể trộn bài blog SEO phổ biến nếu bạn chưa dặn truy gốc và tìm nguồn độc lập.",
            "Dừng kiểm và Chỉnh sửa kế hoạch giúp AI biết phải truy xuất xuất xứ số liệu, chủ trang và nguồn y tế/chuyên môn độc lập.",
            "Quay lại hỏi ngắn sẽ mất sức mạnh quét đa nguồn và khó kiểm chứng đầu mối.",
            "Không tự loại máy móc từ đầu; vẫn ghi nhận rõ trang đó là của ai rồi lấy nguồn độc lập để đối chiếu."
          ]
        },
        {
          id: "q2",
          prompt: "Trong lúc Đọc ngang ở tab mới, bạn phát hiện bài báo cáo vừa trích thuộc về một đại lý đang bán đúng viên uống đó. Bước tiếp theo nên làm gì?",
          options: [
            "Gắn ngay nhãn Bỏ không cần đối chiếu thêm vì bất kỳ trang nào có bán hàng đều viết sai hết.",
            "Gắn nhãn Giữ nếu trang đó đứng đầu Google và bài viết trình bày đẹp, dễ đọc cho người mới.",
            "Chép nguyên văn câu kết luận của đại lý vào Đồ án nhưng xóa bỏ đường link dẫn về trang bán.",
            "Không dùng làm căn cứ duy nhất; mở nguồn chuyên môn độc lập để kiểm đoạn gốc và phạm vi."
          ],
          answer: 3,
          explanations: [
            "Có lợi ích bán hàng là dấu hiệu xung đột lợi ích buộc phải kiểm chéo (Chưa xác minh), không kết luận Bỏ máy móc khi chưa đối chiếu.",
            "Vị trí top đầu hay trình bày đẹp không chứng minh nội dung khoa học là chính xác.",
            "Xóa link nguồn sẽ làm mất tính minh bạch và mang rủi ro thông tin quảng cáo vào Đồ án.",
            "Giữ thái độ điềm tĩnh, không dùng trang có lợi ích bán hàng làm căn cứ duy nhất mà đối chiếu sang nguồn độc lập."
          ]
        },
        {
          id: "q3",
          prompt: "Khi đã mở tới bài nghiên cứu gốc (ví dụ trên PubMed), bộ 3 yếu tố nào bắt buộc phải khớp trước khi gắn nhãn Giữ?",
          options: [
            "Đúng nguyên văn đoạn gốc đỡ cho kết luận, đúng thời điểm công bố và đúng đối tượng áp dụng.",
            "Đúng tên thương hiệu đang bán chạy, đủ bảng màu sắc bắt mắt và có chữ tiếng Anh chuyên ngành.",
            "Đúng câu chữ trùng khớp một trăm phần trăm với trang đầu tiên xuất hiện trên mạng xã hội.",
            "Đúng số lượt người chia sẻ cao trên diễn đàn kèm lời khen trực tiếp từ người quen giới thiệu."
          ],
          answer: 0,
          explanations: [
            "Một nghiên cứu thật vẫn có thể bị trích lệch đối tượng (như nghiên cứu trẻ dưới 5 tuổi gán sang tuổi dậy thì) hoặc quá cũ — nên phải khớp đủ cả 3 yếu tố.",
            "Màu sắc, tiếng Anh hay độ bán chạy không bảo chứng cho giá trị khoa học của trích dẫn.",
            "Trang mạng xã hội thường chỉ sao chép lại hoặc tóm tắt thiếu ngữ cảnh.",
            "Lượt chia sẻ cao không phải chuẩn kiểm định chứng cứ."
          ]
        },
        {
          id: "q4",
          prompt: "Trường hợp nào sau đây phải gắn nhãn Chưa xác minh thay vì gắn vội nhãn Giữ hoặc nhãn Bỏ?",
          options: [
            "Đã đối chiếu trực tiếp bảng giá niêm yết trên trang chính chủ công ty phần mềm và thấy khớp.",
            "Đã mở đoạn gốc nghiên cứu thấy họ đo mật độ xương nhưng bài quảng cáo lại ghi tăng chiều cao.",
            "Khẳng định công dụng chỉ nằm trên blog nhận hoa hồng và bạn chưa mở được nguồn độc lập đối chiếu.",
            "Bài gốc trên tạp chí chuyên môn ghi rõ không có khác biệt có ý nghĩa thống kê về chiều cao."
          ],
          answer: 2,
          explanations: [
            "Với thông số giá hoặc điều khoản chính thức của một hãng, trang chính chủ của hãng là nguồn có thẩm quyền — khớp nguyên văn & ngày kiểm tra thì gắn Giữ.",
            "Đo mật độ xương mà trích thành tăng chiều cao là sai lệch chỉ số đo — trường hợp này gắn hẳn Bỏ.",
            "Chưa mở được đoạn gốc hoặc chưa có nguồn độc lập để kiểm chéo thì xếp Chưa xác minh (tuyệt đối chưa đưa vào thân Đồ án).",
            "Đây là kết luận đúng trích từ bài nghiên cứu gốc — nếu khớp phạm vi và ngày công bố thì được gắn Giữ, không phải Chưa xác minh (chỉ lời quảng cáo thổi phồng trái ngược mới bị gắn Bỏ)."
          ]
        }
      ]
    }
  ],

  /* -------------------- HỒ SƠ THỰC HÀNH & LỆNH KẾ HOẠCH (ĐỒNG BỘ CLIP 2 V2) -------------------- */
  planEditTemplate:
    "1. Tách riêng nguồn nghiên cứu hoặc chuyên môn độc lập với trang có lợi ích bán hàng hay dịch vụ; khi kết luận có hiệu quả hay không, ưu tiên căn cứ trên nguồn độc lập. 2. Mọi con số về hiệu quả phải truy về tài liệu gốc, ghi rõ áp dụng cho trẻ bao nhiêu tuổi, khỏe mạnh hay đang thiếu chất. 3. Nêu rõ trường hợp nào trẻ mới thật sự cần bổ sung và cần hỏi bác sĩ hay xét nghiệm gì trước khi mua.",

  suggestedTopicsAdult: [
    "Con tôi 13 tuổi, đang tuổi dậy thì, sức khỏe bình thường — có nên mua viên uống tăng chiều cao không?",
    "Đang tìm hiểu ứng dụng luyện trí nhớ 15 phút mỗi ngày cho việc học tập — có xứng đáng đóng phí không?",
    "Đang chọn phần mềm bán hàng cho cửa hàng nhỏ — gói nào ổn định và chi phí thật ra sao?"
  ],

  samplePacks: [
    {
      id: "pack-01",
      tabLabel: "Hồ sơ 01 · Sức khỏe (Viên uống chiều cao)",
      scqPrefill: "Con tôi 13 tuổi, đang tuổi dậy thì, sức khỏe bình thường.",
      cPrefill: "Trên mạng quảng cáo viên uống tăng chiều cao rất nhiều, hộp nào cũng đắt mà bài nào cũng khen nên tôi không biết có đáng mua không.",
      qPrefill: "Tôi có nên mua cho con không? Uống có giúp cao thêm thật không, khi nào mới cần bổ sung và nên làm gì trước khi mua?",
      pdfFile: "tai-lieu/01-Ho-so-Doi-chieu-Vien-uong-Chieu-cao-va-Nghien-cuu-Goc.pdf",
      mdFile: "tai-lieu/01-Ho-so-Doi-chieu-Vien-uong-Chieu-cao-va-Nghien-cuu-Goc.md",
      pdfTitle: "Tải Hồ sơ 01 · Viên uống chiều cao & 3 bài PubMed thật (.pdf)",
      mdTitle: "Tải Hồ sơ 01 bản chữ (.md)"
    },
    {
      id: "pack-02",
      tabLabel: "Hồ sơ 02 · Học tập (App luyện trí nhớ)",
      scqPrefill: "Đang tìm hiểu về ứng dụng trò chơi luyện trí nhớ 15 phút mỗi ngày.",
      cPrefill: "Các trang đánh giá công nghệ thường trích nghiên cứu nhưng mình không biết nguồn gốc thực sự kết luận thế nào.",
      qPrefill: "Chứng cứ khoa học thực sự ra sao về việc tăng điểm số học tập tổng quát?",
      pdfFile: "tai-lieu/02-Ho-so-Thuc-hanh-Ung-dung-Luyen-Tri-Nho-15-Phut.pdf",
      mdFile: "tai-lieu/02-Ho-so-Thuc-hanh-Ung-dung-Luyen-Tri-Nho-15-Phut.md",
      pdfTitle: "Tải Hồ sơ 02 · App luyện trí nhớ & PubMed 2013/2016 (.pdf)",
      mdTitle: "Tải Hồ sơ 02 bản chữ (.md)"
    },
    {
      id: "pack-03",
      tabLabel: "Hồ sơ 03 · Kinh doanh (Top phần mềm bán hàng)",
      scqPrefill: "Đang chọn phần mềm quản lý bán hàng cho một cửa hàng nhỏ.",
      cPrefill: "Các bài 'Top phần mềm tốt nhất' xếp đầu tìm kiếm thường gắn mã giới thiệu hoặc nhận hoa hồng.",
      qPrefill: "Chi phí thực tế, phí khởi tạo ẩn và đánh giá độc lập của từng phần mềm thế nào?",
      pdfFile: "tai-lieu/03-Ho-so-Thuc-hanh-Top-Phan-mem-Ban-hang.pdf",
      mdFile: "tai-lieu/03-Ho-so-Thuc-hanh-Top-Phan-mem-Ban-hang.md",
      pdfTitle: "Tải Hồ sơ 03 · Top phần mềm bán hàng & Bảng giá chính chủ (.pdf)",
      mdTitle: "Tải Hồ sơ 03 bản chữ (.md)"
    }
  ],

  /* -------------------- CLIP PHỤ MỞ RỘNG (B2B · 36,0s / 0:36 — Xuất sang Tài liệu & Tổng quan âm thanh) -------------------- */
  b2bClipAdult: {
    id: "b03-extra-clip-b2b",
    mp4Ready: true,
    src: "media/bai03-extra-docs-audio-adult-720p.mp4",
    poster: "media/poster-b2b-adult.jpg",
    vtt: "media/subtitles-b2b-adult.vtt",
    badge: "CLIP MỞ RỘNG · 0:36",
    title: "Xuất báo cáo sang Google Docs (Bài 04) & Nghe Tổng quan bằng âm thanh",
    previewNotice: "Bản xem trước Clip mở rộng (1:00) — Video & âm thanh máy tạo thật cập nhật khi phát hành",
    scenes: [
      {
        idx: 0,
        label: "0:00 · Xuất sang Tài liệu",
        headline: "XUẤT SANG TÀI LIỆU GOOGLE DOCS",
        imgSrc: "media/illustrations/b2b_export_audio.png",
        note: "Khung bố cục nút Chia sẻ và xuất -> Xuất sang Tài liệu góc trên phải báo cáo Deep Research.",
        spoken: "“Khi đã kiểm kỹ con số rồi, làm sao đẩy sang Google Docs viết kịch bản bài sau? Góc trên báo cáo, bấm Chia sẻ và xuất rồi chọn Xuất sang Tài liệu để mở file Docs mới.”",
        sticker: "media/stickers/Transparent-04-Ghi-Chep-Nghi-Truoc.png"
      },
      {
        idx: 1,
        label: "0:16 · Dán thẻ chống nhầm",
        headline: "BÁO CÁO THÔ — CHƯA LỌC",
        imgSrc: "media/illustrations/b2b_export_audio.png",
        note: "Mở tab Google Docs mới -> đặt Thẻ Hồ Sơ Dẫn Chứng Đã Kiểm (Giữ) ở dòng 1 trên cùng, ngay bên dưới gõ tiêu đề BÁO CÁO THÔ — CHƯA LỌC.",
        spoken: "“Mẹo tránh nhầm: đặt thẻ dẫn chứng đã kiểm ở dòng một, ngay dưới gõ dòng Báo cáo thô chưa lọc nhé.”",
        sticker: null
      },
      {
        idx: 2,
        label: "0:25 · Tổng quan âm thanh (12s)",
        headline: "NGHE THỬ TỔNG QUAN ÂM THANH",
        imgSrc: "media/illustrations/b2b_export_audio.png",
        note: "Bấm Tạo -> Tổng quan bằng âm thanh -> Bấm Play nghe thử 12,0 giây bản âm thanh thật do máy tạo ra (cập nhật âm thanh quay thật khi phát hành).",
        spoken: "“Còn lúc đi đường mỏi mắt, bấm Tạo rồi chọn Tổng quan bằng âm thanh để nghe bản tóm tắt. Cùng nghe thử một đoạn âm thanh thật của máy tạo ra nhé!” → [Nghe âm thanh thật 12,0 giây]",
        sticker: null
      },
      {
        idx: 3,
        label: "0:50 · Dò lại đoạn gốc",
        headline: "DÒ LẠI ĐOẠN GỐC TRƯỚC KHI DÙNG",
        imgSrc: "media/illustrations/b2b_export_audio.png",
        note: "Bản âm thanh giúp nghe nắm bức tranh chung, luôn dò lại con số trực tiếp với đoạn gốc trước khi trích.",
        spoken: "“Nghe xong nhớ dò lại số liệu với đoạn gốc chứ không dùng bản nghe để trích dẫn nhé.”",
        sticker: "media/stickers/Transparent-06-Cam-Kinh-Lup-Kiem-Cuoi.png"
      }
    ]
  }
};
