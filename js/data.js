/* =========================================================
   NGÂN HÀNG 20 BỘ ĐỀ – LUYỆN THI TRẠNG NGUYÊN TIẾNG VIỆT LỚP 2
   Mỗi đề 16 câu: 3 trắc nghiệm, 2 điền từ, 2 chính tả,
   2 ghép cặp, 2 sắp xếp câu, 2 đọc hiểu, 2 nghe hiểu, 1 câu đố.
   Nhóm kiến thức (c):
     tv = Từ ngữ, np = Câu & dấu câu, ct = Chính tả,
     dh = Đọc hiểu, nh = Nghe hiểu, cd = Câu đố & hiểu biết
   ========================================================= */
(function () {
  'use strict';
  // Trắc nghiệm: nhóm, câu hỏi, phương án, chỉ số đáp án đúng (0-based), lời giải
  const MC = (c, q, o, a, e) => ({ t: 'mc', c, q, o, a, e });
  // Điền từ: nhóm, câu hỏi, các đáp án chấp nhận, lời giải
  const FI = (c, q, ans, e) => ({ t: 'fill', c, q, ans, e });
  // Ghép cặp: nhóm, yêu cầu, các cặp [trái, phải], lời giải
  const MA = (c, q, p, e) => ({ t: 'match', c, q, p, e });
  // Sắp xếp câu: nhóm, yêu cầu, các thẻ cách nhau bằng '|', dấu kết câu, lời giải, câu đúng khác (nếu có)
  const OR = (c, q, s, end, e, alts) => ({ t: 'order', c, q, s: s.split('|'), end, e, alts: alts || [] });
  // Đọc hiểu / nghe hiểu: đoạn văn + các câu hỏi [câu hỏi, phương án, đáp án, lời giải]
  const RD = (title, p, qs) => ({ t: 'read', title, p, qs });
  const LI = (p, qs) => ({ t: 'listen', p, qs });

  const SX = 'Sắp xếp các thẻ từ thành câu đúng';

  window.DE_THI = [
    /* ---------------- ĐỀ 1 ---------------- */
    { id: 1, topic: 'Em lớn lên từng ngày', items: [
      MC('tv', 'Từ nào dưới đây là từ chỉ sự vật?', ['nhảy dây', 'cặp sách', 'chăm chỉ', 'vui vẻ'], 1, '“Cặp sách” là đồ vật nên là từ chỉ sự vật.'),
      MC('tv', 'Từ nào trái nghĩa với từ “cao”?', ['to', 'thấp', 'dài', 'lớn'], 1, 'Cao – thấp là cặp từ trái nghĩa.'),
      MC('np', 'Câu “Em là học sinh lớp 2.” thuộc kiểu câu nào?', ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu hỏi'], 0, 'Câu theo mẫu Ai là gì? dùng để giới thiệu.'),
      FI('tv', 'Hoàn thành thành ngữ nói về trẻ lớn nhanh: “Lớn nhanh như ___”', ['thổi'], 'Thành ngữ: Lớn nhanh như thổi.'),
      FI('np', 'Điền dấu câu thích hợp vào cuối câu: “Năm nay em lên mấy tuổi ___”', ['?', 'dấu chấm hỏi', 'dấu hỏi'], 'Câu dùng để hỏi nên cuối câu đặt dấu chấm hỏi (?).'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['cái kéo', 'cái céo', 'cáy kéo', 'cái kéu'], 0, 'Viết k trước e, ê, i: cái kéo.'),
      FI('ct', 'Điền c hoặc k vào chỗ trống: “___on mèo”', ['c'], 'Viết c trước o: con mèo.'),
      MA('tv', 'Nối hoạt động với sự vật phù hợp', [['đọc', 'sách'], ['viết', 'bút'], ['đá', 'bóng'], ['quét', 'nhà']], 'Đọc sách, viết bút, đá bóng, quét nhà.'),
      MA('tv', 'Nối mỗi từ với từ trái nghĩa của nó', [['khỏe', 'yếu'], ['vui', 'buồn'], ['sớm', 'muộn'], ['nhanh', 'chậm']], 'Khỏe – yếu, vui – buồn, sớm – muộn, nhanh – chậm.'),
      OR('np', SX, 'Em|đã|biết|tự|buộc|dây giày', '.', 'Câu đúng: Em đã biết tự buộc dây giày.'),
      OR('np', SX, 'Mỗi sáng,|em|dậy|sớm|tập thể dục', '.', 'Câu đúng: Mỗi sáng, em dậy sớm tập thể dục.'),
      RD('Bé Na lớn rồi', 'Bé Na năm nay lên bảy tuổi. Na đã biết tự gấp chăn, đánh răng và rửa mặt. Mẹ khen Na lớn thật rồi. Na vui lắm và hứa sẽ giúp mẹ tưới cây mỗi chiều.', [
        ['Bé Na năm nay bao nhiêu tuổi?', ['Sáu tuổi', 'Bảy tuổi', 'Tám tuổi', 'Năm tuổi'], 1, 'Bài viết: “Bé Na năm nay lên bảy tuổi.”'],
        ['Na hứa sẽ làm gì mỗi chiều?', ['Quét nhà', 'Nấu cơm', 'Tưới cây', 'Rửa bát'], 2, 'Na hứa sẽ giúp mẹ tưới cây mỗi chiều.']]),
      LI('Minh có một chiếc cặp màu xanh. Trong cặp có hai quyển vở, một hộp bút và một chiếc thước kẻ. Tối nào Minh cũng tự soạn sách vở theo thời khóa biểu.', [
        ['Chiếc cặp của Minh màu gì?', ['Màu đỏ', 'Màu xanh', 'Màu vàng', 'Màu tím'], 1, 'Minh có một chiếc cặp màu xanh.'],
        ['Minh soạn sách vở vào lúc nào?', ['Buổi sáng', 'Buổi trưa', 'Buổi tối', 'Giờ ra chơi'], 2, 'Tối nào Minh cũng tự soạn sách vở.']]),
      FI('cd', 'Câu đố: “Ruột dài từ mũi đến chân, mũi mòn, ruột cũng dần dần mòn theo.” Là cái gì?', ['bút chì', 'cái bút chì', 'cây bút chì', 'chiếc bút chì'], 'Đó là cái bút chì: gọt mũi thì ruột chì cũng ngắn dần.')
    ] },

    /* ---------------- ĐỀ 2 ---------------- */
    { id: 2, topic: 'Đi học vui sao', items: [
      MC('tv', 'Từ nào chỉ đồ dùng học tập?', ['bàn chải', 'thước kẻ', 'cái chổi', 'nồi cơm'], 1, 'Thước kẻ là đồ dùng học tập.'),
      MC('tv', 'Từ nào gần nghĩa với “chăm chỉ”?', ['lười biếng', 'siêng năng', 'nhút nhát', 'vội vàng'], 1, 'Chăm chỉ – siêng năng là từ gần nghĩa.'),
      MC('np', 'Trong câu “Các bạn đang chăm chú nghe giảng.”, bộ phận “đang chăm chú nghe giảng” trả lời câu hỏi nào?', ['Ai?', 'Làm gì?', 'Là gì?', 'Ở đâu?'], 1, 'Bộ phận này nêu hoạt động nên trả lời câu hỏi Làm gì?'),
      FI('tv', 'Điền từ thích hợp: “Đi học về, em cất ___ vào đúng chỗ.” (đồ dùng đeo trên vai để đựng sách vở)', ['cặp', 'cặp sách', 'chiếc cặp', 'cái cặp'], 'Đồ dùng đựng sách vở là cái cặp.'),
      FI('np', 'Câu “Em đọc bài, viết chữ và vẽ tranh.” có mấy từ chỉ hoạt động? (viết số)', ['3', 'ba'], 'Có 3 từ chỉ hoạt động: đọc, viết, vẽ.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['ghi nhớ', 'gi nhớ', 'ghy nhớ', 'ghi nhở'], 0, 'Viết gh trước i, e, ê: ghi nhớ.'),
      FI('ct', 'Điền ng hoặc ngh vào chỗ trống: “___e giảng”', ['ngh'], 'Viết ngh trước e, ê, i: nghe giảng.'),
      MA('tv', 'Nối đồ dùng học tập với công dụng của nó', [['bút chì', 'để viết, vẽ'], ['cục tẩy', 'để xóa'], ['thước kẻ', 'để kẻ đường thẳng'], ['cặp sách', 'để đựng sách vở']], 'Mỗi đồ dùng có một công dụng riêng.'),
      MA('np', 'Nối câu với kiểu câu phù hợp', [['Bố em là bác sĩ.', 'Câu giới thiệu'], ['Chú mèo đang bắt chuột.', 'Câu nêu hoạt động'], ['Bầu trời rất trong xanh.', 'Câu nêu đặc điểm'], ['Bạn đã làm bài chưa?', 'Câu hỏi']], 'Ai là gì? – giới thiệu; Ai làm gì? – hoạt động; Ai thế nào? – đặc điểm.'),
      OR('np', SX, 'Cô giáo|đang|giảng bài|cho|chúng em', '.', 'Câu đúng: Cô giáo đang giảng bài cho chúng em.'),
      OR('np', SX, 'Sân trường|em|rợp|bóng|cây xanh', '.', 'Câu đúng: Sân trường em rợp bóng cây xanh.'),
      RD('Ngày khai giảng', 'Ngày khai giảng, trường em treo cờ đỏ thắm. Tiếng trống trường vang lên tùng tùng. Các bạn học sinh mặc áo trắng tinh, đứng xếp hàng ngay ngắn. Em thấy mình như lớn thêm một tuổi.', [
        ['Trong ngày khai giảng, các bạn học sinh mặc áo màu gì?', ['Màu trắng', 'Màu xanh', 'Màu đỏ', 'Màu vàng'], 0, 'Các bạn học sinh mặc áo trắng tinh.'],
        ['Tiếng trống trường vang lên như thế nào?', ['tùng tùng', 'ầm ầm', 'tí tách', 'róc rách'], 0, 'Tiếng trống trường vang lên tùng tùng.']]),
      LI('Giờ ra chơi, sân trường thật nhộn nhịp. Các bạn nam chơi đá cầu. Các bạn nữ nhảy dây. Hoa và Mai ngồi dưới gốc cây bàng đọc truyện.', [
        ['Các bạn nữ chơi trò gì?', ['Đá cầu', 'Nhảy dây', 'Kéo co', 'Trốn tìm'], 1, 'Các bạn nữ nhảy dây.'],
        ['Hoa và Mai ngồi đọc truyện ở đâu?', ['Trong lớp học', 'Dưới gốc cây bàng', 'Trong thư viện', 'Bên bồn hoa'], 1, 'Hoa và Mai ngồi dưới gốc cây bàng đọc truyện.']]),
      FI('cd', 'Câu đố: “Mình tròn, bụng rỗng, hai mặt bịt da. Ai đánh thì kêu, báo giờ vào học.” Là cái gì?', ['trống', 'cái trống', 'trống trường', 'chiếc trống'], 'Đó là cái trống trường.')
    ] },

    /* ---------------- ĐỀ 3 ---------------- */
    { id: 3, topic: 'Niềm vui tuổi thơ', items: [
      MC('tv', 'Từ nào chỉ một trò chơi?', ['thả diều', 'bông hoa', 'xinh xắn', 'cái bàn'], 0, 'Thả diều là một trò chơi dân gian.'),
      MC('tv', 'Từ nào là từ chỉ đặc điểm?', ['chơi', 'diều', 'cao vút', 'gió'], 2, '“Cao vút” nêu đặc điểm.'),
      MC('np', 'Câu nào là câu nêu hoạt động?', ['Con diều rất đẹp.', 'Chúng em thả diều trên đê.', 'Đây là con diều của em.', 'Con diều màu đỏ.'], 1, '“Thả diều” là hoạt động – câu theo mẫu Ai làm gì?'),
      FI('tv', 'Chọn từ chỉ âm thanh (vi vu / róc rách) điền vào chỗ trống: “Gió thổi, sáo diều kêu ___ trên trời cao.”', ['vi vu'], 'Sáo diều kêu vi vu; róc rách là tiếng suối chảy.'),
      FI('np', 'Tìm từ chỉ hoạt động trong câu: “Bé Mai nhảy dây.”', ['nhảy dây', 'nhảy'], 'Từ chỉ hoạt động: nhảy (nhảy dây).'),
      MC('ct', 'Từ nào viết SAI chính tả?', ['chơi trốn tìm', 'đánh chuyền', 'trơi diều', 'kéo co'], 2, 'Viết đúng là “chơi diều” (ch).'),
      FI('ct', 'Điền tr hoặc ch vào chỗ trống: “___ốn tìm”', ['tr'], 'Viết đúng: trốn tìm.'),
      MA('tv', 'Nối trò chơi với cách chơi', [['thả diều', 'chạy cho diều bay lên'], ['kéo co', 'hai đội nắm dây kéo'], ['nhảy dây', 'bật nhảy qua sợi dây'], ['bịt mắt bắt dê', 'che mắt đi tìm bạn']], 'Mỗi trò chơi có cách chơi riêng.'),
      MA('tv', 'Nối mỗi từ với từ gần nghĩa', [['vui vẻ', 'vui tươi'], ['xinh đẹp', 'xinh xắn'], ['bé nhỏ', 'nhỏ xíu'], ['thông minh', 'sáng dạ']], 'Các cặp từ có nghĩa gần giống nhau.'),
      OR('np', SX, 'Chiều chiều,|lũ trẻ|rủ nhau|ra đồng|thả diều', '.', 'Câu đúng: Chiều chiều, lũ trẻ rủ nhau ra đồng thả diều.'),
      OR('np', SX, 'Con diều|bay|cao tít|trên|bầu trời', '.', 'Câu đúng: Con diều bay cao tít trên bầu trời.'),
      RD('Con diều của Tí', 'Ông nội làm cho Tí một con diều bằng giấy màu đỏ. Chiều nào Tí cũng mang diều ra bãi cỏ. Gió thổi mạnh, con diều bay lên cao, cao mãi. Tí reo lên: “Diều ơi, bay cao nữa đi!”', [
        ['Ai làm diều cho Tí?', ['Bố', 'Ông nội', 'Bà nội', 'Anh trai'], 1, 'Ông nội làm cho Tí một con diều.'],
        ['Con diều được làm bằng gì?', ['Giấy màu đỏ', 'Vải xanh', 'Ni lông vàng', 'Lá chuối'], 0, 'Con diều bằng giấy màu đỏ.']]),
      LI('Mùa hè, Bin về quê thăm bà. Buổi sáng, Bin cùng các bạn ra suối bắt cá. Buổi chiều, các bạn chơi đá bóng trên bãi cỏ. Bin thích nhất là được nghe bà kể chuyện cổ tích mỗi tối.', [
        ['Mùa hè, Bin về quê thăm ai?', ['Ông', 'Bà', 'Cô', 'Chú'], 1, 'Bin về quê thăm bà.'],
        ['Bin thích nhất điều gì?', ['Bắt cá', 'Đá bóng', 'Nghe bà kể chuyện cổ tích', 'Thả diều'], 2, 'Bin thích nhất là nghe bà kể chuyện cổ tích.']]),
      FI('cd', 'Câu đố: “Không chân mà lại lăn tròn, đá vào thì chạy, cả sân reo hò.” Là cái gì?', ['quả bóng', 'bóng', 'trái bóng'], 'Đó là quả bóng.')
    ] },

    /* ---------------- ĐỀ 4 ---------------- */
    { id: 4, topic: 'Mái ấm gia đình', items: [
      MC('tv', 'Từ nào chỉ người trong gia đình?', ['bạn học', 'cô giáo', 'anh trai', 'bác bảo vệ'], 2, 'Anh trai là người trong gia đình.'),
      MC('tv', 'Từ nào nói về tình cảm gia đình?', ['yêu thương', 'rộng rãi', 'nhanh nhẹn', 'sạch sẽ'], 0, '“Yêu thương” là từ chỉ tình cảm.'),
      MC('np', 'Câu “Bố em đang sửa xe.” được viết theo mẫu câu nào?', ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Khi nào?'], 1, '“Sửa xe” là hoạt động – mẫu Ai làm gì?'),
      FI('tv', 'Hoàn thành câu ca dao: “Anh em như thể chân ___”', ['tay'], 'Ca dao: Anh em như thể chân tay.'),
      FI('np', 'Điền từ để hoàn thành câu giới thiệu: “Mẹ em ___ giáo viên.”', ['là'], 'Câu giới thiệu dùng từ “là”: Mẹ em là giáo viên.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['gia đình', 'da đình', 'ra đình', 'gia đìn'], 0, 'Viết đúng: gia đình.'),
      FI('ct', 'Điền l hoặc n vào chỗ trống: “Mẹ ___ấu cơm”', ['n'], 'Viết đúng: nấu cơm.'),
      MA('tv', 'Nối việc nhà với đồ dùng phù hợp', [['nấu cơm', 'nồi'], ['quét nhà', 'chổi'], ['giặt quần áo', 'xà phòng'], ['tưới cây', 'bình tưới']], 'Mỗi việc nhà cần một đồ dùng phù hợp.'),
      MA('np', 'Nối câu hỏi với câu trả lời phù hợp', [['Ai đang nấu cơm?', 'Mẹ đang nấu cơm.'], ['Bố em làm nghề gì?', 'Bố em là kĩ sư.'], ['Em bé thế nào?', 'Em bé rất bụ bẫm.'], ['Ông đang làm gì?', 'Ông đang đọc báo.']], 'Câu trả lời phải đúng với từ để hỏi.'),
      OR('np', SX, 'Cả nhà|em|quây quần|bên|mâm cơm', '.', 'Câu đúng: Cả nhà em quây quần bên mâm cơm.'),
      OR('np', SX, 'Em|rất|yêu|gia đình|của|mình', '.', 'Câu đúng: Em rất yêu gia đình của mình.'),
      RD('Nhà Hà', 'Nhà Hà có bốn người: bố, mẹ, Hà và bé Su. Bố là bộ đội, ít khi được về nhà. Mỗi lần bố về, cả nhà vui như Tết. Hà thường giúp mẹ trông bé Su để mẹ nấu cơm.', [
        ['Nhà Hà có mấy người?', ['Ba người', 'Bốn người', 'Năm người', 'Sáu người'], 1, 'Bố, mẹ, Hà và bé Su: bốn người.'],
        ['Bố Hà làm nghề gì?', ['Bác sĩ', 'Công nhân', 'Bộ đội', 'Giáo viên'], 2, 'Bố là bộ đội.']]),
      LI('Chủ nhật, cả nhà Nam cùng dọn dẹp. Bố lau cửa kính. Mẹ giặt chăn màn. Nam quét nhà và xếp gọn đồ chơi. Xong việc, mẹ thưởng cho Nam một cốc nước cam mát lạnh.', [
        ['Bố Nam làm việc gì?', ['Giặt chăn màn', 'Lau cửa kính', 'Quét nhà', 'Nấu cơm'], 1, 'Bố lau cửa kính.'],
        ['Mẹ thưởng cho Nam gì?', ['Một cái bánh', 'Một cốc nước cam', 'Một quyển truyện', 'Một quả táo'], 1, 'Mẹ thưởng cho Nam một cốc nước cam.']]),
      FI('cd', 'Câu đố: “Cái gì càng lau càng ướt?”', ['khăn', 'cái khăn', 'khăn lau', 'chiếc khăn', 'khăn tắm'], 'Đó là cái khăn: lau càng nhiều, khăn càng ướt.')
    ] },

    /* ---------------- ĐỀ 5 ---------------- */
    { id: 5, topic: 'Ông bà yêu quý', items: [
      MC('tv', 'Từ nào thường dùng để tả mái tóc của bà?', ['bạc phơ', 'chạy nhảy', 'nấu nướng', 'đọc sách'], 0, '“Bạc phơ” là từ chỉ đặc điểm của mái tóc.'),
      MC('tv', 'Từ nào thể hiện sự quan tâm ông bà?', ['hỗn láo', 'chăm sóc', 'bỏ mặc', 'cãi lại'], 1, 'Chăm sóc ông bà thể hiện sự quan tâm, hiếu thảo.'),
      MC('np', 'Câu nào là câu nêu đặc điểm?', ['Bà em đang kể chuyện.', 'Ông em là thợ mộc.', 'Mái tóc bà bạc trắng.', 'Ông đi dạo trong vườn.'], 2, 'Câu theo mẫu Ai (cái gì) thế nào?'),
      FI('tv', 'Hoàn thành câu: “Kính ___ yêu trẻ.”', ['già'], 'Kính già yêu trẻ.'),
      FI('np', 'Điền dấu câu thích hợp vào cuối câu cảm: “Ôi, bà kể chuyện hay quá ___”', ['!', 'dấu chấm than', 'dấu than'], 'Câu bày tỏ cảm xúc kết thúc bằng dấu chấm than (!).'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['sum họp', 'xum họp', 'sum hộp', 'xum hợp'], 0, 'Viết đúng: sum họp.'),
      FI('ct', 'Điền ai hoặc ay vào chỗ trống: “bàn t___”', ['ay'], 'Viết đúng: bàn tay.'),
      MA('tv', 'Nối mỗi từ với từ trái nghĩa', [['già', 'trẻ'], ['đầu tiên', 'cuối cùng'], ['vắng vẻ', 'đông đúc'], ['ít', 'nhiều']], 'Các cặp từ trái nghĩa.'),
      MA('np', 'Nối hai vế để tạo thành câu đúng', [['Bầu trời', 'trong xanh.'], ['Con mèo', 'kêu meo meo.'], ['Ông em', 'là cựu chiến binh.'], ['Đàn gà', 'mổ thóc.']], 'Ghép đúng nghĩa: Bầu trời trong xanh, con mèo kêu meo meo…'),
      OR('np', SX, 'Bà|thường|kể|chuyện cổ tích|cho|em|nghe', '.', 'Câu đúng: Bà thường kể chuyện cổ tích cho em nghe.'),
      OR('np', SX, 'Em|luôn|kính trọng|và|yêu quý|ông bà', '.', 'Câu đúng: Em luôn kính trọng và yêu quý ông bà.'),
      RD('Ông của Bống', 'Ông của Bống năm nay đã tám mươi tuổi. Râu ông bạc trắng như cước. Sáng nào ông cũng ra vườn tưới cây. Bống thường đọc báo cho ông nghe vì mắt ông đã kém.', [
        ['Ông của Bống bao nhiêu tuổi?', ['Bảy mươi tuổi', 'Tám mươi tuổi', 'Sáu mươi tuổi', 'Chín mươi tuổi'], 1, 'Ông đã tám mươi tuổi.'],
        ['Vì sao Bống đọc báo cho ông nghe?', ['Vì ông bận', 'Vì mắt ông đã kém', 'Vì ông không biết chữ', 'Vì ông đang ngủ'], 1, 'Bống đọc báo cho ông vì mắt ông đã kém.']]),
      LI('Bà ngoại của Lan sống ở quê. Vườn nhà bà có cây bưởi, cây na và cây ổi. Mỗi lần Lan về chơi, bà đều hái cho Lan những quả ổi chín vàng thơm phức.', [
        ['Bà ngoại của Lan sống ở đâu?', ['Ở thành phố', 'Ở quê', 'Ở nước ngoài', 'Ở cùng nhà Lan'], 1, 'Bà ngoại sống ở quê.'],
        ['Bà hái cho Lan quả gì?', ['Bưởi', 'Na', 'Ổi', 'Xoài'], 2, 'Bà hái cho Lan những quả ổi chín vàng.']]),
      FI('cd', 'Câu đố: “Hai mắt tròn tròn bằng kính, ông bà đeo vào đọc chữ nhỏ cho rõ.” Là cái gì?', ['kính', 'cái kính', 'kính lão', 'mắt kính', 'kính mắt', 'chiếc kính'], 'Đó là cái kính (kính lão).')
    ] },

    /* ---------------- ĐỀ 6 ---------------- */
    { id: 6, topic: 'Bạn bè của em', items: [
      MC('tv', 'Từ nào nói về tình bạn?', ['thân thiết', 'cao lớn', 'mặn mòi', 'ồn ào'], 0, 'Bạn bè thân thiết.'),
      MC('tv', 'Từ nào trái nghĩa với “đoàn kết”?', ['thân thiện', 'chia rẽ', 'giúp đỡ', 'yêu thương'], 1, 'Đoàn kết – chia rẽ là cặp từ trái nghĩa.'),
      MC('np', 'Từ nào chỉ hoạt động trong câu “Tùng và Minh cùng làm bài tập.”?', ['Tùng', 'làm', 'bài tập', 'Minh'], 1, '“Làm” là từ chỉ hoạt động.'),
      FI('tv', 'Điền từ: “Bạn bè cần ___ đỡ nhau khi gặp khó khăn.”', ['giúp'], 'Bạn bè cần giúp đỡ nhau.'),
      FI('np', 'Trong câu “Mai và Hoa là đôi bạn thân.”, bộ phận trả lời câu hỏi “Ai?” là gì?', ['mai và hoa'], 'Bộ phận trả lời câu hỏi Ai?: Mai và Hoa.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['giúp đỡ', 'dúp đỡ', 'rúp đỡ', 'giúp đở'], 0, 'Viết đúng: giúp đỡ.'),
      FI('ct', 'Điền s hoặc x vào chỗ trống: “chia ___ẻ”', ['s'], 'Viết đúng: chia sẻ.'),
      MA('tv', 'Nối tình huống với lời nói phù hợp', [['Bạn cho em mượn bút', 'Cảm ơn bạn nhé!'], ['Em làm rơi sách của bạn', 'Xin lỗi bạn, mình không cố ý.'], ['Gặp bạn buổi sáng', 'Chào bạn!'], ['Bạn được điểm mười', 'Chúc mừng bạn!']], 'Cảm ơn, xin lỗi, chào hỏi, chúc mừng đúng lúc.'),
      MA('tv', 'Nối mỗi từ với từ gần nghĩa', [['giúp đỡ', 'hỗ trợ'], ['vui mừng', 'phấn khởi'], ['chăm sóc', 'săn sóc'], ['hiền lành', 'hiền hậu']], 'Các cặp từ gần nghĩa.'),
      OR('np', SX, 'Chúng em|cùng nhau|học tập|và|vui chơi', '.', 'Câu đúng: Chúng em cùng nhau học tập và vui chơi.'),
      OR('np', SX, 'Bạn Hùng|luôn|giúp đỡ|các bạn|trong lớp', '.', 'Câu đúng: Bạn Hùng luôn giúp đỡ các bạn trong lớp.'),
      RD('Đôi bạn', 'Thỏ và Sóc là đôi bạn thân. Một hôm, Thỏ bị ốm nằm ở nhà. Sóc mang đến cho Thỏ một giỏ cà rốt và kể chuyện cho Thỏ nghe. Thỏ cảm động nói: “Cảm ơn Sóc, cậu thật là người bạn tốt!”', [
        ['Chuyện gì đã xảy ra với Thỏ?', ['Thỏ bị lạc đường', 'Thỏ bị ốm', 'Thỏ bị ngã', 'Thỏ mất đồ chơi'], 1, 'Thỏ bị ốm nằm ở nhà.'],
        ['Sóc mang gì đến thăm Thỏ?', ['Một giỏ hạt dẻ', 'Một giỏ cà rốt', 'Một bó hoa', 'Một quả táo'], 1, 'Sóc mang đến một giỏ cà rốt.']]),
      LI('Trong lớp, Lan ngồi cạnh Hà. Hôm ấy Hà quên mang bút màu. Lan liền chia cho Hà một nửa hộp bút màu của mình. Hai bạn cùng vẽ một bức tranh thật đẹp về mùa xuân.', [
        ['Hà quên mang gì?', ['Thước kẻ', 'Bút màu', 'Vở vẽ', 'Cục tẩy'], 1, 'Hà quên mang bút màu.'],
        ['Hai bạn cùng vẽ tranh về mùa nào?', ['Mùa xuân', 'Mùa hạ', 'Mùa thu', 'Mùa đông'], 0, 'Hai bạn vẽ tranh về mùa xuân.']]),
      FI('cd', 'Câu đố: “Con gì nhảy nhót trên cành, đuôi to xù xù, thích ăn hạt dẻ?”', ['sóc', 'con sóc', 'chú sóc'], 'Đó là con sóc.')
    ] },

    /* ---------------- ĐỀ 7 ---------------- */
    { id: 7, topic: 'Thầy cô và mái trường', items: [
      MC('tv', 'Từ nào chỉ người làm việc dạy học ở trường?', ['bác nông dân', 'cô giáo', 'chú công an', 'bác thợ may'], 1, 'Cô giáo dạy học ở trường.'),
      MC('tv', 'Từ nào chỉ đức tính của thầy cô?', ['tận tụy', 'nghịch ngợm', 'lười nhác', 'hấp tấp'], 0, 'Thầy cô tận tụy với học sinh.'),
      MC('np', 'Câu nào là câu giới thiệu?', ['Cô giáo em rất hiền.', 'Cô giáo em là cô Thu.', 'Cô đang chấm bài.', 'Cô dạy em tập viết.'], 1, 'Câu theo mẫu Ai là gì?'),
      FI('tv', 'Hoàn thành tục ngữ: “Không thầy đố mày làm ___”', ['nên'], 'Tục ngữ: Không thầy đố mày làm nên.'),
      FI('np', 'Điền dấu câu thích hợp vào chỗ trống: “Cô giáo dạy em đọc ___ viết và làm toán.”', [',', 'dấu phẩy'], 'Dùng dấu phẩy để ngăn cách các từ cùng loại: đọc, viết và làm toán.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['bảng đen', 'bản đen', 'bảng đền', 'bản đền'], 0, 'Viết đúng: bảng đen (vần ang).'),
      FI('ct', 'Điền ch hoặc tr vào chỗ trống: “___ường học”', ['tr'], 'Viết đúng: trường học.'),
      MA('tv', 'Nối sự vật ở trường với đặc điểm phù hợp', [['Sân trường', 'rộng rãi'], ['Bảng', 'đen bóng'], ['Viên phấn', 'trắng tinh'], ['Cột cờ', 'cao vút']], 'Sân trường rộng rãi, bảng đen bóng, phấn trắng tinh, cột cờ cao vút.'),
      MA('tv', 'Nối từ với nghĩa của từ', [['học sinh', 'người đi học'], ['thư viện', 'nơi để sách cho mọi người đọc'], ['giáo viên', 'người dạy học'], ['lớp học', 'phòng để học sinh học bài']], 'Hiểu nghĩa của từ.'),
      OR('np', SX, 'Cô giáo|dạy|em|rất|tận tình', '.', 'Câu đúng: Cô giáo dạy em rất tận tình.', ['Cô giáo em dạy rất tận tình']),
      OR('np', SX, 'Em|yêu|mái trường|như|ngôi nhà|thứ hai', '.', 'Câu đúng: Em yêu mái trường như ngôi nhà thứ hai.'),
      RD('Cô giáo của em', 'Cô Mai dạy lớp 2A. Giọng cô ấm áp, dịu dàng. Hôm nào trời lạnh, cô đều nhắc các bạn mặc áo ấm. Khi bạn Tuấn bị ngã, cô đã băng vết thương và đưa Tuấn về tận nhà.', [
        ['Giọng cô Mai như thế nào?', ['To và vang', 'Ấm áp, dịu dàng', 'Nhỏ và yếu', 'Nghiêm khắc'], 1, 'Giọng cô ấm áp, dịu dàng.'],
        ['Cô Mai đã làm gì khi bạn Tuấn bị ngã?', ['Gọi điện cho bố mẹ Tuấn', 'Băng vết thương và đưa Tuấn về nhà', 'Cho Tuấn nghỉ học', 'Mua kẹo cho Tuấn'], 1, 'Cô băng vết thương và đưa Tuấn về tận nhà.']]),
      LI('Thư viện trường em có rất nhiều sách. Có sách truyện, sách khoa học và cả sách tranh. Thứ Sáu hằng tuần, lớp em được lên thư viện đọc sách. Em thích nhất là cuốn truyện về các loài chim.', [
        ['Lớp em lên thư viện vào ngày nào?', ['Thứ Hai', 'Thứ Tư', 'Thứ Sáu', 'Chủ nhật'], 2, 'Thứ Sáu hằng tuần, lớp em lên thư viện.'],
        ['Em thích nhất cuốn truyện về gì?', ['Các loài cá', 'Các loài chim', 'Các loài hoa', 'Các vì sao'], 1, 'Em thích cuốn truyện về các loài chim.']]),
      FI('cd', 'Câu đố: “Mình trắng nho nhỏ, viết lên bảng đen thì để lại nét trắng.” Là gì?', ['phấn', 'viên phấn', 'cục phấn'], 'Đó là viên phấn.')
    ] },

    /* ---------------- ĐỀ 8 ---------------- */
    { id: 8, topic: 'Vẻ đẹp quanh em', items: [
      MC('tv', 'Từ nào chỉ màu sắc?', ['thơm ngát', 'đỏ thắm', 'mềm mại', 'ngọt lịm'], 1, '“Đỏ thắm” chỉ màu sắc.'),
      MC('tv', 'Từ nào chỉ đặc điểm của bông hoa?', ['tưới', 'tươi thắm', 'hái', 'trồng'], 1, '“Tươi thắm” là từ chỉ đặc điểm.'),
      MC('np', 'Trong câu “Vườn hoa nhà em rất rực rỡ.”, từ chỉ đặc điểm là:', ['vườn hoa', 'nhà em', 'rất', 'rực rỡ'], 3, '“Rực rỡ” nêu đặc điểm của vườn hoa.'),
      FI('tv', 'Chọn từ (thơm ngát / ngọt lịm) điền vào chỗ trống: “Hoa nhài nở trắng, tỏa hương ___ khắp vườn.”', ['thơm ngát'], 'Hương hoa thơm ngát; ngọt lịm dùng cho vị.'),
      FI('np', 'Viết từ chỉ sự vật trong câu: “Bông hồng đỏ thắm.”', ['bông hồng', 'hồng', 'hoa hồng'], 'Từ chỉ sự vật: bông hồng.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['rực rỡ', 'dực dỡ', 'rực rở', 'giực giỡ'], 0, 'Viết đúng: rực rỡ.'),
      FI('ct', 'Điền d hoặc gi vào chỗ trống: “___ó thổi mát rượi”', ['gi'], 'Viết đúng: gió.'),
      MA('tv', 'Nối sự vật với màu sắc đặc trưng', [['Lá non', 'xanh mướt'], ['Đám mây', 'trắng bồng bềnh'], ['Hoa phượng', 'đỏ rực'], ['Hoa cúc', 'vàng tươi']], 'Mỗi sự vật có màu sắc đặc trưng.'),
      MA('tv', 'Nối sự vật với âm thanh của nó', [['Suối chảy', 'róc rách'], ['Chim hót', 'líu lo'], ['Mưa rơi', 'lộp độp'], ['Ong bay', 'vo ve']], 'Các từ chỉ âm thanh.'),
      OR('np', SX, 'Những bông hoa|đua nhau|khoe sắc|trong|nắng sớm', '.', 'Câu đúng: Những bông hoa đua nhau khoe sắc trong nắng sớm.'),
      OR('np', SX, 'Hồ nước|trong veo|như|một tấm gương', '.', 'Câu đúng: Hồ nước trong veo như một tấm gương.'),
      RD('Khu vườn nhỏ', 'Sau nhà Vy có một khu vườn nhỏ. Mùa xuân, cây cối đâm chồi nảy lộc. Hoa hồng, hoa cúc, hoa mười giờ thi nhau nở. Bướm vàng, bướm trắng bay rập rờn. Vy rất yêu khu vườn ấy.', [
        ['Khu vườn nhỏ ở đâu?', ['Trước nhà Vy', 'Sau nhà Vy', 'Ở trường học', 'Ở công viên'], 1, 'Sau nhà Vy có một khu vườn nhỏ.'],
        ['Những con bướm trong vườn có màu gì?', ['Vàng và trắng', 'Đỏ và xanh', 'Tím và hồng', 'Đen và nâu'], 0, 'Bướm vàng, bướm trắng bay rập rờn.']]),
      LI('Công viên gần nhà em có một hồ nước rộng. Quanh hồ trồng nhiều cây liễu rủ. Buổi chiều, mọi người ra công viên tập thể dục, đi dạo. Em thích ngắm những chú vịt bơi tung tăng trên mặt hồ.', [
        ['Quanh hồ trồng cây gì?', ['Cây bàng', 'Cây liễu', 'Cây phượng', 'Cây dừa'], 1, 'Quanh hồ trồng nhiều cây liễu rủ.'],
        ['Em thích ngắm con gì trên mặt hồ?', ['Những chú cá', 'Những chú vịt', 'Những chú ngỗng', 'Những chú chim'], 1, 'Em thích ngắm những chú vịt bơi tung tăng.']]),
      FI('cd', 'Câu đố: “Hoa gì nở vào mùa hè, đỏ rực như lửa, báo hiệu mùa thi?”', ['hoa phượng', 'phượng', 'phượng vĩ', 'hoa phượng vĩ'], 'Đó là hoa phượng.')
    ] },

    /* ---------------- ĐỀ 9 ---------------- */
    { id: 9, topic: 'Bốn mùa tươi đẹp', items: [
      MC('tv', 'Hoa đào, hoa mai thường nở vào mùa nào?', ['Mùa xuân', 'Mùa hạ', 'Mùa thu', 'Mùa đông'], 0, 'Hoa đào, hoa mai nở vào mùa xuân, dịp Tết.'),
      MC('tv', 'Từ nào chỉ đặc điểm của mùa đông?', ['nóng bức', 'lạnh giá', 'ấm áp', 'oi ả'], 1, 'Mùa đông lạnh giá.'),
      MC('np', 'Câu “Mùa thu, bầu trời trong xanh.” thuộc kiểu câu nào?', ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu hỏi'], 2, '“Trong xanh” nêu đặc điểm – câu nêu đặc điểm.'),
      FI('tv', 'Điền số thích hợp: “Một năm có ___ mùa: xuân, hạ, thu, đông.”', ['4', 'bốn'], 'Một năm có 4 mùa.'),
      FI('np', 'Câu “Mùa hè rất nóng.” trả lời câu hỏi “Cái gì ___?” Hãy điền 2 tiếng còn thiếu.', ['thế nào'], 'Câu nêu đặc điểm trả lời câu hỏi Cái gì thế nào?'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['xuân sang', 'suân sang', 'xuân xang', 'suân xang'], 0, 'Viết đúng: xuân sang.'),
      FI('ct', 'Điền s hoặc x vào chỗ trống: “Cây cối đâm chồi ___anh tươi.”', ['x'], 'Viết đúng: xanh tươi.'),
      MA('tv', 'Nối mỗi mùa với đặc điểm của mùa đó', [['Mùa xuân', 'ấm áp, cây đâm chồi'], ['Mùa hạ', 'nắng nóng, ve kêu'], ['Mùa thu', 'mát mẻ, trăng rằm sáng'], ['Mùa đông', 'lạnh giá, gió bấc']], 'Mỗi mùa có một đặc điểm riêng.'),
      MA('np', 'Nối hai vế để tạo thành câu nêu đặc điểm', [['Nắng hè', 'chói chang.'], ['Gió đông', 'lạnh buốt.'], ['Trăng thu', 'tròn vành vạnh.'], ['Mưa xuân', 'lất phất.']], 'Nắng hè chói chang, gió đông lạnh buốt, trăng thu tròn vành vạnh, mưa xuân lất phất.'),
      OR('np', SX, 'Mùa thu,|em|được|rước đèn|phá cỗ', '.', 'Câu đúng: Mùa thu, em được rước đèn phá cỗ.'),
      OR('np', SX, 'Mùa đông,|gió bấc|thổi|lạnh buốt', '.', 'Câu đúng: Mùa đông, gió bấc thổi lạnh buốt.'),
      RD('Bốn mùa', 'Xuân về, cây cối khoác áo mới. Hè sang, nắng vàng rực rỡ, ve kêu râm ran. Thu đến, trời trong xanh, gió heo may se lạnh. Đông tới, mọi người mặc áo ấm đi đường. Mỗi mùa có một vẻ đẹp riêng.', [
        ['Tiếng ve kêu râm ran vào mùa nào?', ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'], 1, 'Hè sang, ve kêu râm ran.'],
        ['Gió heo may xuất hiện vào mùa nào?', ['Mùa xuân', 'Mùa hè', 'Mùa thu', 'Mùa đông'], 2, 'Thu đến, gió heo may se lạnh.']]),
      LI('Đêm Trung thu, trăng tròn và sáng. Các bạn nhỏ cầm đèn ông sao đi khắp xóm. Bà bày mâm cỗ có bánh nướng, bánh dẻo và bưởi. Bé Hoa thích nhất chiếc đèn cá chép bố làm cho.', [
        ['Các bạn nhỏ cầm đèn gì đi khắp xóm?', ['Đèn lồng', 'Đèn ông sao', 'Đèn pin', 'Đèn kéo quân'], 1, 'Các bạn nhỏ cầm đèn ông sao.'],
        ['Bé Hoa thích nhất chiếc đèn nào?', ['Đèn ông sao', 'Đèn cá chép', 'Đèn con thỏ', 'Đèn kéo quân'], 1, 'Bé Hoa thích nhất chiếc đèn cá chép bố làm.']]),
      FI('cd', 'Câu đố: “Mùa gì nắng nóng chang chang, phượng hồng nở thắm, ve vang khắp vườn?”', ['mùa hè', 'hè', 'mùa hạ', 'hạ'], 'Đó là mùa hè (mùa hạ).')
    ] },

    /* ---------------- ĐỀ 10 ---------------- */
    { id: 10, topic: 'Cây xanh quanh em', items: [
      MC('cd', 'Bộ phận nào của cây hút nước từ đất?', ['Lá', 'Hoa', 'Rễ', 'Quả'], 2, 'Rễ cây hút nước và chất dinh dưỡng từ đất.'),
      MC('tv', 'Từ nào chỉ hoạt động chăm sóc cây?', ['tưới nước', 'xanh tốt', 'cành lá', 'cao lớn'], 0, '“Tưới nước” là hoạt động chăm sóc cây.'),
      MC('np', 'Câu nào là câu nêu hoạt động?', ['Cây bàng rất to.', 'Bác nông dân đang bón phân cho lúa.', 'Đây là cây xoài.', 'Lá cây xanh mướt.'], 1, '“Bón phân” là hoạt động.'),
      FI('tv', 'Hoàn thành tục ngữ: “Ăn quả nhớ kẻ ___ cây”', ['trồng'], 'Tục ngữ: Ăn quả nhớ kẻ trồng cây.'),
      FI('np', 'Trong câu “Cây phượng rất cao.”, từ chỉ đặc điểm là gì?', ['cao', 'rất cao'], 'Từ chỉ đặc điểm: cao.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['xum xuê', 'sum suê', 'xum suê', 'sum xuê'], 1, 'Viết đúng: sum suê (cây cối sum suê).'),
      FI('ct', 'Điền ng hoặc ngh vào chỗ trống: “___ọn cây”', ['ng'], 'Viết ng trước o: ngọn cây.'),
      MA('tv', 'Nối cây với bộ phận thường dùng làm thức ăn', [['Cây lúa', 'hạt'], ['Cây cà rốt', 'củ'], ['Cây rau muống', 'thân và lá'], ['Cây cam', 'quả']], 'Ăn hạt lúa, củ cà rốt, thân lá rau muống, quả cam.'),
      MA('tv', 'Nối mỗi từ với từ trái nghĩa', [['héo úa', 'tươi tốt'], ['rậm rạp', 'thưa thớt'], ['to', 'nhỏ'], ['chín', 'xanh']], 'Các cặp từ trái nghĩa.'),
      OR('np', SX, 'Cây bàng|tỏa|bóng mát|khắp|sân trường', '.', 'Câu đúng: Cây bàng tỏa bóng mát khắp sân trường.'),
      OR('np', SX, 'Chúng em|trồng|cây|để|bảo vệ|môi trường', '.', 'Câu đúng: Chúng em trồng cây để bảo vệ môi trường.'),
      RD('Cây đa đầu ngõ', 'Đầu ngõ nhà em có một cây đa cổ thụ. Thân cây to đến mức ba bạn nhỏ ôm không xuể. Rễ cây ngoằn ngoèo như những con rắn. Trưa hè, các bác nông dân thường ngồi nghỉ dưới gốc đa.', [
        ['Cây đa ở đâu?', ['Giữa cánh đồng', 'Đầu ngõ nhà em', 'Trong sân trường', 'Bên bờ sông'], 1, 'Đầu ngõ nhà em có một cây đa cổ thụ.'],
        ['Rễ cây đa được so sánh với gì?', ['Những sợi dây', 'Những con rắn', 'Những cánh tay', 'Những chiếc đũa'], 1, 'Rễ cây ngoằn ngoèo như những con rắn.']]),
      LI('Bố trồng cho Tú một cây cam nhỏ trước sân. Ngày ngày Tú tưới nước, nhổ cỏ cho cây. Hai năm sau, cây cam ra hoa trắng muốt rồi kết quả. Những quả cam chín vàng, ăn ngọt lịm.', [
        ['Ai trồng cây cam cho Tú?', ['Ông', 'Mẹ', 'Bố', 'Anh'], 2, 'Bố trồng cho Tú một cây cam.'],
        ['Hoa cam có màu gì?', ['Trắng', 'Vàng', 'Đỏ', 'Tím'], 0, 'Cây cam ra hoa trắng muốt.']]),
      FI('cd', 'Câu đố: “Quả gì gai góc bên ngoài, múi vàng thơm ngọt, ai ai cũng thèm?”', ['mít', 'quả mít', 'trái mít'], 'Đó là quả mít.')
    ] },

    /* ---------------- ĐỀ 11 ---------------- */
    { id: 11, topic: 'Thế giới loài vật', items: [
      MC('tv', 'Con vật nào sống dưới nước?', ['con gà', 'con cá', 'con mèo', 'con chim'], 1, 'Con cá sống dưới nước.'),
      MC('tv', 'Từ nào chỉ đặc điểm của chú thỏ?', ['nhút nhát', 'gáy', 'bơi', 'bay'], 0, 'Thỏ nhút nhát – từ chỉ đặc điểm.'),
      MC('np', 'Trong câu “Chú gà trống gáy vang.”, bộ phận trả lời câu hỏi “Con gì?” là:', ['Chú gà trống', 'gáy', 'vang', 'gáy vang'], 0, 'Con gì gáy vang? – Chú gà trống.'),
      FI('tv', 'Hoàn thành thành ngữ: “Nhanh như ___”', ['sóc', 'cắt', 'chớp', 'con sóc'], 'Thành ngữ: Nhanh như sóc / nhanh như cắt / nhanh như chớp.'),
      FI('np', 'Viết từ chỉ hoạt động trong câu: “Đàn cá bơi tung tăng.”', ['bơi'], 'Từ chỉ hoạt động: bơi.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['con trâu', 'con châu', 'con trâo', 'con chầu'], 0, 'Viết đúng: con trâu.'),
      FI('ct', 'Điền g hoặc gh vào chỗ trống: “con ___à”', ['g'], 'Viết g trước a: con gà.'),
      MA('tv', 'Nối con vật với tiếng kêu', [['Con mèo', 'meo meo'], ['Con chó', 'gâu gâu'], ['Con vịt', 'cạp cạp'], ['Con gà trống', 'ò ó o']], 'Tiếng kêu của các con vật.'),
      MA('tv', 'Nối con vật với nơi ở', [['Con cá', 'dưới nước'], ['Con chim', 'tổ trên cành cây'], ['Con lợn', 'chuồng'], ['Con giun', 'dưới lòng đất']], 'Nơi ở của các con vật.'),
      OR('np', SX, 'Chú mèo|nằm|sưởi nắng|bên|hiên nhà', '.', 'Câu đúng: Chú mèo nằm sưởi nắng bên hiên nhà.'),
      OR('np', SX, 'Đàn gà con|chạy|theo|mẹ|kiếm mồi', '.', 'Câu đúng: Đàn gà con chạy theo mẹ kiếm mồi.'),
      RD('Chú chó Mực', 'Nhà Bông nuôi một chú chó tên là Mực. Mực có bộ lông đen mượt, đôi mắt tròn xoe. Mỗi chiều Bông đi học về, Mực chạy ra cổng vẫy đuôi mừng rỡ. Ban đêm, Mực canh nhà rất giỏi.', [
        ['Chú chó Mực có bộ lông màu gì?', ['Vàng', 'Trắng', 'Đen', 'Nâu'], 2, 'Mực có bộ lông đen mượt.'],
        ['Ban đêm, Mực làm gì?', ['Ngủ say', 'Canh nhà', 'Đi chơi', 'Bắt chuột'], 1, 'Ban đêm, Mực canh nhà rất giỏi.']]),
      LI('Trong vườn bách thú có rất nhiều con vật. Voi có cái vòi dài và đôi tai to như cái quạt. Hươu cao cổ có cái cổ rất dài. Khỉ thì leo trèo thoăn thoắt, ai nhìn cũng phải bật cười.', [
        ['Con vật nào có đôi tai to như cái quạt?', ['Hươu cao cổ', 'Voi', 'Khỉ', 'Ngựa vằn'], 1, 'Voi có đôi tai to như cái quạt.'],
        ['Con khỉ được tả như thế nào?', ['Đi chậm chạp', 'Leo trèo thoăn thoắt', 'Bơi rất giỏi', 'Ngủ cả ngày'], 1, 'Khỉ leo trèo thoăn thoắt.']]),
      FI('cd', 'Câu đố: “Con gì có cái mai cứng trên lưng, đi rất chậm, sống rất lâu năm?”', ['rùa', 'con rùa'], 'Đó là con rùa.')
    ] },

    /* ---------------- ĐỀ 12 ---------------- */
    { id: 12, topic: 'Mẹ yêu của em', items: [
      MC('tv', 'Từ nào chỉ tình cảm của em với mẹ?', ['kính yêu', 'nhanh nhẹn', 'to lớn', 'xanh biếc'], 0, '“Kính yêu” là từ chỉ tình cảm.'),
      MC('tv', 'Từ nào chỉ hoạt động mẹ chăm sóc em?', ['ru ngủ', 'dịu dàng', 'hiền hậu', 'ấm áp'], 0, '“Ru ngủ” là từ chỉ hoạt động.'),
      MC('np', 'Câu nào là câu hỏi?', ['Mẹ ơi, con yêu mẹ lắm!', 'Mẹ đi làm về chưa ạ?', 'Mẹ em là bác sĩ.', 'Mẹ đang nấu cơm.'], 1, 'Câu hỏi kết thúc bằng dấu chấm hỏi.'),
      FI('tv', 'Hoàn thành ca dao: “Công cha như núi Thái Sơn, Nghĩa mẹ như nước trong ___ chảy ra.”', ['nguồn'], 'Nghĩa mẹ như nước trong nguồn chảy ra.'),
      FI('np', 'Chọn từ (ấm áp / chạy nhảy) để hoàn thành câu nêu đặc điểm: “Bàn tay mẹ rất ___.”', ['ấm áp'], 'Câu nêu đặc điểm cần từ chỉ đặc điểm: ấm áp.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['chăm sóc', 'trăm sóc', 'chăm xóc', 'trăm xóc'], 0, 'Viết đúng: chăm sóc.'),
      FI('ct', 'Điền r, d hoặc gi vào chỗ trống: “Mẹ ___u con ngủ.”', ['r'], 'Viết đúng: ru con ngủ.'),
      MA('tv', 'Nối mỗi từ với từ trái nghĩa', [['thương', 'ghét'], ['ngoan', 'hư'], ['thức', 'ngủ'], ['nóng', 'lạnh']], 'Các cặp từ trái nghĩa.'),
      MA('np', 'Nối câu với dấu câu cần đặt ở cuối câu', [['Mẹ có mệt không', 'dấu chấm hỏi'], ['Mẹ em làm y tá', 'dấu chấm'], ['Ôi, mẹ về rồi', 'dấu chấm than']], 'Câu hỏi – dấu chấm hỏi; câu kể – dấu chấm; câu cảm – dấu chấm than.'),
      OR('np', SX, 'Mẹ|là|người|em|yêu|nhất', '.', 'Câu đúng: Mẹ là người em yêu nhất.'),
      OR('np', SX, 'Đêm nào|mẹ|cũng|quạt|cho|em|ngủ', '.', 'Câu đúng: Đêm nào mẹ cũng quạt cho em ngủ.'),
      RD('Mẹ của Minh', 'Mẹ của Minh là y tá. Có hôm mẹ trực đêm ở bệnh viện, sáng hôm sau mới về. Minh thương mẹ lắm. Mỗi khi mẹ về, Minh đều rót cho mẹ một cốc nước ấm và tự giác học bài để mẹ yên tâm nghỉ ngơi.', [
        ['Mẹ của Minh làm nghề gì?', ['Giáo viên', 'Y tá', 'Công nhân', 'Nông dân'], 1, 'Mẹ của Minh là y tá.'],
        ['Minh làm gì khi mẹ về?', ['Đòi mẹ mua quà', 'Rót nước ấm cho mẹ', 'Đi chơi với bạn', 'Xem ti vi'], 1, 'Minh rót cho mẹ một cốc nước ấm.']]),
      LI('Hôm nay là sinh nhật mẹ. Bé Nga và bố bí mật chuẩn bị quà. Bố mua một bó hoa hồng. Nga tự tay vẽ tấm thiệp có hình mẹ đang cười. Mẹ nhận quà, ôm Nga vào lòng thật chặt.', [
        ['Bố mua món quà gì?', ['Bó hoa hồng', 'Chiếc bánh kem', 'Chiếc khăn', 'Đôi dép'], 0, 'Bố mua một bó hoa hồng.'],
        ['Nga tự tay làm món quà gì?', ['Vòng tay', 'Tấm thiệp', 'Hộp quà', 'Bông hoa giấy'], 1, 'Nga tự tay vẽ tấm thiệp.']]),
      FI('cd', 'Câu đố: “Có cánh mà chẳng biết bay, ngày đêm quay mãi, mát ngay cả nhà.” Là cái gì?', ['quạt', 'cái quạt', 'quạt điện', 'quạt máy', 'chiếc quạt'], 'Đó là cái quạt (quạt điện).')
    ] },

    /* ---------------- ĐỀ 13 ---------------- */
    { id: 13, topic: 'Quê hương em', items: [
      MC('tv', 'Từ nào chỉ cảnh vật ở làng quê?', ['tòa nhà cao tầng', 'cánh đồng lúa', 'đường cao tốc', 'siêu thị'], 1, 'Cánh đồng lúa là cảnh vật làng quê.'),
      MC('tv', 'Từ nào gần nghĩa với “quê hương”?', ['quê nhà', 'thành phố', 'nước ngoài', 'trường học'], 0, 'Quê hương – quê nhà là từ gần nghĩa.'),
      MC('np', 'Câu nào là câu nêu đặc điểm?', ['Bác nông dân cày ruộng.', 'Cánh đồng lúa chín vàng óng.', 'Đây là dòng sông quê em.', 'Đàn trâu gặm cỏ.'], 1, '“Vàng óng” nêu đặc điểm.'),
      FI('tv', 'Điền từ còn thiếu trong câu thơ: “Quê hương là chùm khế ___”', ['ngọt'], 'Câu thơ: Quê hương là chùm khế ngọt.'),
      FI('np', 'Câu “Dòng sông, cánh đồng, lũy tre đều rất đẹp.” có mấy từ chỉ sự vật? (viết số)', ['3', 'ba'], 'Có 3 từ chỉ sự vật: dòng sông, cánh đồng, lũy tre.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['lũy tre', 'nũy tre', 'lũy che', 'nũy che'], 0, 'Viết đúng: lũy tre.'),
      FI('ct', 'Điền ch hoặc tr vào chỗ trống: “___ợ quê”', ['ch'], 'Viết đúng: chợ quê.'),
      MA('tv', 'Nối cảnh vật làng quê với đặc điểm', [['Lũy tre', 'xanh rì rào'], ['Cánh đồng', 'rộng mênh mông'], ['Dòng sông', 'uốn khúc'], ['Mái đình', 'cổ kính']], 'Mỗi cảnh vật có đặc điểm riêng.'),
      MA('tv', 'Nối người với công việc', [['Bác nông dân', 'cày ruộng'], ['Chú ngư dân', 'đánh cá'], ['Cô thợ may', 'may quần áo'], ['Bác thợ mộc', 'đóng bàn ghế']], 'Mỗi nghề có công việc riêng.'),
      OR('np', SX, 'Quê|em|có|dòng sông|xanh biếc', '.', 'Câu đúng: Quê em có dòng sông xanh biếc.'),
      OR('np', SX, 'Những cánh cò|trắng|bay|lượn|trên|đồng lúa', '.', 'Câu đúng: Những cánh cò trắng bay lượn trên đồng lúa.'),
      RD('Quê nội', 'Quê nội của Hưng ở miền Tây. Ở đó có những con kênh dài và những vườn cây trĩu quả. Người dân đi lại bằng xuồng, ghe. Hưng thích nhất là đi chợ nổi với bà vào sáng sớm.', [
        ['Quê nội của Hưng ở đâu?', ['Miền núi', 'Miền Tây', 'Miền biển', 'Thành phố'], 1, 'Quê nội của Hưng ở miền Tây.'],
        ['Hưng thích nhất điều gì?', ['Đi xuồng trên kênh', 'Hái trái cây', 'Đi chợ nổi với bà', 'Câu cá'], 2, 'Hưng thích nhất là đi chợ nổi với bà.']]),
      LI('Làng em nằm bên dòng sông Hồng. Đầu làng có cây đa, giếng nước và mái đình. Chiều chiều, lũ trẻ chăn trâu trên đê và thả diều. Em yêu làng quê của em lắm.', [
        ['Làng em nằm bên dòng sông nào?', ['Sông Hồng', 'Sông Đà', 'Sông Hương', 'Sông Mã'], 0, 'Làng em nằm bên dòng sông Hồng.'],
        ['Đầu làng có những gì?', ['Cây đa, giếng nước, mái đình', 'Trường học, bệnh viện', 'Chợ và bến xe', 'Nhà máy và cửa hàng'], 0, 'Đầu làng có cây đa, giếng nước và mái đình.']]),
      FI('cd', 'Câu đố: “Con gì to lớn, sừng cong, kéo cày giúp bác nông dân trên đồng?”', ['trâu', 'con trâu'], 'Đó là con trâu.')
    ] },

    /* ---------------- ĐỀ 14 ---------------- */
    { id: 14, topic: 'Bác Hồ kính yêu', items: [
      MC('cd', 'Bác Hồ sinh ngày tháng năm nào?', ['19/5/1890', '2/9/1945', '1/6/1890', '3/2/1930'], 0, 'Bác Hồ sinh ngày 19 tháng 5 năm 1890.'),
      MC('tv', 'Từ nào thể hiện tình cảm của thiếu nhi với Bác Hồ?', ['kính yêu', 'xa lạ', 'giận dỗi', 'ganh tị'], 0, 'Thiếu nhi kính yêu Bác Hồ.'),
      MC('np', 'Câu “Bác Hồ là vị lãnh tụ kính yêu của dân tộc Việt Nam.” thuộc kiểu câu nào?', ['Câu giới thiệu', 'Câu nêu hoạt động', 'Câu nêu đặc điểm', 'Câu cảm'], 0, 'Câu theo mẫu Ai là gì? – câu giới thiệu.'),
      FI('cd', 'Điền từ còn thiếu trong điều thứ nhất của Năm điều Bác Hồ dạy: “Yêu Tổ quốc, yêu ___”', ['đồng bào'], 'Điều 1: Yêu Tổ quốc, yêu đồng bào.'),
      FI('np', 'Viết từ chỉ hoạt động trong câu: “Bác Hồ chăm sóc cây vú sữa.”', ['chăm sóc'], 'Từ chỉ hoạt động: chăm sóc.'),
      MC('ct', 'Cách viết nào đúng?', ['Bác Hồ', 'bác hồ', 'Bác hồ', 'bác Hồ'], 0, 'Viết hoa để tỏ lòng kính trọng: Bác Hồ.'),
      FI('ct', 'Điền s hoặc x vào chỗ trống: “Bác ___ống rất giản dị.”', ['s'], 'Viết đúng: sống.'),
      MA('cd', 'Nối để hoàn thành Năm điều Bác Hồ dạy thiếu niên, nhi đồng', [['Học tập tốt,', 'lao động tốt'], ['Đoàn kết tốt,', 'kỷ luật tốt'], ['Giữ gìn vệ sinh', 'thật tốt'], ['Khiêm tốn, thật thà,', 'dũng cảm']], 'Năm điều Bác Hồ dạy: Yêu Tổ quốc, yêu đồng bào; Học tập tốt, lao động tốt; Đoàn kết tốt, kỷ luật tốt; Giữ gìn vệ sinh thật tốt; Khiêm tốn, thật thà, dũng cảm.'),
      MA('tv', 'Nối từ với nghĩa của từ', [['giản dị', 'đơn giản, không cầu kì'], ['thiếu nhi', 'trẻ em'], ['kính yêu', 'kính trọng và yêu quý'], ['lãnh tụ', 'người đứng đầu, dẫn dắt nhân dân']], 'Hiểu nghĩa của từ.'),
      OR('np', SX, 'Thiếu nhi|Việt Nam|luôn|nhớ ơn|Bác Hồ', '.', 'Câu đúng: Thiếu nhi Việt Nam luôn nhớ ơn Bác Hồ.'),
      OR('np', SX, 'Bác Hồ|dành|tình yêu thương|cho|các cháu|thiếu nhi', '.', 'Câu đúng: Bác Hồ dành tình yêu thương cho các cháu thiếu nhi.'),
      RD('Bác Hồ với thiếu nhi', 'Bác Hồ rất yêu thiếu nhi. Mỗi dịp Tết Trung thu, Bác thường gửi thư và quà cho các cháu. Có lần đến thăm một trại nhi đồng, Bác ân cần hỏi các cháu ăn có no không, ngủ có ngon không.', [
        ['Dịp Tết Trung thu, Bác Hồ thường làm gì?', ['Đi du lịch', 'Gửi thư và quà cho các cháu', 'Tổ chức hội chợ', 'Viết sách'], 1, 'Bác thường gửi thư và quà cho các cháu.'],
        ['Bác đến thăm nơi nào?', ['Một bệnh viện', 'Một trại nhi đồng', 'Một nhà máy', 'Một cánh đồng'], 1, 'Bác đến thăm một trại nhi đồng.']]),
      LI('Ở Phủ Chủ tịch, Bác Hồ sống trong một ngôi nhà sàn nhỏ bằng gỗ. Quanh nhà có ao cá và vườn cây. Bác thường dậy sớm tập thể dục và tự tay chăm sóc vườn cây.', [
        ['Bác Hồ sống trong ngôi nhà như thế nào?', ['Nhà cao tầng', 'Nhà sàn nhỏ bằng gỗ', 'Nhà ngói lớn', 'Lâu đài'], 1, 'Bác sống trong ngôi nhà sàn nhỏ bằng gỗ.'],
        ['Quanh nhà Bác có gì?', ['Ao cá và vườn cây', 'Bể bơi', 'Sân bóng', 'Chợ'], 0, 'Quanh nhà có ao cá và vườn cây.']]),
      FI('cd', 'Đố em: Ngày Quốc khánh nước Việt Nam là ngày nào? (viết ngày/tháng, ví dụ 1/6)', ['2/9', '2-9', '2/9/1945', '02/09', '2 tháng 9', 'ngày 2/9', 'ngày 2 tháng 9', '2.9'], 'Ngày 2/9/1945, Bác Hồ đọc bản Tuyên ngôn Độc lập. Ngày 2/9 là ngày Quốc khánh.')
    ] },

    /* ---------------- ĐỀ 15 ---------------- */
    { id: 15, topic: 'Đất nước Việt Nam', items: [
      MC('cd', 'Thủ đô của nước Việt Nam là:', ['Thành phố Hồ Chí Minh', 'Hà Nội', 'Huế', 'Đà Nẵng'], 1, 'Thủ đô của nước Việt Nam là Hà Nội.'),
      MC('cd', 'Lá cờ Tổ quốc Việt Nam có đặc điểm gì?', ['Nền đỏ, sao vàng năm cánh', 'Nền xanh, sao trắng', 'Nền vàng, sao đỏ', 'Nền trắng, sao xanh'], 0, 'Quốc kì Việt Nam: nền đỏ, ở giữa có ngôi sao vàng năm cánh.'),
      MC('tv', 'Từ nào chỉ đặc điểm của đất nước Việt Nam?', ['tươi đẹp', 'đi', 'đọc', 'nghe'], 0, '“Tươi đẹp” là từ chỉ đặc điểm.'),
      FI('cd', 'Trên bản đồ, hình dáng đất nước Việt Nam giống chữ cái nào? (viết 1 chữ cái)', ['s', 'chữ s'], 'Đất nước Việt Nam có hình chữ S.'),
      FI('np', 'Viết từ chỉ hoạt động trong câu: “Chúng em chào cờ vào sáng thứ Hai.”', ['chào cờ', 'chào'], 'Từ chỉ hoạt động: chào cờ.'),
      MC('ct', 'Tên riêng nào viết đúng?', ['Thành phố Hồ Chí Minh', 'thành phố hồ chí minh', 'Thành Phố hồ Chí minh', 'thành phố Hồ chí Minh'], 0, 'Viết hoa chữ đầu và mỗi tiếng trong tên riêng: Thành phố Hồ Chí Minh.'),
      FI('ct', 'Điền l hoặc n vào chỗ trống: “Tổ quốc ___on sông tươi đẹp.”', ['n'], 'Viết đúng: non sông.'),
      MA('cd', 'Nối địa danh với tỉnh, thành phố', [['Chùa Một Cột', 'Hà Nội'], ['Chợ Bến Thành', 'Thành phố Hồ Chí Minh'], ['Cầu Rồng', 'Đà Nẵng'], ['Đại Nội', 'Huế']], 'Các địa danh nổi tiếng của Việt Nam.'),
      MA('tv', 'Nối mỗi từ với từ trái nghĩa', [['chiến tranh', 'hòa bình'], ['rộng', 'hẹp'], ['sâu', 'nông'], ['dài', 'ngắn']], 'Các cặp từ trái nghĩa.'),
      OR('np', SX, 'Việt Nam|là|đất nước|em|yêu', '.', 'Câu đúng: Việt Nam là đất nước em yêu.'),
      OR('np', SX, 'Lá cờ đỏ|sao vàng|tung bay|trong|gió', '.', 'Câu đúng: Lá cờ đỏ sao vàng tung bay trong gió.'),
      RD('Vịnh Hạ Long', 'Vịnh Hạ Long ở tỉnh Quảng Ninh là một kì quan thiên nhiên. Trên mặt nước xanh biếc có hàng nghìn hòn đảo lớn nhỏ. Mỗi hòn đảo mang một dáng vẻ riêng: hòn giống con gà, hòn giống chiếc ấm. Du khách khắp nơi đến đây tham quan.', [
        ['Vịnh Hạ Long ở tỉnh nào?', ['Quảng Ninh', 'Khánh Hòa', 'Lào Cai', 'Cần Thơ'], 0, 'Vịnh Hạ Long ở tỉnh Quảng Ninh.'],
        ['Theo bài, có hòn đảo giống con vật nào?', ['Con gà', 'Con trâu', 'Con rồng', 'Con cá'], 0, 'Có hòn đảo giống con gà.']]),
      LI('Đất nước Việt Nam trải dài từ Bắc vào Nam. Miền Bắc có mùa đông lạnh. Miền Nam nắng ấm quanh năm. Ở đâu cũng có những cảnh đẹp và những con người chăm chỉ, hiếu khách.', [
        ['Miền nào có mùa đông lạnh?', ['Miền Bắc', 'Miền Nam', 'Cả hai miền', 'Không miền nào'], 0, 'Miền Bắc có mùa đông lạnh.'],
        ['Con người Việt Nam được nói đến như thế nào?', ['Chăm chỉ, hiếu khách', 'Lười biếng', 'Hay cáu giận', 'Ít nói'], 0, 'Con người chăm chỉ, hiếu khách.']]),
      FI('cd', 'Câu đố: “Hồ gì ở giữa thủ đô Hà Nội, có Tháp Rùa cổ kính?”', ['hồ gươm', 'hồ hoàn kiếm', 'gươm', 'hoàn kiếm'], 'Đó là Hồ Gươm (hồ Hoàn Kiếm).')
    ] },

    /* ---------------- ĐỀ 16 ---------------- */
    { id: 16, topic: 'Lời hay ý đẹp', items: [
      MC('tv', 'Khi được người lớn cho quà, em nói gì?', ['Cháu cảm ơn ạ!', 'Đưa đây!', 'Ừ.', 'Xin lỗi.'], 0, 'Nhận quà cần nói lời cảm ơn lễ phép.'),
      MC('tv', 'Từ nào dùng để thể hiện sự lễ phép khi trả lời người lớn?', ['ạ', 'hả', 'à', 'ừ'], 0, 'Thêm “ạ” để nói lễ phép với người lớn.'),
      MC('np', 'Câu nào là lời xin lỗi?', ['Mình chào bạn.', 'Con xin lỗi mẹ, lần sau con không thế nữa.', 'Cảm ơn cô ạ.', 'Chúc mừng sinh nhật bạn.'], 1, 'Lời xin lỗi có từ “xin lỗi”.'),
      FI('tv', 'Hoàn thành tục ngữ: “Lời chào cao hơn mâm ___”', ['cỗ'], 'Tục ngữ: Lời chào cao hơn mâm cỗ.'),
      FI('np', 'Điền từ còn thiếu vào lời chào: “Cháu ___ bác ạ!”', ['chào'], 'Lời chào: Cháu chào bác ạ!'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['lễ phép', 'lễ fép', 'nễ phép', 'lể phép'], 0, 'Viết đúng: lễ phép.'),
      FI('ct', 'Điền ương hoặc ươn vào chỗ trống: “yêu th___”', ['ương'], 'Viết đúng: yêu thương.'),
      MA('tv', 'Nối tình huống với lời nói phù hợp', [['Đến nhà bạn, gặp bố mẹ bạn', 'Cháu chào hai bác ạ!'], ['Muốn mượn bút của bạn', 'Bạn cho mình mượn bút nhé!'], ['Lỡ giẫm vào chân một bác', 'Cháu xin lỗi bác ạ!'], ['Được cô khen', 'Em cảm ơn cô ạ!']], 'Nói lời phù hợp với từng tình huống.'),
      MA('np', 'Nối câu với mục đích của câu', [['Bạn tên là gì?', 'Để hỏi'], ['Ôi, đẹp quá!', 'Để bày tỏ cảm xúc'], ['Em là học sinh lớp 2.', 'Để giới thiệu'], ['Hãy giữ trật tự!', 'Để yêu cầu, đề nghị']], 'Mỗi câu có mục đích nói khác nhau.'),
      OR('np', SX, 'Em|luôn|chào hỏi|lễ phép|với|người lớn', '.', 'Câu đúng: Em luôn chào hỏi lễ phép với người lớn.'),
      OR('np', SX, 'Con|xin phép|bố mẹ|đi|học|ạ', '.', 'Câu đúng: Con xin phép bố mẹ đi học ạ.'),
      RD('Bé Linh ngoan', 'Có khách đến chơi nhà. Bé Linh khoanh tay chào: “Cháu chào bác ạ!”. Linh mời bác ngồi rồi rót nước mời bác uống. Bác khen Linh ngoan và lễ phép. Mẹ nhìn Linh mỉm cười.', [
        ['Khi khách đến, Linh làm gì đầu tiên?', ['Chạy đi chơi', 'Khoanh tay chào khách', 'Gọi mẹ', 'Bật ti vi'], 1, 'Linh khoanh tay chào khách.'],
        ['Bác khen Linh như thế nào?', ['Thông minh, nhanh nhẹn', 'Ngoan và lễ phép', 'Học giỏi', 'Xinh xắn'], 1, 'Bác khen Linh ngoan và lễ phép.']]),
      LI('Trên xe buýt, Phong thấy một bà cụ bước lên xe. Phong vội đứng dậy nhường ghế và nói: “Mời bà ngồi ạ!”. Bà cụ cảm ơn Phong. Mọi người trên xe đều khen Phong là cậu bé biết lễ phép.', [
        ['Phong đi trên phương tiện gì?', ['Xe đạp', 'Xe buýt', 'Tàu hỏa', 'Xe máy'], 1, 'Phong đi trên xe buýt.'],
        ['Phong đã làm gì khi thấy bà cụ?', ['Nhường ghế cho bà', 'Giúp bà xách đồ', 'Hỏi đường bà', 'Chào bà rồi đi'], 0, 'Phong đứng dậy nhường ghế cho bà.']]),
      FI('cd', 'Đố em: Từ gồm hai tiếng, bắt đầu bằng chữ c, em nói khi được người khác giúp đỡ là từ gì?', ['cảm ơn', 'cám ơn'], 'Đó là “cảm ơn”.')
    ] },

    /* ---------------- ĐỀ 17 ---------------- */
    { id: 17, topic: 'Biển đảo quê hương', items: [
      MC('tv', 'Từ nào chỉ sự vật ở biển?', ['con sóng', 'ruộng bậc thang', 'rừng thông', 'đồi chè'], 0, 'Con sóng có ở biển.'),
      MC('tv', 'Từ nào thường dùng để tả màu nước biển?', ['xanh biếc', 'đỏ rực', 'vàng óng', 'tím ngắt'], 0, 'Nước biển xanh biếc.'),
      MC('np', 'Câu nào là câu nêu hoạt động?', ['Biển rất rộng.', 'Các chú ngư dân kéo lưới.', 'Đây là bãi biển Nha Trang.', 'Cát trắng mịn.'], 1, '“Kéo lưới” là hoạt động.'),
      FI('tv', 'Chọn từ chỉ âm thanh (rì rào / líu lo) điền vào chỗ trống: “Sóng biển vỗ vào bờ ___.”', ['rì rào'], 'Sóng vỗ rì rào; líu lo là tiếng chim hót.'),
      FI('cd', 'Điền tên quần đảo: “Hai quần đảo Hoàng Sa và ___ là của Việt Nam.”', ['trường sa'], 'Quần đảo Hoàng Sa và Trường Sa là của Việt Nam.'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['sóng biển', 'xóng biển', 'sóng biễn', 'xóng biễn'], 0, 'Viết đúng: sóng biển.'),
      FI('ct', 'Điền tr hoặc ch vào chỗ trống: “___ân trời”', ['ch'], 'Viết đúng: chân trời.'),
      MA('tv', 'Nối người với công việc ở vùng biển', [['Chú hải quân', 'canh giữ biển đảo'], ['Ngư dân', 'ra khơi đánh cá'], ['Người làm muối', 'phơi nước biển thành muối'], ['Du khách', 'tắm biển, ngắm cảnh']], 'Công việc của mỗi người ở vùng biển.'),
      MA('tv', 'Nối con vật biển với đặc điểm', [['Cá heo', 'thông minh, thích nhảy múa'], ['Con cua', 'có hai cái càng'], ['Sao biển', 'hình ngôi sao năm cánh'], ['Con sứa', 'thân mềm, trong suốt']], 'Đặc điểm của các loài vật biển.'),
      OR('np', SX, 'Đoàn thuyền|đánh cá|ra khơi|từ|sáng sớm', '.', 'Câu đúng: Đoàn thuyền đánh cá ra khơi từ sáng sớm.'),
      OR('np', SX, 'Những con sóng|trắng xóa|xô|vào|bờ cát', '.', 'Câu đúng: Những con sóng trắng xóa xô vào bờ cát.'),
      RD('Đi biển', 'Hè này, Na được bố mẹ cho đi biển. Bãi biển rộng mênh mông, cát trắng mịn. Na cùng bố xây lâu đài cát và nhặt vỏ ốc. Sáng sớm, Na dậy ngắm mặt trời mọc đỏ rực trên mặt biển.', [
        ['Na cùng bố làm gì trên bãi biển?', ['Xây lâu đài cát và nhặt vỏ ốc', 'Câu cá', 'Đá bóng', 'Chèo thuyền'], 0, 'Na cùng bố xây lâu đài cát và nhặt vỏ ốc.'],
        ['Na dậy sớm để ngắm gì?', ['Mặt trăng', 'Mặt trời mọc', 'Đàn chim', 'Đoàn thuyền'], 1, 'Na dậy ngắm mặt trời mọc.']]),
      LI('Ngoài đảo xa, các chú bộ đội hải quân ngày đêm canh giữ biển trời Tổ quốc. Dù nắng gió hay mưa bão, các chú vẫn vững vàng. Các bạn nhỏ trên đất liền gửi thư và vẽ tranh tặng các chú.', [
        ['Các chú bộ đội hải quân làm nhiệm vụ gì?', ['Canh giữ biển trời Tổ quốc', 'Đánh cá', 'Xây nhà', 'Trồng lúa'], 0, 'Các chú canh giữ biển trời Tổ quốc.'],
        ['Các bạn nhỏ gửi gì tặng các chú?', ['Thư và tranh vẽ', 'Bánh kẹo', 'Hoa quả', 'Quần áo'], 0, 'Các bạn nhỏ gửi thư và vẽ tranh tặng các chú.']]),
      FI('cd', 'Câu đố: “Nước gì mặn chát, mênh mông, sóng xô bờ cát, cá tôm ở đầy?”', ['biển', 'nước biển', 'biển cả'], 'Đó là biển.')
    ] },

    /* ---------------- ĐỀ 18 ---------------- */
    { id: 18, topic: 'Nghề nghiệp quanh em', items: [
      MC('tv', 'Người làm nghề chữa bệnh gọi là:', ['bác sĩ', 'kĩ sư', 'phi công', 'thợ xây'], 0, 'Bác sĩ chữa bệnh cho mọi người.'),
      MC('tv', 'Từ nào chỉ công việc của người nông dân?', ['cấy lúa', 'lái máy bay', 'dạy học', 'bán hàng'], 0, 'Người nông dân cấy lúa.'),
      MC('np', 'Câu “Chú Ba là thợ xây.” được viết theo mẫu câu nào?', ['Ai là gì?', 'Ai làm gì?', 'Ai thế nào?', 'Vì sao?'], 0, 'Câu giới thiệu theo mẫu Ai là gì?'),
      FI('tv', 'Chọn từ (phi công / tài xế) điền vào chỗ trống: “Người lái máy bay được gọi là ___.”', ['phi công'], 'Người lái máy bay là phi công.'),
      FI('np', 'Viết từ chỉ hoạt động trong câu: “Bác bưu tá đưa thư đến từng nhà.”', ['đưa thư', 'đưa'], 'Từ chỉ hoạt động: đưa (đưa thư).'),
      MC('ct', 'Từ nào viết đúng chính tả?', ['kĩ sư', 'kĩ xư', 'cĩ sư', 'kỉ sư'], 0, 'Viết đúng: kĩ sư (cũng viết kỹ sư).'),
      FI('ct', 'Điền ng hoặc ngh vào chỗ trống: “___ư dân”', ['ng'], 'Viết ng trước ư: ngư dân.'),
      MA('tv', 'Nối nghề với dụng cụ làm việc', [['Thợ may', 'máy khâu'], ['Bác sĩ', 'ống nghe'], ['Thợ xây', 'cái bay'], ['Họa sĩ', 'bút vẽ']], 'Mỗi nghề có dụng cụ riêng.'),
      MA('tv', 'Nối nghề với nơi làm việc', [['Giáo viên', 'trường học'], ['Y tá', 'bệnh viện'], ['Công nhân', 'nhà máy'], ['Nông dân', 'đồng ruộng']], 'Mỗi nghề có nơi làm việc riêng.'),
      OR('np', SX, 'Lớn lên,|em|muốn|trở thành|bác sĩ', '.', 'Câu đúng: Lớn lên, em muốn trở thành bác sĩ.'),
      OR('np', SX, 'Bác lao công|quét|sạch|đường phố|mỗi sáng', '.', 'Câu đúng: Bác lao công quét sạch đường phố mỗi sáng.'),
      RD('Mẹ của Khoa', 'Mẹ của Khoa là cô giáo dạy lớp Một. Tối nào mẹ cũng ngồi chấm bài, soạn bài đến khuya. Khoa thấy mẹ vất vả nên tự giác học bài, không để mẹ phải nhắc. Khoa mơ ước lớn lên sẽ làm thầy giáo giống mẹ.', [
        ['Mẹ Khoa dạy lớp mấy?', ['Lớp Một', 'Lớp Hai', 'Lớp Ba', 'Lớp Năm'], 0, 'Mẹ Khoa dạy lớp Một.'],
        ['Khoa mơ ước lớn lên làm nghề gì?', ['Bác sĩ', 'Thầy giáo', 'Phi công', 'Kĩ sư'], 1, 'Khoa mơ ước làm thầy giáo.']]),
      LI('Bố của Quân là chú lính cứu hỏa. Khi có đám cháy, chú cùng đồng đội lái xe cứu hỏa đến dập lửa và cứu người. Quân rất tự hào về bố và mơ ước lớn lên sẽ dũng cảm như bố.', [
        ['Bố của Quân làm nghề gì?', ['Công an', 'Lính cứu hỏa', 'Bác sĩ', 'Tài xế'], 1, 'Bố của Quân là lính cứu hỏa.'],
        ['Quân mơ ước điều gì?', ['Dũng cảm như bố', 'Làm ca sĩ', 'Đi du lịch', 'Có nhiều đồ chơi'], 0, 'Quân mơ ước dũng cảm như bố.']]),
      FI('cd', 'Câu đố: “Nghề gì cầm kéo, cầm lược, cắt tóc cho mọi người gọn gàng?”', ['thợ cắt tóc', 'cắt tóc', 'thợ hớt tóc', 'hớt tóc', 'nghề cắt tóc'], 'Đó là nghề thợ cắt tóc.')
    ] },

    /* ---------------- ĐỀ 19 ---------------- */
    { id: 19, topic: 'Tết và lễ hội', items: [
      MC('cd', 'Tết Nguyên đán là dịp gì?', ['Đón năm mới theo âm lịch', 'Rằm tháng Tám', 'Ngày Quốc tế Thiếu nhi', 'Ngày Nhà giáo'], 0, 'Tết Nguyên đán là Tết đón năm mới âm lịch.'),
      MC('cd', 'Món bánh truyền thống của người Việt trong dịp Tết Nguyên đán là:', ['bánh chưng', 'bánh trung thu', 'bánh mì', 'bánh kem'], 0, 'Bánh chưng là món bánh truyền thống ngày Tết.'),
      MC('tv', 'Từ nào tả không khí ngày Tết?', ['nhộn nhịp', 'buồn bã', 'vắng tanh', 'im lìm'], 0, 'Ngày Tết nhộn nhịp, vui tươi.'),
      FI('tv', 'Điền tiếng còn thiếu: “Ngày Tết, em được ông bà mừng tuổi bằng phong bao lì ___.”', ['xì'], 'Phong bao lì xì.'),
      FI('np', 'Viết từ chỉ hoạt động trong câu: “Bố gói bánh chưng.”', ['gói', 'gói bánh', 'gói bánh chưng'], 'Từ chỉ hoạt động: gói.'),
      MC('ct', 'Cụm từ nào viết đúng chính tả?', ['chúc Tết', 'trúc Tết', 'chúc Têt', 'trúc Têt'], 0, 'Viết đúng: chúc Tết.'),
      FI('ct', 'Điền l hoặc n vào chỗ trống: “___ồi bánh chưng”', ['n'], 'Viết đúng: nồi bánh chưng.'),
      MA('cd', 'Nối ngày lễ với thời gian', [['Tết Nguyên đán', 'mùng 1 tháng Giêng âm lịch'], ['Tết Trung thu', 'rằm tháng Tám âm lịch'], ['Quốc tế Thiếu nhi', 'ngày 1 tháng 6'], ['Ngày Nhà giáo Việt Nam', 'ngày 20 tháng 11']], 'Ghi nhớ các ngày lễ.'),
      MA('tv', 'Nối dịp lễ với hoạt động', [['Tết Nguyên đán', 'gói bánh chưng, chúc Tết'], ['Tết Trung thu', 'rước đèn, phá cỗ'], ['Ngày Nhà giáo', 'tặng hoa thầy cô'], ['Sinh nhật', 'thổi nến, cắt bánh']], 'Mỗi dịp lễ có hoạt động riêng.'),
      OR('np', SX, 'Tết đến,|nhà nhà|treo|cờ|đỏ', '.', 'Câu đúng: Tết đến, nhà nhà treo cờ đỏ.'),
      OR('np', SX, 'Chợ hoa|ngày Tết|đông vui|tấp nập', '.', 'Câu đúng: Chợ hoa ngày Tết đông vui tấp nập.', ['Chợ hoa ngày Tết tấp nập đông vui']),
      RD('Gói bánh chưng', 'Gần Tết, bố mẹ cùng Bống gói bánh chưng. Mẹ rửa lá dong, bố vo gạo nếp. Bống được gói một chiếc bánh nhỏ xíu. Cả nhà thức canh nồi bánh, nghe bố kể chuyện ngày xưa.', [
        ['Ai rửa lá dong?', ['Bố', 'Mẹ', 'Bống', 'Ông'], 1, 'Mẹ rửa lá dong.'],
        ['Chiếc bánh Bống gói như thế nào?', ['To nhất', 'Nhỏ xíu', 'Hình tròn', 'Màu đỏ'], 1, 'Bống gói một chiếc bánh nhỏ xíu.']]),
      LI('Mùng một Tết, Tùng mặc quần áo mới cùng bố mẹ đi chúc Tết ông bà. Tùng chúc ông bà luôn mạnh khỏe. Ông bà mừng tuổi cho Tùng và dặn Tùng chăm ngoan, học giỏi.', [
        ['Mùng một Tết, Tùng đi chúc Tết ai?', ['Thầy cô', 'Ông bà', 'Hàng xóm', 'Bạn bè'], 1, 'Tùng đi chúc Tết ông bà.'],
        ['Ông bà dặn Tùng điều gì?', ['Chăm ngoan, học giỏi', 'Đi ngủ sớm', 'Ăn nhiều bánh', 'Không ra ngoài'], 0, 'Ông bà dặn Tùng chăm ngoan, học giỏi.']]),
      FI('cd', 'Câu đố: “Hoa gì màu hồng thắm, nở vào dịp Tết ở miền Bắc?”', ['hoa đào', 'đào'], 'Đó là hoa đào.')
    ] },

    /* ---------------- ĐỀ 20 ---------------- */
    { id: 20, topic: 'Ôn tập tổng hợp', items: [
      MC('tv', 'Dãy từ nào gồm toàn từ chỉ hoạt động?', ['chạy, nhảy, hát', 'bàn, ghế, tủ', 'xanh, đỏ, tím', 'cao, thấp, béo'], 0, 'Chạy, nhảy, hát đều là từ chỉ hoạt động.'),
      MC('np', 'Câu hỏi nào dùng đúng dấu câu?', ['Bạn đi đâu đấy?', 'Bạn đi đâu đấy.', 'Bạn, đi đâu đấy?', 'Bạn đi, đâu đấy?'], 0, 'Câu hỏi kết thúc bằng dấu chấm hỏi và không cần dấu phẩy.'),
      MC('ct', 'Trong bảng chữ cái tiếng Việt, chữ cái nào đứng ngay sau chữ c?', ['d', 'đ', 'b', 'e'], 0, 'Thứ tự: a, ă, â, b, c, d, đ, e…'),
      FI('tv', 'Tìm từ trái nghĩa với “chăm chỉ”.', ['lười biếng', 'lười', 'lười nhác', 'biếng nhác', 'lười nhát'], 'Chăm chỉ – lười biếng.'),
      FI('np', 'Câu “Hoa hồng rất thơm.” trả lời câu hỏi “Cái gì thế nào?”. Bộ phận trả lời câu hỏi “Thế nào?” là gì?', ['rất thơm', 'thơm'], 'Bộ phận trả lời câu hỏi Thế nào?: rất thơm.'),
      MC('ct', 'Từ nào viết SAI chính tả?', ['nghỉ ngơi', 'con nghé', 'ngỉ hè', 'ngõ nhỏ'], 2, 'Viết đúng là “nghỉ hè” (ngh trước i).'),
      FI('ct', 'Điền c, k hoặc q vào chỗ trống: “___uả cam”', ['q'], 'Viết q trước u (qu): quả cam.'),
      MA('tv', 'Nối từ với nhóm từ phù hợp', [['học sinh', 'từ chỉ người'], ['quyển vở', 'từ chỉ đồ vật'], ['chạy nhảy', 'từ chỉ hoạt động'], ['chăm chỉ', 'từ chỉ đặc điểm']], 'Phân loại từ: người, đồ vật, hoạt động, đặc điểm.'),
      MA('tv', 'Nối thành ngữ, tục ngữ với nghĩa của nó', [['Chân cứng đá mềm', 'vững vàng vượt khó khăn'], ['Uống nước nhớ nguồn', 'biết ơn người đi trước'], ['Lá lành đùm lá rách', 'giúp đỡ người gặp khó khăn'], ['Một nắng hai sương', 'làm việc vất vả']], 'Hiểu nghĩa thành ngữ, tục ngữ.'),
      OR('np', SX, 'Chúng em|quyết tâm|học tập|thật tốt', '.', 'Câu đúng: Chúng em quyết tâm học tập thật tốt.'),
      OR('np', SX, 'Mặt trời|nhô lên|từ|phía|đằng đông', '.', 'Câu đúng: Mặt trời nhô lên từ phía đằng đông.'),
      RD('Kiến và chim gáy', 'Một chú kiến nhỏ không may rơi xuống dòng suối. Chim gáy đậu trên cành thấy vậy liền thả một chiếc lá xuống. Kiến bò lên lá và vào được bờ. Ít hôm sau, kiến cắn vào chân người thợ săn đang ngắm bắn chim gáy, giúp chim bay thoát.', [
        ['Chim gáy đã cứu kiến bằng cách nào?', ['Thả một chiếc lá xuống suối', 'Gắp kiến lên bờ', 'Gọi bạn đến giúp', 'Kéo một cành cây'], 0, 'Chim gáy thả một chiếc lá xuống suối.'],
        ['Câu chuyện khuyên em điều gì?', ['Biết giúp đỡ và biết ơn nhau', 'Không nên ra suối', 'Nên đi săn chim', 'Phải chạy thật nhanh'], 0, 'Câu chuyện khuyên ta biết giúp đỡ và biết ơn nhau.']]),
      LI('Sáng thứ Hai, cả trường chào cờ. Bạn Mai được tuyên dương vì đã nhặt được ví tiền và trả lại cho người đánh rơi. Cả trường vỗ tay khen ngợi Mai là tấm gương thật thà.', [
        ['Bạn Mai được tuyên dương vì việc gì?', ['Học giỏi nhất lớp', 'Nhặt được ví và trả lại người đánh rơi', 'Hát hay', 'Chạy nhanh'], 1, 'Mai nhặt được ví và trả lại người đánh rơi.'],
        ['Mai là tấm gương về đức tính gì?', ['Thật thà', 'Dũng cảm', 'Chăm chỉ', 'Khéo tay'], 0, 'Mai là tấm gương thật thà.']]),
      FI('cd', 'Câu đố: “Cái gì có răng mà không ăn, ngày ngày chải tóc cho em gọn gàng?”', ['lược', 'cái lược', 'chiếc lược'], 'Đó là cái lược.')
    ] }
  ];

  window.NHOM_KIEN_THUC = {
    tv: { ten: 'Từ ngữ', goiY: 'Ôn từ chỉ sự vật, hoạt động, đặc điểm; từ gần nghĩa, trái nghĩa; thành ngữ, tục ngữ.' },
    np: { ten: 'Câu và dấu câu', goiY: 'Ôn các kiểu câu giới thiệu, nêu hoạt động, nêu đặc điểm và cách dùng dấu chấm, dấu phẩy, dấu chấm hỏi, dấu chấm than.' },
    ct: { ten: 'Chính tả', goiY: 'Ôn quy tắc c/k, g/gh, ng/ngh, phân biệt s/x, ch/tr, l/n, d/gi/r và viết hoa tên riêng.' },
    dh: { ten: 'Đọc hiểu', goiY: 'Đọc chậm từng câu, gạch chân chi tiết chính trước khi chọn đáp án.' },
    nh: { ten: 'Nghe hiểu', goiY: 'Nghe kĩ ai – làm gì – ở đâu – khi nào; có thể nghe lại để kiểm tra.' },
    cd: { ten: 'Câu đố và hiểu biết', goiY: 'Đọc thêm về quê hương, đất nước, ngày lễ và luyện giải câu đố dân gian.' }
  };
})();
