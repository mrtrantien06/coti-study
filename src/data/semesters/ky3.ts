import type { Semester } from '../../types/curriculum';

export const ky3Semester: Semester = {
  id: 'sem-3',
  number: 3,
  name: 'Kỳ 3 (Semester 3)',
  nameEn: 'Semester 3 (Kỳ 3)',
  status: 'upcoming',
  termLabel: 'Sắp bước vào • Chuyên ngành SE & Tiếng Nhật A1.1',
  termLabelEn: 'Upcoming • Software Engineering Core & Japanese A1.1',
  subjects: [
    // =========================================================================
    // 1. JPD113 — Tiếng Nhật Sơ cấp A1.1 (24-Week 0 -> N5 Roadmap)
    // =========================================================================
    {
      id: 'sub-jpd113',
      code: 'JPD113',
      name: 'Tiếng Nhật Sơ cấp A1.1 — Lộ trình 24 Tuần (0 → N5)',
      nameEn: 'Elementary Japanese A1.1 — 24-Week 0 → N5 Roadmap (Tiếng Nhật Sơ cấp A1.1)',
      credits: 3,
      accentTag: 'Lộ trình 24 tuần N5',
      accentTagEn: '24-Week N5 Roadmap',
      description:
        'Làm chủ 4 Quy tắc Kỷ luật 24 Tuần (90 phút/ngày), bảng chữ cái Hiragana & Katakana (từ ngoại lai CNTT), phát âm chuẩn (Biến âm, Trường âm, Âm ngắt) và ngữ pháp nền tảng Minna no Nihongo Bài 1–5.',
      descriptionEn:
        'Master the 4 Discipline Rules of the 24-Week Roadmap (90 mins/day), Hiragana & Katakana (IT loanwords), Japanese phonetics (Dakuten, Long Vowels, Sokuon), and Minna no Nihongo Lessons 1–5 foundations.',
      chapters: [
        {
          id: 'ch-jpd-1',
          number: 1,
          title: 'Chương 1: 4 Quy tắc Kỷ luật 24 Tuần, Hiragana & Hệ thống Phát âm',
          titleEn: 'Chapter 1: 4 Discipline Rules (24-Week Roadmap), Hiragana & Phonetics',
          description:
            'Khởi động lộ trình 0 → N5 (~210 giờ tích lũy) với Sổ tay Tiếng Nhật Thực Chiến 24 Tuần và làm chủ 46 chữ Hiragana cùng Biến âm, Trường âm, Âm ngắt.',
          descriptionEn:
            'Kick off the 0 → N5 journey (~210 cumulative hours) using the 24-Week Practical Japanese Handbook and master 46 Hiragana characters with Dakuten, Chouon, and Sokuon.',
          lessons: [
            {
              id: 'les-jpd-1-1',
              code: 'JPD-1.1',
              codeEn: 'JPD-1.1',
              title: '4 Quy tắc Kỷ luật 24 Tuần (90 phút/ngày), Hiragana & Biến âm / Trường âm / Âm ngắt',
              titleEn: '4 Discipline Rules (90m/day), Hiragana & Dakuten / Long Vowels / Sokuon',
              summary:
                'Đọc trực tiếp Sổ tay Lộ trình 24 Tuần (PDF), nắm vững 4 chặng N5 (~800 từ, ~80 ngữ pháp, 130 Kanji) và tra cứu bảng Hiragana + quy tắc phát âm.',
              summaryEn:
                'Read the 24-Week Roadmap PDF inline, understand the 4 N5 milestones (~800 vocab, ~80 grammar patterns, 130 Kanji), and master Hiragana + phonetic rules.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'jpd-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Kỳ 3/Nhật (Đọc PDF trực tiếp)',
                  titleEn: 'Kỳ 3/Nhật Original Resource (Inline PDF)',
                  description:
                    'Sổ tay Lộ trình Học Tiếng Nhật Thực Chiến 24 Tuần (0 → N5) lưu tại `Documents\\Study\\Kỳ 3\\Nhật`.',
                  descriptionEn:
                    '24-Week Practical Japanese Roadmap (0 → N5) PDF stored in `Documents\\Study\\Kỳ 3\\Nhật`.',
                  files: [
                    {
                      id: 'jpd-pdf-roadmap',
                      label: 'Sổ Tay Lộ Trình Tiếng Nhật Thực Chiến 24 Tuần (0 → N5).pdf',
                      labelEn: '24-Week Practical Japanese Roadmap (0 → N5).pdf',
                      relativePath:
                        'Kỳ 3/Nhật/Sổ Tay Lộ Trình Tiếng Nhật Thực Chiến 24 Tuần (0 → N5).pdf',
                      ext: 'pdf',
                      sizeLabel: '321 KB',
                    },
                  ],
                },
                {
                  id: 'jpd-1-1-rules',
                  type: 'callout',
                  tone: 'rules',
                  title: '4 Quy Tắc Kỷ Luật Xuyên Suốt Lộ Trình 24 Tuần (90 phút/ngày)',
                  titleEn: '4 Core Discipline Rules Across the 24-Week Roadmap (90 mins/day)',
                  items: [
                    '1. Tuyệt đối bỏ chữ Romaji từ Tuần 4: Chấp nhận đọc chậm trong tháng đầu để ép não nhận diện trực tiếp chữ Kana.',
                    '2. Một bộ giáo trình duy nhất: Chọn Minna no Nihongo I (hoặc Genki I) và đi tới trang cuối cùng, không tải thêm sách dàn trải.',
                    '3. Học Kanji gắn liền từ vựng bài học: Không học chay bảng bộ thủ rời rạc.',
                    '4. Nghe nhại có kiểm soát: Luyện Listen & Repeat từng câu chuẩn xác trong 10 tuần đầu trước khi chuyển sang Shadowing liên tục.',
                    'Nhịp 90 phút/ngày (Thứ 2–7): 15p Anki SRS (đọc to) → 40p Nạp bài mới → 20p Kích hoạt Tai & Cơ miệng → 15p Workbook kiểm tra tức thì. Chủ nhật: 60p chỉ ôn tập, không nạp bài mới.',
                  ],
                  itemsEn: [
                    '1. Drop Romaji completely from Week 4: Accept slower reading in month 1 so your brain recognizes Kana directly.',
                    '2. Stick to ONE core textbook: Choose Minna no Nihongo I (or Genki I) and finish it cover-to-cover without hoarding extra books.',
                    '3. Learn Kanji inside lesson vocabulary: Never memorize isolated radical tables out of context.',
                    '4. Controlled Listen & Repeat: Drill accurate sentence-by-sentence Listen & Repeat for the first 10 weeks before continuous Shadowing.',
                    '90-min daily loop (Mon–Sat): 15m Anki SRS (aloud) → 40m Selective Input → 20m Ear & Mouth Activation → 15m Instant Workbook Check. Sunday: 60m review only, zero new lessons.',
                  ],
                },
                {
                  id: 'jpd-1-1-roadmap-table',
                  type: 'table',
                  heading: 'Tổng quan 4 Chặng Lộ trình 24 Tuần (0 → JLPT N5)',
                  headingEn: 'Overview of the 4 Stages in the 24-Week Roadmap (0 → JLPT N5)',
                  headers: ['Chặng', 'Trọng tâm kiến thức', 'Khối lượng tích lũy', 'Mốc kiểm tra đạt chuẩn'],
                  headersEn: ['Stage', 'Core Focus', 'Cumulative Volume', 'Pass Benchmark'],
                  rows: [
                    [
                      'Chặng 1 (Tuần 1–3)',
                      'Bảng chữ cái & Nhịp phát âm gốc',
                      '92 chữ Hiragana/Katakana, biến âm, trường âm, âm ngắt + 50 từ vựng mượn',
                      'Nhìn mặt chữ đọc < 1 giây/chữ; xóa sạch ghi chú Romaji',
                    ],
                    [
                      'Chặng 2 (Tuần 4–10)',
                      'Khung câu cơ bản & Trợ từ (Bài 1–13)',
                      '~400 từ vựng, 35 mẫu câu (danh từ, tính từ, động từ -masu) + 60 Kanji',
                      'Đặt câu đúng trật tự ngược; dùng chuẩn trợ từ は, が, を, に, で, へ',
                    ],
                    [
                      'Chặng 3 (Tuần 11–18)',
                      'Hệ thống chia thể động từ (Bài 14–25)',
                      '~400 từ mới, 45 mẫu câu nâng cao (thể Te, Nai, Ta, V-ru) + 70 Kanji',
                      'Phản xạ chia 3 nhóm động từ < 2 giây; nối câu phức & mệnh đề bổ nghĩa',
                    ],
                    [
                      'Chặng 4 (Tuần 19–24)',
                      'Tích hợp Đọc – Nghe & Giải đề thực chiến',
                      'Đọc 20 đoạn văn ngắn (200–300 chữ), nghe bắt bẫy + 6 đề chuẩn N5',
                      'Đạt ≥ 115/180 điểm ở 3 đề thi thử liên tiếp; viết/nói 8–10 câu',
                    ],
                  ],
                  rowsEn: [
                    [
                      'Stage 1 (Weeks 1–3)',
                      'Kana Scripts & Core Phonetics',
                      '92 Hiragana/Katakana, dakuten, long vowels, sokuon + 50 loanwords',
                      'Read each char < 1s aloud; zero Romaji annotations',
                    ],
                    [
                      'Stage 2 (Weeks 4–10)',
                      'Basic Sentence Frame & Particles (L1–13)',
                      '~400 vocab, 35 patterns (noun, adj, -masu verbs) + 60 Kanji',
                      'Correct SOV word order; accurate particles は, が, を, に, で, へ',
                    ],
                    [
                      'Stage 3 (Weeks 11–18)',
                      'Verb Conjugation System (L14–25)',
                      '~400 new vocab, 45 advanced patterns (Te, Nai, Ta, V-ru) + 70 Kanji',
                      'Conjugate 3 verb groups < 2s; link complex & relative clauses',
                    ],
                    [
                      'Stage 4 (Weeks 19–24)',
                      'Integrated Reading/Listening & Mock Exams',
                      '20 short passages (200–300 chars), trap-spotting listening + 6 N5 mocks',
                      'Score ≥ 115/180 on 3 consecutive mocks; write/speak 8–10 sentences',
                    ],
                  ],
                },
                {
                  id: 'jpd-1-1-hiragana-table',
                  type: 'table',
                  heading: 'Bảng tra cứu Hiragana (46 chữ cơ bản) & Biến âm / Trường âm / Âm ngắt',
                  headingEn: 'Hiragana Lookup Table (46 Basic Chars) & Dakuten / Long Vowels / Sokuon',
                  headers: ['Nhóm / Quy tắc', 'Ký tự Hiragana', 'Âm đọc & Quy tắc phát âm'],
                  headersEn: ['Group / Rule', 'Hiragana Characters', 'Pronunciation & Rules'],
                  rows: [
                    ['Hàng あ / か / さ', 'あ い う え お | か き く け こ | さ し す せ そ', 'a-i-u-e-o | ka-ki-ku-ke-ko | sa-shi-su-se-so (し = shi)'],
                    ['Hàng た / な / は', 'た ち つ て と | な に ぬ ね の | は ひ ふ へ ほ', 'ta-chi-tsu-te-to | na-ni-nu-ne-no | ha-hi-fu-he-ho (ち=chi, つ=tsu, ふ=fu)'],
                    ['Hàng ま / や / ら / わ・ん', 'ま み む め も | や ゆ よ | ら り る れ ろ | わ を ん', 'ma-mi-mu-me-mo | ya-yu-yo | ra-ri-ru-re-ro | wa-o(wo)-n'],
                    ['Biến âm (Dakuten ゛ / Handakuten ゜)', 'が(ga) ざ(za) だ(da) ば(ba) | ぱ(pa)', 'Thêm ゛ vào か/さ/た/は → g/z/d/b; thêm ゜ vào は → p. Lưu ý じ=ji, づ=zu'],
                    ['Trường âm (Chouon — kéo dài 2 phách)', 'おかあさん (aa) | せんせい (ei→ee) | おおきい (oo)', 'Cột e + い (せんせい) đọc kéo dài "ê"; Cột o + う (おとうさん) đọc kéo dài "ô"'],
                    ['Âm ngắt (Sokuon — っ nhỏ)', 'きって (kitte) | ざっし (zasshi) | いっぱい (ippai)', 'っ nhỏ gấp đôi phụ âm ngay sau và ngắt hơi 1 nhịp (khác với きて = hãy đến)'],
                    ['Âm ghép (Yoon — ゃ/ゅ/ょ nhỏ)', 'きょう (kyou) | しゃしん (shashin) | びょういん (byouin)', 'Chữ cột i (き, し, び...) ghép với ゃ/ゅ/ょ nhỏ tạo thành 1 âm tiết'],
                  ],
                  rowsEn: [
                    ['Rows あ / か / さ', 'あ い う え お | か き く け こ | さ し す せ そ', 'a-i-u-e-o | ka-ki-ku-ke-ko | sa-shi-su-se-so (し = shi)'],
                    ['Rows た / な / は', 'た ち つ て と | な に ぬ ね の | は ひ ふ へ ほ', 'ta-chi-tsu-te-to | na-ni-nu-ne-no | ha-hi-fu-he-ho (ち=chi, つ=tsu, ふ=fu)'],
                    ['Rows ま / や / ら / わ・ん', 'ま み む め も | や ゆ よ | ら り る れ ろ | わ を ん', 'ma-mi-mu-me-mo | ya-yu-yo | ra-ri-ru-re-ro | wa-o(wo)-n'],
                    ['Dakuten (゛) & Handakuten (゜)', 'が(ga) ざ(za) だ(da) ば(ba) | ぱ(pa)', 'Add ゛ to か/さ/た/は → g/z/d/b; add ゜ to は → p. Note じ=ji, づ=zu'],
                    ['Long Vowels (Chouon — 2 beats)', 'おかあさん (aa) | せんせい (ei→ee) | おおきい (oo)', 'e-row + い (せんせい) elongates "e"; o-row + う (おとうさん) elongates "o"'],
                    ['Sokuon (Small っ)', 'きって (kitte) | ざっし (zasshi) | いっぱい (ippai)', 'Small っ doubles the following consonant with a 1-beat glottal stop (きって ≠ きて)'],
                    ['Yoon (Small ゃ/ゅ/ょ)', 'きょう (kyou) | しゃしん (shashin) | びょういん (byouin)', 'i-column kana (き, し, び...) + small ゃ/ゅ/ょ form a single contracted syllable'],
                  ],
                },
                {
                  id: 'jpd-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh JPD-1.1: Kỷ luật 24 Tuần & Phát âm Hiragana',
                  titleEn: 'Quick Check JPD-1.1: 24-Week Discipline & Hiragana Phonetics',
                  questions: [
                    {
                      id: 'q-jpd-1-1-a',
                      prompt: 'Theo "4 Quy Tắc Kỷ Luật Xuyên Suốt Lộ Trình 24 Tuần", từ tuần nào bạn phải tuyệt đối bỏ chữ Romaji?',
                      promptEn: 'According to the "4 Core Discipline Rules", from which week must you drop Romaji completely?',
                      options: ['Tuần 1', 'Tuần 4', 'Tuần 10', 'Tuần 19'],
                      optionsEn: ['Week 1', 'Week 4', 'Week 10', 'Week 19'],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "4 Quy Tắc Kỷ Luật Xuyên Suốt Lộ Trình 24 Tuần": Quy tắc 1 yêu cầu tuyệt đối bỏ chữ Romaji từ Tuần 4 để ép não nhận diện trực tiếp chữ Kana.',
                      explanationEn:
                        'See "4 Core Discipline Rules": Rule 1 requires dropping Romaji completely from Week 4 so your brain recognizes Kana directly.',
                    },
                    {
                      id: 'q-jpd-1-1-b',
                      prompt: 'Từ nào sau đây có chứa Âm ngắt (Sokuon っ) và đọc là "kitte" (tem thư)?',
                      promptEn: 'Which word contains Sokuon (small っ) and is read as "kitte" (postage stamp)?',
                      options: ['きて', 'きって', 'きいて', 'きょて'],
                      optionsEn: ['きて', 'きって', 'きいて', 'きょて'],
                      correctIndex: 1,
                      explanation:
                        'Xem "Bảng tra cứu Hiragana — Âm ngắt (Sokuon)": きって có chữ っ nhỏ ở giữa nên gấp đôi phụ âm t thành kitte, khác với きて (kite) và きいて (kiite).',
                      explanationEn:
                        'See "Hiragana Lookup Table — Sokuon": きって has the small っ that doubles the following consonant to "kitte", unlike きて (kite) or きいて (kiite).',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-jpd-2',
          number: 2,
          title: 'Chương 2: Katakana (Từ ngoại lai CNTT) & Ngữ pháp Bài 1–2 Minna no Nihongo',
          titleEn: 'Chapter 2: Katakana (IT Loanwords) & Minna no Nihongo Lessons 1–2',
          description:
            'Ghi nhớ Katakana qua các từ vựng công nghệ thông tin thực tế và làm chủ câu danh từ, trợ từ は / の / も cùng đại từ chỉ định これ/それ/あれ và この/その/あの.',
          descriptionEn:
            'Memorize Katakana through practical IT loanwords and master noun sentences, particles は / の / も, and demonstratives これ/それ/あれ vs この/その/あの.',
          lessons: [
            {
              id: 'les-jpd-2-1',
              code: 'JPD-2.1',
              codeEn: 'JPD-2.1',
              title: 'Katakana CNTT & Mẫu câu Bài 1–2 (は, の, も, これ/それ/あれ, この/その/あの)',
              titleEn: 'IT Katakana & Lessons 1–2 Grammar (は, の, も, これ/それ/あれ, この/その/あの)',
              summary:
                'Học Katakana không học chay thông qua từ vựng CNTT và phân biệt chính xác hai hệ thống đại từ chỉ định trong tiếng Nhật.',
              summaryEn:
                'Learn Katakana in context via IT vocabulary and distinguish the two Japanese demonstrative systems accurately.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'jpd-2-1-katakana-table',
                  type: 'table',
                  heading: 'Từ vựng Katakana CNTT thiết yếu (Áp dụng Tuần 2 Sổ tay 24 Tuần)',
                  headingEn: 'Essential IT Katakana Vocabulary (Week 2 of the 24-Week Handbook)',
                  headers: ['Katakana', 'Romaji', 'Nghĩa Tiếng Việt', 'Lưu ý ký tự dễ nhầm'],
                  headersEn: ['Katakana', 'Romaji', 'Meaning', 'Look-alike Warning'],
                  rows: [
                    ['パソコン', 'pasokon', 'Máy tính cá nhân (PC)', 'ソ (so) nét chéo xuống; ン (n) nét hất lên'],
                    ['インターネット', 'intaanetto', 'Mạng Internet', 'Dấu gạch ngang ー kéo dài trường âm; ッ = âm ngắt'],
                    ['データベース', 'deetabeesu', 'Cơ sở dữ liệu (Database)', 'デ = テ + dakuten ゛; ス (su)'],
                    ['サーバー', 'saabaa', 'Máy chủ (Server)', 'ー kéo dài âm "a" hai lần'],
                    ['プログラム', 'puroguramu', 'Chương trình (Program)', 'プ (pu) có vòng tròn ゜; グ (gu) có ゛'],
                    ['アルゴリズム', 'arugorizumu', 'Thuật toán (Algorithm)', 'ア (a), ル (ru), ズ (zu)'],
                    ['ソフトウェア', 'sofutowea', 'Phần mềm (Software)', 'フ (fu) + ォ nhỏ = fo; ウ + ェ nhỏ = we'],
                  ],
                  rowsEn: [
                    ['パソコン', 'pasokon', 'Personal computer (PC)', 'ソ (so) strokes go down; ン (n) flicks up'],
                    ['インターネット', 'intaanetto', 'Internet', 'Dash ー elongates vowel; ッ = sokuon'],
                    ['データベース', 'deetabeesu', 'Database', 'デ = テ + dakuten ゛; ス (su)'],
                    ['サーバー', 'saabaa', 'Server', 'ー elongates "a" twice'],
                    ['プログラム', 'puroguramu', 'Program', 'プ (pu) has ゜; グ (gu) has ゛'],
                    ['アルゴリズム', 'arugorizumu', 'Algorithm', 'ア (a), ル (ru), ズ (zu)'],
                    ['ソフトウェア', 'sofutowea', 'Software', 'フ + small ォ = fo; ウ + small ェ = we'],
                  ],
                },
                {
                  id: 'jpd-2-1-grammar-prose',
                  type: 'prose',
                  heading: 'Khung câu Danh từ Bài 1 & Hội thoại mẫu',
                  headingEn: 'Lesson 1 Noun Sentence Frame & Sample Dialogue',
                  body:
                    '1) Khẳng định: `N1 は N2 です` (N1 là N2). Trợ từ `は` đọc là **wa**, đánh dấu chủ đề câu.\n' +
                    '2) Phủ định: `N1 は N2 じゃありません` (hoặc `ではありません` trong văn viết trang trọng).\n' +
                    '3) Nghi vấn: Thêm `か` ở cuối câu (`N1 は N2 ですか`).\n' +
                    '4) Trợ từ `も` (cũng) thay thế cho `は` khi N1 có cùng thuộc tính với câu trước; trợ từ `の` nối 2 danh từ (`N1 の N2`: N2 thuộc về/của N1).\n\n' +
                    '**Hội thoại mẫu:**\n' +
                    '- A: わたしは FPT だいがくの がくせいです。(Tôi là sinh viên Đại học FPT.)\n' +
                    '- B: わたしも FPT だいがくの がくせいです。せんもんは ソフトウェアですか。(Tôi cũng là sinh viên ĐH FPT. Chuyên ngành của bạn là Phần mềm à?)\n' +
                    '- A: はい、そうです。(Vâng, đúng vậy.)',
                  bodyEn:
                    '1) Affirmative: `N1 は N2 です` (N1 is N2). Particle `は` is pronounced **wa** and marks the topic.\n' +
                    '2) Negative: `N1 は N2 じゃありません` (or `ではありません` in formal writing).\n' +
                    '3) Question: Append `か` at the end (`N1 は N2 ですか`).\n' +
                    '4) Particle `も` (also) replaces `は` when sharing the same predicate; `の` links two nouns (`N1 の N2`: N2 belonging to/of N1).\n\n' +
                    '**Sample Dialogue:**\n' +
                    '- A: わたしは FPT だいがくの がくせいです。 (I am an FPT University student.)\n' +
                    '- B: わたしも FPT だいがくの がくせいです。せんもんは ソフトウェアですか。 (I am also an FPTU student. Is your major Software?)\n' +
                    '- A: はい、そうです。 (Yes, that is right.)',
                },
                {
                  id: 'jpd-2-1-comparison',
                  type: 'comparison',
                  heading: 'Phân biệt これ / それ / あれ và この / その / あの (Bài 2)',
                  headingEn: 'Comparing これ / それ / あれ vs この / その / あの (Lesson 2)',
                  leftTitle: 'これ / それ / あれ (Đứng độc lập)',
                  leftTitleEn: 'これ / それ / あれ (Standalone Pronouns)',
                  leftVariant: 'concept',
                  leftPoints: [
                    'Đứng một mình làm chủ ngữ hoặc vị ngữ, KHÔNG đi kèm danh từ ngay sau.',
                    'これ (Cái này — gần người nói): これは パソコンです。(Đây là cái máy tính.)',
                    'それ (Cái đó — gần người nghe): それは なんですか。(Cái đó là gì vậy?)',
                    'あれ (Cái kia — xa cả hai): あれは サーバーです。(Kia là máy chủ.)',
                  ],
                  leftPointsEn: [
                    'Stand alone as subject/topic; NEVER followed directly by a noun.',
                    'これ (this — near speaker): これは パソコンです。 (This is a PC.)',
                    'それ (that — near listener): それは なんですか。 (What is that?)',
                    'あれ (that over there — far from both): あれは サーバーです。 (That over there is a server.)',
                  ],
                  rightTitle: 'この / その / あの + Danh từ',
                  rightTitleEn: 'この / その / あの + Noun (Modifiers)',
                  rightVariant: 'concept',
                  rightPoints: [
                    'BẮT BUỘC phải có Danh từ đi ngay phía sau (この + N).',
                    'この パソコンは わたしのです。(Cái máy tính này là của tôi.)',
                    'その ほんは にほんごの ほんです。(Quyển sách đó là sách tiếng Nhật.)',
                    'あの ひと (Người kia) — lịch sự hơn dùng あれ cho người.',
                  ],
                  rightPointsEn: [
                    'MUST be followed directly by a Noun (この + N).',
                    'この パソコンは わたしのです。 (This PC is mine.)',
                    'その ほんは にほんごの ほんです。 (That book is a Japanese book.)',
                    'あの ひと (that person) — polite way to refer to a person.',
                  ],
                },
                {
                  id: 'jpd-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh JPD-2.1: Katakana & Đại từ chỉ định',
                  titleEn: 'Quick Check JPD-2.1: Katakana & Demonstratives',
                  questions: [
                    {
                      id: 'q-jpd-2-1-a',
                      prompt: 'Điền từ đúng vào chỗ trống: 「（　）パソコンは わたしのです。」 (Cái máy tính này là của tôi.)',
                      promptEn: 'Choose the correct word: 「（　）パソコンは わたしのです。」 (This PC is mine.)',
                      options: ['これ', 'この', 'それ', 'あれ'],
                      optionsEn: ['これ', 'この', 'それ', 'あれ'],
                      correctIndex: 1,
                      explanation:
                        'Xem bảng so sánh "Phân biệt これ/それ/あれ và この/その/あの": Vì ngay sau chỗ trống có danh từ パソコン (máy tính), ta bắt buộc dùng この.',
                      explanationEn:
                        'See "Comparing これ/それ/あれ vs この/その/あの": Since a noun パソコン immediately follows, you must use この.',
                    },
                    {
                      id: 'q-jpd-2-1-b',
                      prompt: 'Từ Katakana nào mang nghĩa là "Cơ sở dữ liệu (Database)"?',
                      promptEn: 'Which Katakana word means "Database"?',
                      options: ['サーバー', 'パソコン', 'データベース', 'プログラム'],
                      optionsEn: ['サーバー', 'パソコン', 'データベース', 'プログラム'],
                      correctIndex: 2,
                      explanation:
                        'Xem bảng "Từ vựng Katakana CNTT thiết yếu": データベース (deetabeesu) nghĩa là Cơ sở dữ liệu (Database).',
                      explanationEn:
                        'See "Essential IT Katakana Vocabulary": データベース (deetabeesu) means Database.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-jpd-3',
          number: 3,
          title: 'Chương 3: Nơi chốn, Thời gian, Động từ Di chuyển & Checklist FE JPD113',
          titleEn: 'Chapter 3: Places, Time, Motion Verbs & JPD113 Final Exam Checklist',
          description:
            'Làm chủ đại từ chỉ nơi chốn (ここ/そこ/あそこ), cách nói giờ phút, động từ di chuyển (いきます/きます/かえります) với bộ trợ từ (へ, で, に, を) và tự rà soát trước kỳ thi FE.',
          descriptionEn:
            'Master place demonstratives (ここ/そこ/あそこ), telling time, motion verbs (いきます/きます/かえります) with particles (へ, で, に, を), and review the JPD113 FE checklist.',
          lessons: [
            {
              id: 'les-jpd-3-1',
              code: 'JPD-3.1',
              codeEn: 'JPD-3.1',
              title: 'Nơi chốn, Thời gian, Động từ Di chuyển & Trợ từ (に, へ, で, を)',
              titleEn: 'Places, Time, Motion Verbs & Particles (に, へ, で, を)',
              summary:
                'Phân biệt trợ từ chỉ hướng (へ), phương tiện (で), thời gian (に) và tân ngữ (を); kèm checklist tự rà soát FE JPD113.',
              summaryEn:
                'Distinguish direction (へ), transport (で), time point (に), and direct object (を) particles; plus a JPD113 FE readiness checklist.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'jpd-3-1-table',
                  type: 'table',
                  heading: 'Hệ thống Trợ từ Cốt lõi (Bài 3–6 Minna no Nihongo)',
                  headingEn: 'Core Particle Matrix (Minna no Nihongo Lessons 3–6)',
                  headers: ['Trợ từ', 'Chức năng chính', 'Ví dụ chuẩn', 'Lưu ý bẫy thi FE'],
                  headersEn: ['Particle', 'Core Function', 'Standard Example', 'FE Exam Trap'],
                  rows: [
                    ['へ (đọc là e)', 'Hướng di chuyển (đến địa điểm)', 'がっこうへ いきます。(Tôi đi đến trường.)', 'Chỉ dùng với động từ di chuyển: いきます, きます, かえります'],
                    ['で', 'Phương tiện đi lại / Nơi diễn ra hành động', 'バスで いきます。(Đi bằng xe buýt.)', 'Đi bộ là あるいて いきます (KHÔNG dùng で!)'],
                    ['に', 'Mốc thời gian cụ thể (giờ, thứ, ngày)', '7じに おきます。(Thức dậy lúc 7 giờ.)', 'KHÔNG dùng に sau きょう (hôm nay), あした (ngày mai), まいにち (mỗi ngày)'],
                    ['を (đọc là o)', 'Tân ngữ trực tiếp của tha động từ', 'にほんごを べんきょうします。(Học tiếng Nhật.)', 'Luôn đi trước động từ tác động như たべます, のみます, します'],
                  ],
                  rowsEn: [
                    ['へ (pronounced e)', 'Direction of movement (destination)', 'がっこうへ いきます。 (I go to school.)', 'Used with motion verbs: いきます, きます, かえります'],
                    ['で', 'Means of transport / Action location', 'バスで いきます。 (Go by bus.)', 'On foot is あるいて いきます (NO で!)'],
                    ['に', 'Specific time point (hour, day of week, date)', '7じに おきます。 (Wake up at 7:00.)', 'NO に after きょう (today), あした (tomorrow), まいにち (every day)'],
                    ['を (pronounced o)', 'Direct object of transitive verb', 'にほんごを べんきょうします。 (Study Japanese.)', 'Precedes action verbs like たべます, のみます, します'],
                  ],
                },
                {
                  id: 'jpd-3-1-prose',
                  type: 'prose',
                  heading: 'Nơi chốn (ここ/そこ/あそこ) & Chia đuôi -masu Hiện tại / Quá khứ',
                  headingEn: 'Place Pronouns (ここ/そこ/あそこ) & -masu Tense Conjugation',
                  body:
                    '- **Nơi chốn**: `ここ` (chỗ này - gần người nói), `そこ` (chỗ đó - gần người nghe), `あそこ` (chỗ kia - xa cả hai). Dạng lịch sự tương ứng là `こちら / そちら / あちら`.\n' +
                    '- **Chia 4 dạng cơ bản của động từ `-masu`**:\n' +
                    '  - Hiện tại/Tương lai khẳng định: `いきます` (đi)\n' +
                    '  - Hiện tại/Tương lai phủ định: `いきません` (không đi)\n' +
                    '  - Quá khứ khẳng định: `いきました` (đã đi)\n' +
                    '  - Quá khứ phủ định: `いきませんでした` (đã không đi)',
                  bodyEn:
                    '- **Places**: `ここ` (here — near speaker), `そこ` (there — near listener), `あそこ` (over there — far from both). Polite equivalents: `こちら / そちら / あちら`.\n' +
                    '- **4 Core `-masu` Verb Forms**:\n' +
                    '  - Non-past affirmative: `いきます` (go / will go)\n' +
                    '  - Non-past negative: `いきません` (do not / will not go)\n' +
                    '  - Past affirmative: `いきました` (went)\n' +
                    '  - Past negative: `いきませんでした` (did not go)',
                },
                {
                  id: 'jpd-3-1-checklist',
                  type: 'checklist',
                  title: 'Checklist tự rà soát trước kỳ thi FE JPD113',
                  titleEn: 'JPD113 Final Exam (FE) Self-Review Checklist',
                  items: [
                    {
                      id: 'chk-jpd-1',
                      text: 'Đọc trôi chảy 92 chữ Hiragana + Katakana và biến âm/trường âm/âm ngắt không cần Romaji (< 1 giây/chữ).',
                      textEn: 'Read all 92 Hiragana + Katakana plus dakuten/long vowels/sokuon without Romaji (< 1s/char).',
                      hint: 'Luyện đọc to 15 câu Kana mỗi ngày như Tuần 3 trong Sổ tay 24 Tuần.',
                      hintEn: 'Read 15 full-Kana sentences aloud daily as in Week 3 of the 24-Week Handbook.',
                    },
                    {
                      id: 'chk-jpd-2',
                      text: 'Thuộc giờ đặc biệt (4じ = yoji, 7じ = shichiji, 9じ = kuji) và phút biến âm (1ぷん = ippun, 3ぷん = sanpun, 6ぷん = roppun, 10ぷん = juppun).',
                      textEn: 'Memorize irregular hours (4=yoji, 7=shichiji, 9=kuji) and minute sound changes (ippun, sanpun, roppun, juppun).',
                    },
                    {
                      id: 'chk-jpd-3',
                      text: 'Phân biệt chính xác trợ từ へ (hướng), で (phương tiện/nơi hành động), に (mốc giờ cụ thể), を (tân ngữ).',
                      textEn: 'Accurately distinguish particles へ (direction), で (transport/action place), に (specific time), を (object).',
                    },
                    {
                      id: 'chk-jpd-4',
                      text: 'Nắm chắc 4 thể -masu / -masen / -mashita / -masendeshita khi hỏi về lịch trình hôm qua và ngày mai.',
                      textEn: 'Master -masu / -masen / -mashita / -masendeshita when answering questions about yesterday and tomorrow.',
                    },
                  ],
                },
                {
                  id: 'jpd-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh JPD-3.1: Trợ từ & Động từ Di chuyển',
                  titleEn: 'Quick Check JPD-3.1: Particles & Motion Verbs',
                  questions: [
                    {
                      id: 'q-jpd-3-1-a',
                      prompt: 'Câu nào sau đây đúng ngữ pháp cho nghĩa "Tôi đi đến trường bằng xe buýt"?',
                      promptEn: 'Which sentence is grammatically correct for "I go to school by bus"?',
                      options: [
                        'がっこうで バスへ いきます。',
                        'バスで がっこうへ いきます。',
                        'バスに がっこうを いきます。',
                        'あるいてで がっこうへ いきます。',
                      ],
                      optionsEn: [
                        'がっこうで バスへ いきます。',
                        'バスで がっこうへ いきます。',
                        'バスに がっこうを いきます。',
                        'あるいてで がっこうへ いきます。',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem bảng "Hệ thống Trợ từ Cốt lõi": Dùng で sau phương tiện (バスで) và へ sau địa điểm đích (がっこうへ) đi với động từ いきます.',
                      explanationEn:
                        'See "Core Particle Matrix": Use で after the transport (バスで) and へ after the destination (がっこうへ) with いきます.',
                    },
                    {
                      id: 'q-jpd-3-1-b',
                      prompt: 'Hôm qua tôi đã KHÔNG đến công ty. Chọn dạng chia đúng của きます:',
                      promptEn: 'Yesterday I did NOT come to the company. Choose the correct form of きます:',
                      options: ['きません', 'きました', 'きませんでした', 'きますでした'],
                      optionsEn: ['きません', 'きました', 'きませんでした', 'きますでした'],
                      correctIndex: 2,
                      explanation:
                        'Xem mục "Chia đuôi -masu Hiện tại / Quá khứ": Quá khứ phủ định dùng đuôi -ませんでした → きませんでした.',
                      explanationEn:
                        'See "-masu Tense Conjugation": Past negative uses -ませんでした → きませんでした.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 2. CSD201 — Cấu trúc Dữ liệu & Giải thuật Java (DSA)
    // =========================================================================
    {
      id: 'sub-csd201',
      code: 'CSD201',
      name: 'Cấu trúc Dữ liệu & Giải thuật Java (Data Structures & Algorithms)',
      nameEn: 'Data Structures & Algorithms in Java (Cấu trúc Dữ liệu & Giải thuật)',
      credits: 3,
      accentTag: 'Trọng tâm Kỳ 3',
      accentTagEn: 'Sem 3 Anchor',
      description:
        'Phân tích độ phức tạp Big-O, cài đặt thuần Danh sách liên kết (Linked List), Stack/Queue, Đệ quy, Cây Tìm kiếm Nhị phân (BST/AVL), Sắp xếp (Quick/Merge/Heap), Bảng băm và Đồ thị (BFS/DFS/Dijkstra/Euler) bằng Java.',
      descriptionEn:
        'Big-O complexity analysis, from-scratch Java implementations of Linked Lists, Stacks/Queues, Recursion, BST/AVL Trees, Sorting (Quick/Merge/Heap), Hash Tables, and Graphs (BFS/DFS/Dijkstra/Euler).',
      chapters: [
        {
          id: 'ch-csd-1',
          number: 1,
          title: 'Chương 1: Độ phức tạp Big-O, Linked List & Stack / Queue',
          titleEn: 'Chapter 1: Big-O Complexity, Linked Lists & Stack / Queue',
          description:
            'Đánh giá hiệu năng thuật toán qua Big-O và tự cài đặt Singly/Doubly Linked List, Stack, Queue không phụ thuộc java.util trong bài thi PE CSD201.',
          descriptionEn:
            'Evaluate algorithm efficiency with Big-O and build Singly/Doubly Linked Lists, Stacks, and Queues from scratch without java.util for the CSD201 PE.',
          lessons: [
            {
              id: 'les-csd-1-1',
              code: 'CSD-1.1',
              codeEn: 'CSD-1.1',
              title: 'Độ phức tạp Big-O, Danh sách Liên kết Đơn/Đôi & Stack / Queue',
              titleEn: 'Big-O Complexity, Singly/Doubly Linked Lists & Stack / Queue',
              summary:
                'Bảng tra cứu Big-O, so sánh Array vs Linked List và chạy thử code Java cài đặt Singly Linked List chuẩn đề thi PE.',
              summaryEn:
                'Big-O lookup table, Array vs Linked List comparison, and runnable Java Singly Linked List implementation in PE style.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'csd-1-1-table',
                  type: 'table',
                  heading: 'Bảng Độ phức tạp Big-O phổ biến trong CSD201',
                  headingEn: 'Common Big-O Complexity Tiers in CSD201',
                  headers: ['Ký hiệu', 'Tên gọi', 'Ví dụ thuật toán / Thao tác', 'Ghi chú hiệu năng'],
                  headersEn: ['Notation', 'Name', 'Example Algorithm / Operation', 'Performance Note'],
                  rows: [
                    ['O(1)', 'Hằng số (Constant)', 'Truy cập mảng `arr[i]`, `push/pop` Stack, `addFirst` LinkedList', 'Nhanh nhất, không phụ thuộc kích thước n'],
                    ['O(log n)', 'Logarithmic', 'Tìm kiếm nhị phân (Binary Search), chèn/xóa trên cây AVL', 'Chia đôi không gian tìm kiếm mỗi bước'],
                    ['O(n)', 'Tuyến tính (Linear)', 'Duyệt Linked List, Tìm kiếm tuần tự (Linear Search)', 'Tăng tỷ lệ thuận với n'],
                    ['O(n log n)', 'Linearithmic', 'MergeSort, HeapSort, QuickSort (trung bình)', 'Chuẩn tối ưu cho sắp xếp dựa trên so sánh'],
                    ['O(n²)', 'Bậc hai (Quadratic)', 'BubbleSort, SelectionSort, InsertionSort (worst), 2 vòng lặp lồng', 'Chậm khi n > 10⁴'],
                  ],
                  rowsEn: [
                    ['O(1)', 'Constant', 'Array access `arr[i]`, Stack `push/pop`, LinkedList `addFirst`', 'Fastest; independent of input size n'],
                    ['O(log n)', 'Logarithmic', 'Binary Search, AVL Tree insert/delete', 'Halves the search space at each step'],
                    ['O(n)', 'Linear', 'Linked List traversal, Linear Search', 'Grows proportionally with n'],
                    ['O(n log n)', 'Linearithmic', 'MergeSort, HeapSort, QuickSort (average)', 'Optimal bound for comparison-based sorting'],
                    ['O(n²)', 'Quadratic', 'BubbleSort, SelectionSort, InsertionSort (worst), nested loops', 'Slow when n > 10⁴'],
                  ],
                },
                {
                  id: 'csd-1-1-comparison',
                  type: 'comparison',
                  heading: 'Mảng (Array) vs Danh sách Liên kết (Linked List)',
                  headingEn: 'Array vs Linked List',
                  leftTitle: 'Mảng tĩnh / ArrayList',
                  leftTitleEn: 'Static Array / ArrayList',
                  leftVariant: 'concept',
                  leftPoints: [
                    'Bộ nhớ liên tiếp (contiguous); truy cập ngẫu nhiên `arr[i]` tốn O(1).',
                    'Chèn hoặc xóa ở đầu/giữa tốn O(n) vì phải dịch chuyển phần tử.',
                    'Kích thước cố định (mảng tĩnh) hoặc tốn chi phí cấp phát lại khi đầy.',
                  ],
                  leftPointsEn: [
                    'Contiguous memory; random access `arr[i]` is O(1).',
                    'Insert/delete at head or middle takes O(n) due to element shifting.',
                    'Fixed capacity (static array) or resizing overhead when full.',
                  ],
                  rightTitle: 'Singly / Doubly Linked List',
                  rightTitleEn: 'Singly / Doubly Linked List',
                  rightVariant: 'concept',
                  rightPoints: [
                    'Các Node nằm rải rác trên Heap, nối nhau bằng con trỏ `next` (và `prev` ở Doubly).',
                    'Chèn/xóa ở đầu (`head`) tốn O(1); truy cập phần tử thứ `i` tốn O(n).',
                    'Stack (LIFO) dùng `addFirst` + `removeFirst` O(1); Queue (FIFO) dùng `addLast` + `removeFirst` O(1) khi có con trỏ `tail`.',
                  ],
                  rightPointsEn: [
                    'Nodes live anywhere on the Heap, linked via `next` (and `prev` in Doubly).',
                    'Insert/delete at `head` is O(1); accessing index `i` is O(n).',
                    'Stack (LIFO) uses `addFirst` + `removeFirst` O(1); Queue (FIFO) uses `addLast` + `removeFirst` O(1) with a `tail` pointer.',
                  ],
                },
                {
                  id: 'csd-1-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'SinglyLinkedListDemo.java',
                  description: 'Cài đặt Singly Linked List thuần Java (addFirst, addLast, deleteByValue, traverse) — mẫu chuẩn thi PE CSD201.',
                  descriptionEn: 'From-scratch Java Singly Linked List (addFirst, addLast, deleteByValue, traverse) — CSD201 PE style.',
                  language: 'java',
                  code: `class Node {
    int info;
    Node next;

    Node(int info, Node next) {
        this.info = info;
        this.next = next;
    }
}

class MyList {
    Node head, tail;

    boolean isEmpty() {
        return head == null;
    }

    void addLast(int x) {
        Node q = new Node(x, null);
        if (isEmpty()) {
            head = tail = q;
        } else {
            tail.next = q;
            tail = q;
        }
    }

    void addFirst(int x) {
        Node q = new Node(x, head);
        head = q;
        if (tail == null) tail = head;
    }

    void deleteByValue(int x) {
        if (isEmpty()) return;
        if (head.info == x) {
            head = head.next;
            if (head == null) tail = null;
            return;
        }
        Node prev = head;
        Node curr = head.next;
        while (curr != null && curr.info != x) {
            prev = curr;
            curr = curr.next;
        }
        if (curr != null) {
            prev.next = curr.next;
            if (curr == tail) tail = prev;
        }
    }

    void traverse() {
        Node p = head;
        while (p != null) {
            System.out.print(p.info + " -> ");
            p = p.next;
        }
        System.out.println("null");
    }
}

public class SinglyLinkedListDemo {
    public static void main(String[] args) {
        MyList list = new MyList();
        list.addLast(10);
        list.addLast(20);
        list.addFirst(5);
        list.addLast(30);
        list.traverse(); // 5 -> 10 -> 20 -> 30 -> null
        list.deleteByValue(20);
        list.traverse(); // 5 -> 10 -> 30 -> null
    }
}`,
                },
                {
                  id: 'csd-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh CSD-1.1: Big-O & Linked List',
                  titleEn: 'Quick Check CSD-1.1: Big-O & Linked List',
                  questions: [
                    {
                      id: 'q-csd-1-1-a',
                      prompt: 'Trong Singly Linked List chỉ có con trỏ `head` (không có `tail`), độ phức tạp của `addLast(x)` là bao nhiêu?',
                      promptEn: 'In a Singly Linked List with only a `head` pointer (no `tail`), what is the time complexity of `addLast(x)`?',
                      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                      optionsEn: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
                      correctIndex: 2,
                      explanation:
                        'Xem mục "Mảng vs Danh sách Liên kết": Nếu không có con trỏ `tail`, ta phải duyệt từ `head` đến node cuối cùng mất O(n).',
                      explanationEn:
                        'See "Array vs Linked List": Without a `tail` pointer, you must traverse from `head` to the last node in O(n) time.',
                    },
                    {
                      id: 'q-csd-1-1-b',
                      prompt: 'Cặp thao tác nào cài đặt Queue (FIFO) đạt O(1) trên Singly Linked List có cả `head` và `tail`?',
                      promptEn: 'Which pair of operations implements a FIFO Queue in O(1) on a Singly Linked List with both `head` and `tail`?',
                      options: [
                        'addFirst + removeLast',
                        'addLast + removeFirst',
                        'addFirst + removeFirst',
                        'addLast + removeLast',
                      ],
                      optionsEn: [
                        'addFirst + removeLast',
                        'addLast + removeFirst',
                        'addFirst + removeFirst',
                        'addLast + removeLast',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Mảng vs Danh sách Liên kết": `addLast` dùng `tail` tốn O(1) và `removeFirst` cập nhật `head = head.next` tốn O(1), đảm bảo vào trước ra trước (FIFO).',
                      explanationEn:
                        'See "Array vs Linked List": `addLast` via `tail` is O(1) and `removeFirst` via `head = head.next` is O(1), preserving FIFO order.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-csd-2',
          number: 2,
          title: 'Chương 2: Đệ quy, Cây Tìm kiếm Nhị phân (BST) & Cây Cân bằng AVL',
          titleEn: 'Chapter 2: Recursion, Binary Search Tree (BST) & AVL Balancing',
          description:
            'Hiểu cơ chế Call Stack của Đệ quy, cài đặt BST (Insert, Delete by Merging & Delete by Copying), 4 phép duyệt cây (BFS, Pre/In/Post-order) và 4 phép xoay AVL.',
          descriptionEn:
            'Understand Recursion Call Stack mechanics, implement BST (Insert, Delete by Merging & Copying), 4 tree traversals (BFS, Pre/In/Post-order), and 4 AVL rotations.',
          lessons: [
            {
              id: 'les-csd-2-1',
              code: 'CSD-2.1',
              codeEn: 'CSD-2.1',
              title: 'Đệ quy, Cây BST (Insert / Delete by Copying) & Cân bằng AVL',
              titleEn: 'Recursion, BST (Insert / Delete by Copying) & AVL Rotations',
              summary:
                'Phân biệt Delete by Copying vs Merging trên BST, chạy thử BinarySearchTreeDemo.java và tra cứu bảng 4 trường hợp xoay AVL.',
              summaryEn:
                'Distinguish Delete by Copying vs Merging on BST, run BinarySearchTreeDemo.java, and master the 4 AVL rotation cases.',
              estimatedMinutes: 40,
              blocks: [
                {
                  id: 'csd-2-1-prose',
                  type: 'prose',
                  heading: 'Đệ quy (Recursion) & 4 Phép duyệt Cây Nhị phân',
                  headingEn: 'Recursion & 4 Binary Tree Traversals',
                  body:
                    '- **Đệ quy (Recursion)** luôn gồm 2 phần: **Base Case** (điểm dừng tránh `StackOverflowError`) và **Recursive Step** (bài toán thu nhỏ dần về Base Case).\n' +
                    '- **4 Phép duyệt Cây (Tree Traversals)**:\n' +
                    '  - `Pre-order` (NLR): Thăm Root → Left → Right (dùng để sao chép cấu trúc cây).\n' +
                    '  - `In-order` (LNR): Left → Root → Right (**Trên BST luôn cho dãy tăng dần!**).\n' +
                    '  - `Post-order` (LRN): Left → Right → Root (dùng để xóa cây hoặc tính biểu thức hậu tố).\n' +
                    '  - `Breadth-First (BFS / Level-order)`: Duyệt từng tầng từ trên xuống bằng `Queue`.\n' +
                    '- **Xóa Node có 2 con trên BST**: *Delete by Copying* tìm node lớn nhất cây con trái (hoặc nhỏ nhất cây con phải), chép giá trị lên node cần xóa rồi xóa node thay thế; *Delete by Merging* nối cây con phải vào cực phải của cây con trái (dễ làm tăng chiều cao cây).',
                  bodyEn:
                    '- **Recursion** always has 2 parts: a **Base Case** (stopping condition to prevent `StackOverflowError`) and a **Recursive Step** (shrinking toward the base case).\n' +
                    '- **4 Tree Traversals**:\n' +
                    '  - `Pre-order` (NLR): Visit Root → Left → Right (cloning tree structure).\n' +
                    '  - `In-order` (LNR): Left → Root → Right (**Always produces sorted ascending order on a BST!**).\n' +
                    '  - `Post-order` (LRN): Left → Right → Root (deleting tree or evaluating postfix expressions).\n' +
                    '  - `Breadth-First (BFS / Level-order)`: Level-by-level traversal using a `Queue`.\n' +
                    '- **Deleting a 2-child node in BST**: *Delete by Copying* replaces the target value with the rightmost node of the left subtree (or leftmost of right) and deletes that leaf/1-child node; *Delete by Merging* attaches the right subtree to the rightmost node of the left subtree.',
                },
                {
                  id: 'csd-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'BinarySearchTreeDemo.java',
                  description: 'Cài đặt BST bằng Java với insert, inorder (tăng dần), preorder và deleteByCopying.',
                  descriptionEn: 'Java BST implementation with insert, inorder (sorted), preorder, and deleteByCopying.',
                  language: 'java',
                  code: `class BSTNode {
    int key;
    BSTNode left, right;

    BSTNode(int key) {
        this.key = key;
    }
}

class BSTree {
    BSTNode root;

    void insert(int x) {
        root = insertRec(root, x);
    }

    private BSTNode insertRec(BSTNode p, int x) {
        if (p == null) return new BSTNode(x);
        if (x < p.key) p.left = insertRec(p.left, x);
        else if (x > p.key) p.right = insertRec(p.right, x);
        return p;
    }

    void inorder(BSTNode p) {
        if (p == null) return;
        inorder(p.left);
        System.out.print(p.key + " ");
        inorder(p.right);
    }

    void deleteByCopying(int x) {
        root = deleteRec(root, x);
    }

    private BSTNode deleteRec(BSTNode p, int x) {
        if (p == null) return null;
        if (x < p.key) p.left = deleteRec(p.left, x);
        else if (x > p.key) p.right = deleteRec(p.right, x);
        else {
            if (p.left == null) return p.right;
            if (p.right == null) return p.left;
            // Find rightmost node in left subtree
            BSTNode maxLeft = p.left;
            while (maxLeft.right != null) maxLeft = maxLeft.right;
            p.key = maxLeft.key;
            p.left = deleteRec(p.left, maxLeft.key);
        }
        return p;
    }
}

public class BinarySearchTreeDemo {
    public static void main(String[] args) {
        BSTree tree = new BSTree();
        int[] vals = {50, 30, 70, 20, 40, 60, 80};
        for (int v : vals) tree.insert(v);
        System.out.print("In-order: ");
        tree.inorder(tree.root); // 20 30 40 50 60 70 80
        System.out.println();
        tree.deleteByCopying(50);
        System.out.print("After delete 50: ");
        tree.inorder(tree.root); // 20 30 40 60 70 80
    }
}`,
                },
                {
                  id: 'csd-2-1-avl-table',
                  type: 'table',
                  heading: '4 Trường hợp Mất cân bằng & Xoay Cây AVL (Balance Factor = h(L) - h(R))',
                  headingEn: '4 AVL Imbalance Cases & Rotations (Balance Factor = h(L) - h(R))',
                  headers: ['Trường hợp', 'Điều kiện mất cân bằng', 'Phép xoay khắc phục', 'Ghi chú nhớ nhanh'],
                  headersEn: ['Case', 'Imbalance Condition', 'Rotation Fix', 'Quick Memory Tip'],
                  rows: [
                    ['Left-Left (LL)', 'BF(root) > +1 và BF(left) ≥ 0', 'Xoay phải đơn (Right Rotate)', 'Lệch thẳng sang trái → kéo xuống phải'],
                    ['Right-Right (RR)', 'BF(root) < -1 và BF(right) ≤ 0', 'Xoay trái đơn (Left Rotate)', 'Lệch thẳng sang phải → kéo xuống trái'],
                    ['Left-Right (LR)', 'BF(root) > +1 và BF(left) < 0', 'Xoay trái con trái → Xoay phải root', 'Gấp khúc trái-phải → duỗi thẳng trước rồi xoay phải'],
                    ['Right-Left (RL)', 'BF(root) < -1 và BF(right) > 0', 'Xoay phải con phải → Xoay trái root', 'Gấp khúc phải-trái → duỗi thẳng trước rồi xoay trái'],
                  ],
                  rowsEn: [
                    ['Left-Left (LL)', 'BF(root) > +1 and BF(left) ≥ 0', 'Single Right Rotate', 'Straight left lean → pull right'],
                    ['Right-Right (RR)', 'BF(root) < -1 and BF(right) ≤ 0', 'Single Left Rotate', 'Straight right lean → pull left'],
                    ['Left-Right (LR)', 'BF(root) > +1 and BF(left) < 0', 'Left Rotate left child → Right Rotate root', 'Zigzag L-R → straighten first, then Right Rotate'],
                    ['Right-Left (RL)', 'BF(root) < -1 and BF(right) > 0', 'Right Rotate right child → Left Rotate root', 'Zigzag R-L → straighten first, then Left Rotate'],
                  ],
                },
                {
                  id: 'csd-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh CSD-2.1: BST & AVL',
                  titleEn: 'Quick Check CSD-2.1: BST & AVL',
                  questions: [
                    {
                      id: 'q-csd-2-1-a',
                      prompt: 'Phép duyệt cây nào trên Cây Tìm kiếm Nhị phân (BST) luôn cho ra dãy giá trị tăng dần?',
                      promptEn: 'Which traversal on a Binary Search Tree (BST) always yields values in ascending sorted order?',
                      options: ['Pre-order (NLR)', 'In-order (LNR)', 'Post-order (LRN)', 'Level-order (BFS)'],
                      optionsEn: ['Pre-order (NLR)', 'In-order (LNR)', 'Post-order (LRN)', 'Level-order (BFS)'],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Đệ quy & 4 Phép duyệt Cây Nhị phân": In-order (LNR) duyệt toàn bộ cây con trái (nhỏ hơn) → Root → cây con phải (lớn hơn) nên luôn cho dãy tăng dần.',
                      explanationEn:
                        'See "Recursion & 4 Binary Tree Traversals": In-order (LNR) visits the smaller left subtree → Root → larger right subtree, producing ascending order.',
                    },
                    {
                      id: 'q-csd-2-1-b',
                      prompt: 'Khi chèn vào cây con phải của con trái (lệch gấp khúc Left-Right) làm cây AVL mất cân bằng, ta cần thực hiện phép xoay nào?',
                      promptEn: 'When inserting into the right child of the left child causes an AVL Left-Right imbalance, which rotations are required?',
                      options: [
                        'Chỉ xoay phải đơn tại root',
                        'Xoay trái con trái rồi xoay phải tại root',
                        'Xoay phải con phải rồi xoay trái tại root',
                        'Chỉ xoay trái đơn tại root',
                      ],
                      optionsEn: [
                        'Single Right Rotate at root only',
                        'Left Rotate left child, then Right Rotate root',
                        'Right Rotate right child, then Left Rotate root',
                        'Single Left Rotate at root only',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem bảng "4 Trường hợp Mất cân bằng & Xoay Cây AVL": Trường hợp Left-Right (LR) cần xoay trái con trái để duỗi thành LL, sau đó xoay phải tại root.',
                      explanationEn:
                        'See "4 AVL Imbalance Cases & Rotations": Left-Right (LR) requires Left Rotate on the left child first, then Right Rotate on the root.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-csd-3',
          number: 3,
          title: 'Chương 3: Sắp xếp (Quick/Merge/Heap), Bảng băm & Đồ thị',
          titleEn: 'Chapter 3: Sorting (Quick/Merge/Heap), Hash Tables & Graphs',
          description:
            'So sánh độ ổn định và độ phức tạp của các giải thuật sắp xếp, xử lý đụng độ trong Bảng băm và nắm vững BFS, DFS, Dijkstra, Euler trên Đồ thị.',
          descriptionEn:
            'Compare stability and complexity of sorting algorithms, handle Hash Table collisions, and master BFS, DFS, Dijkstra, and Euler on Graphs.',
          lessons: [
            {
              id: 'les-csd-3-1',
              code: 'CSD-3.1',
              codeEn: 'CSD-3.1',
              title: 'QuickSort, MergeSort, HeapSort, Hash Table & Đồ thị (BFS/DFS/Dijkstra/Euler)',
              titleEn: 'QuickSort, MergeSort, HeapSort, Hash Table & Graphs (BFS/DFS/Dijkstra/Euler)',
              summary:
                'Tổng hợp bảng so sánh các thuật toán sắp xếp, kỹ thuật băm và thuật toán đồ thị hay ra nhất trong đề FE CSD201.',
              summaryEn:
                'Summary comparison of sorting algorithms, hashing collision resolution, and core graph algorithms tested in CSD201 FE.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'csd-3-1-sort-table',
                  type: 'table',
                  heading: 'Bảng so sánh Độ phức tạp & Tính ổn định (Stability) của Thuật toán Sắp xếp',
                  headingEn: 'Sorting Algorithm Complexity & Stability Comparison',
                  headers: ['Thuật toán', 'Best / Average', 'Worst Case', 'Bộ nhớ phụ (Space)', 'Ổn định (Stable)?'],
                  headersEn: ['Algorithm', 'Best / Average', 'Worst Case', 'Extra Space', 'Stable?'],
                  rows: [
                    ['QuickSort', 'O(n log n)', 'O(n²) (pivot lệch)', 'O(log n) stack', 'Không (Unstable)'],
                    ['MergeSort', 'O(n log n)', 'O(n log n)', 'O(n) mảng phụ', 'Có (Stable)'],
                    ['HeapSort', 'O(n log n)', 'O(n log n)', 'O(1) tại chỗ', 'Không (Unstable)'],
                    ['InsertionSort', 'O(n) / O(n²)', 'O(n²)', 'O(1)', 'Có (Stable)'],
                    ['SelectionSort', 'O(n²)', 'O(n²)', 'O(1)', 'Không (Unstable)'],
                  ],
                  rowsEn: [
                    ['QuickSort', 'O(n log n)', 'O(n²) (bad pivot)', 'O(log n) stack', 'No (Unstable)'],
                    ['MergeSort', 'O(n log n)', 'O(n log n)', 'O(n) auxiliary array', 'Yes (Stable)'],
                    ['HeapSort', 'O(n log n)', 'O(n log n)', 'O(1) in-place', 'No (Unstable)'],
                    ['InsertionSort', 'O(n) / O(n²)', 'O(n²)', 'O(1)', 'Yes (Stable)'],
                    ['SelectionSort', 'O(n²)', 'O(n²)', 'O(1)', 'No (Unstable)'],
                  ],
                },
                {
                  id: 'csd-3-1-graph-callout',
                  type: 'callout',
                  tone: 'info',
                  title: 'Bảng băm (Hash Table) & 4 Thuật toán Đồ thị trọng tâm',
                  titleEn: 'Hash Table Collisions & 4 Core Graph Algorithms',
                  items: [
                    'Hash Table: Khi 2 khóa có cùng `hash(k) = k % M`, xử lý đụng độ bằng Separate Chaining (Linked List tại mỗi bucket) hoặc Open Addressing (Linear Probing `(h + i) % M`).',
                    'BFS (Breadth-First Search): Dùng Queue, tìm đường đi ngắn nhất trên đồ thị KHÔNG trọng số.',
                    'DFS (Depth-First Search): Dùng Stack / Đệ quy, kiểm tra tính liên thông và phát hiện chu trình.',
                    'Dijkstra: Tìm đường đi ngắn nhất từ 1 đỉnh nguồn trên đồ thị có trọng số KHÔNG âm (dùng PriorityQueue hoặc mảng đánh dấu).',
                    'Chu trình Euler (Eulerian Cycle): Đồ thị vô hướng liên thông có chu trình Euler khi và chỉ khi MỌI đỉnh đều có bậc chẵn (even degree).',
                  ],
                  itemsEn: [
                    'Hash Table: When two keys collide at `hash(k) = k % M`, resolve via Separate Chaining (Linked List per bucket) or Open Addressing (Linear Probing `(h + i) % M`).',
                    'BFS (Breadth-First Search): Uses a Queue; finds shortest path in unweighted graphs.',
                    'DFS (Depth-First Search): Uses Stack / Recursion; checks connectivity and detects cycles.',
                    'Dijkstra: Finds single-source shortest paths in graphs with NON-negative edge weights.',
                    'Eulerian Cycle: A connected undirected graph has an Eulerian cycle iff EVERY vertex has an even degree.',
                  ],
                },
                {
                  id: 'csd-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh CSD-3.1: Sắp xếp & Đồ thị',
                  titleEn: 'Quick Check CSD-3.1: Sorting & Graphs',
                  questions: [
                    {
                      id: 'q-csd-3-1-a',
                      prompt: 'Thuật toán nào vừa đảm bảo Worst Case O(n log n) vừa có tính ổn định (Stable)?',
                      promptEn: 'Which sorting algorithm guarantees O(n log n) worst-case time AND is Stable?',
                      options: ['QuickSort', 'HeapSort', 'MergeSort', 'SelectionSort'],
                      optionsEn: ['QuickSort', 'HeapSort', 'MergeSort', 'SelectionSort'],
                      correctIndex: 2,
                      explanation:
                        'Xem bảng "So sánh Độ phức tạp & Tính ổn định": Chỉ MergeSort vừa đạt O(n log n) ở Worst Case vừa giữ được thứ tự tương đối của các phần tử bằng nhau (Stable).',
                      explanationEn:
                        'See "Sorting Algorithm Complexity & Stability Comparison": Only MergeSort achieves both O(n log n) worst-case and Stability.',
                    },
                    {
                      id: 'q-csd-3-1-b',
                      prompt: 'Điều kiện để một đồ thị vô hướng liên thông tồn tại Chu trình Euler là gì?',
                      promptEn: 'What is the condition for a connected undirected graph to have an Eulerian cycle?',
                      options: [
                        'Có đúng 2 đỉnh bậc lẻ',
                        'Mọi đỉnh đều có bậc chẵn',
                        'Đồ thị không có chu trình',
                        'Trọng số các cạnh đều dương',
                      ],
                      optionsEn: [
                        'Exactly 2 vertices have odd degree',
                        'Every vertex has an even degree',
                        'The graph is acyclic',
                        'All edge weights are positive',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Bảng băm & 4 Thuật toán Đồ thị trọng tâm": Chu trình Euler tồn tại khi mọi đỉnh đều có bậc chẵn (nếu có đúng 2 đỉnh bậc lẻ thì chỉ có đường đi Euler).',
                      explanationEn:
                        'See "Hash Table Collisions & 4 Core Graph Algorithms": An Eulerian cycle exists iff every vertex has an even degree (2 odd vertices gives only an Eulerian path).',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 3. DBI202 — Các Hệ Cơ sở Dữ liệu (SQL Server)
    // =========================================================================
    {
      id: 'sub-dbi202',
      code: 'DBI202',
      name: 'Các Hệ Cơ sở Dữ liệu (Database Systems — SQL Server)',
      nameEn: 'Database Systems — SQL Server (Các Hệ Cơ sở Dữ liệu)',
      credits: 3,
      accentTag: 'Cơ sở dữ liệu',
      accentTagEn: 'Relational DB',
      description:
        'Thiết kế mô hình Thực thể Kết hợp (ERD), ánh xạ lược đồ quan hệ, chuẩn hóa 1NF → 2NF → 3NF/BCNF, truy vấn T-SQL (JOIN, GROUP BY/HAVING, Subquery), View, Stored Procedure, Trigger, ACID và Index.',
      descriptionEn:
        'Entity-Relationship Diagram (ERD) design, relational schema mapping, 1NF → 2NF → 3NF/BCNF normalization, T-SQL queries (JOIN, GROUP BY/HAVING, Subquery), Views, Stored Procedures, Triggers, ACID, and Indexing.',
      chapters: [
        {
          id: 'ch-dbi-1',
          number: 1,
          title: 'Chương 1: Mô hình ERD, Ánh xạ Quan hệ & Chuẩn hóa (1NF → BCNF)',
          titleEn: 'Chapter 1: ERD Modeling, Relational Mapping & Normalization (1NF → BCNF)',
          description:
            'Chuyển đổi chính xác quan hệ 1:1, 1:N, N:M từ ERD sang bảng quan hệ và loại bỏ dư thừa dữ liệu qua các dạng chuẩn 1NF, 2NF, 3NF, BCNF.',
          descriptionEn:
            'Map 1:1, 1:N, and N:M ERD relationships accurately to relational tables and eliminate anomalies through 1NF, 2NF, 3NF, and BCNF.',
          lessons: [
            {
              id: 'les-dbi-1-1',
              code: 'DBI-1.1',
              codeEn: 'DBI-1.1',
              title: 'ERD, Ánh xạ Lược đồ & Chuẩn hóa 1NF → 2NF → 3NF / BCNF',
              titleEn: 'ERD, Schema Mapping & 1NF → 2NF → 3NF / BCNF Normalization',
              summary:
                'Quy tắc ánh xạ thực thể/quan hệ, hiểu Phụ thuộc Hàm (Functional Dependency) và bảng tiêu chuẩn 1NF → BCNF.',
              summaryEn:
                'Entity/relationship mapping rules, Functional Dependencies, and the 1NF → BCNF normalization matrix.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'dbi-1-1-fd-callout',
                  type: 'callout',
                  tone: 'info',
                  title: 'Phụ thuộc Hàm (Functional Dependency — FD) & Quy tắc Ánh xạ ERD',
                  titleEn: 'Functional Dependencies (FD) & ERD Mapping Rules',
                  items: [
                    'Ánh xạ 1:N (One-to-Many): Đem Khóa chính (PK) của bên "1" làm Khóa ngoại (FK) sang bảng bên "N".',
                    'Ánh xạ N:M (Many-to-Many): Bắt buộc tạo bảng trung gian (Associative Table) có PK ghép từ 2 PK của 2 bảng gốc.',
                    'Phụ thuộc Hàm X → Y: Biết X xác định duy nhất Y (ví dụ `StudentID → FullName`).',
                    'Phụ thuộc bộ phận (Partial FD): Thuộc tính không khóa chỉ phụ thuộc vào một phần của Khóa chính ghép (vi phạm 2NF).',
                    'Phụ thuộc bắc cầu (Transitive FD): `PK → A → B` với A, B đều là thuộc tính không khóa (vi phạm 3NF).',
                  ],
                  itemsEn: [
                    '1:N Mapping: Place the PK of the "1" side as an FK in the "N" side table.',
                    'N:M Mapping: Create a junction/associative table whose composite PK combines the PKs of both parent tables.',
                    'Functional Dependency X → Y: Knowing X uniquely determines Y (e.g., `StudentID → FullName`).',
                    'Partial Dependency: A non-key attribute depends on only part of a composite PK (violates 2NF).',
                    'Transitive Dependency: `PK → A → B` where both A and B are non-key attributes (violates 3NF).',
                  ],
                },
                {
                  id: 'dbi-1-1-norm-table',
                  type: 'table',
                  heading: 'Bảng Quy tắc Chuẩn hóa Dữ liệu (1NF → 2NF → 3NF → BCNF)',
                  headingEn: 'Database Normalization Rules (1NF → 2NF → 3NF → BCNF)',
                  headers: ['Dạng chuẩn', 'Điều kiện bắt buộc', 'Lỗi bị loại bỏ', 'Cách xử lý khi vi phạm'],
                  headersEn: ['Normal Form', 'Required Condition', 'Anomaly Removed', 'Fix When Violated'],
                  rows: [
                    ['1NF', 'Mọi ô giá trị đều nguyên tử (Atomic), không chứa mảng/đa trị', 'Cột lặp lại (`Phone1, Phone2`) hoặc giá trị gộp', 'Tách thuộc tính đa trị thành bảng riêng hoặc các dòng riêng'],
                    ['2NF', 'Đạt 1NF + Không có phụ thuộc bộ phận vào PK ghép', 'Dư thừa dữ liệu khi PK gồm ≥ 2 cột', 'Tách cột chỉ phụ thuộc một phần PK ra bảng mới'],
                    ['3NF', 'Đạt 2NF + Không có phụ thuộc bắc cầu (`PK → A → B`)', 'Cập nhật/xóa bất thường do cột không khóa quyết định cột khác', 'Tách `A → B` thành bảng riêng với `A` là PK'],
                    ['BCNF', 'Mọi vế trái của phụ thuộc hàm `X → Y` đều phải là Superkey', 'Trường hợp khóa dự bị (Candidate Key) chồng chéo', 'Tách phần vi phạm thành quan hệ mới có `X` làm PK'],
                  ],
                  rowsEn: [
                    ['1NF', 'All attribute values are atomic (no repeating groups/arrays)', 'Repeating columns (`Phone1, Phone2`) or multi-valued cells', 'Split multi-valued attributes into separate rows or tables'],
                    ['2NF', 'In 1NF + No partial dependency on a composite PK', 'Redundancy caused by part of a composite key', 'Move partially dependent columns into a new table'],
                    ['3NF', 'In 2NF + No transitive dependency (`PK → A → B`)', 'Update/delete anomalies via non-key determinants', 'Extract `A → B` into a separate table with `A` as PK'],
                    ['BCNF', 'For every non-trivial FD `X → Y`, `X` must be a Superkey', 'Overlapping candidate keys anomaly', 'Decompose so `X` becomes the PK of its own relation'],
                  ],
                },
                {
                  id: 'dbi-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh DBI-1.1: ERD & Chuẩn hóa',
                  titleEn: 'Quick Check DBI-1.1: ERD & Normalization',
                  questions: [
                    {
                      id: 'q-dbi-1-1-a',
                      prompt: 'Bảng `OrderDetail(OrderID, ProductID, ProductName, Quantity)` với PK ghép `(OrderID, ProductID)` đang vi phạm dạng chuẩn nào vì `ProductID → ProductName`?',
                      promptEn: 'Table `OrderDetail(OrderID, ProductID, ProductName, Quantity)` with composite PK `(OrderID, ProductID)` violates which normal form because `ProductID → ProductName`?',
                      options: ['Chưa đạt 1NF', 'Vi phạm 2NF (Phụ thuộc bộ phận)', 'Chỉ vi phạm BCNF', 'Đạt chuẩn 3NF'],
                      optionsEn: ['Fails 1NF', 'Violates 2NF (Partial Dependency)', 'Violates BCNF only', 'Already in 3NF'],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Phụ thuộc Hàm & Quy tắc Ánh xạ ERD": `ProductName` chỉ phụ thuộc vào `ProductID` (một phần của PK ghép `(OrderID, ProductID)`), nên vi phạm 2NF.',
                      explanationEn:
                        'See "Functional Dependencies & ERD Mapping Rules": `ProductName` depends only on `ProductID` (part of the composite PK), violating 2NF.',
                    },
                    {
                      id: 'q-dbi-1-1-b',
                      prompt: 'Khi ánh xạ quan hệ Nhiều-Nhiều (N:M) giữa `Student` và `Course` từ ERD sang bảng quan hệ, ta làm gì?',
                      promptEn: 'When mapping a Many-to-Many (N:M) relationship between `Student` and `Course` from an ERD to tables, what should you do?',
                      options: [
                        'Thêm CourseID vào bảng Student',
                        'Thêm StudentID vào bảng Course',
                        'Tạo bảng trung gian (ví dụ Enrollment) chứa PK của cả hai bảng',
                        'Gộp chung thành 1 bảng duy nhất',
                      ],
                      optionsEn: [
                        'Add CourseID to Student',
                        'Add StudentID to Course',
                        'Create a junction table (e.g., Enrollment) holding both PKs',
                        'Merge both into one single table',
                      ],
                      correctIndex: 2,
                      explanation:
                        'Xem mục "Phụ thuộc Hàm & Quy tắc Ánh xạ ERD": Quan hệ N:M bắt buộc phải tách thành bảng trung gian chứa PK ghép từ 2 bảng gốc.',
                      explanationEn:
                        'See "Functional Dependencies & ERD Mapping Rules": N:M relationships must be resolved into a junction table containing the PKs of both tables.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-dbi-2',
          number: 2,
          title: 'Chương 2: Ngôn ngữ SQL (DDL, Ràng buộc, JOIN, GROUP BY/HAVING & Subquery)',
          titleEn: 'Chapter 2: SQL Language (DDL, Constraints, JOIN, GROUP BY/HAVING & Subquery)',
          description:
            'Viết DDL tạo bảng với PK/FK/CHECK, thành thạo INNER/LEFT JOIN, phân biệt WHERE vs HAVING và viết Subquery chuẩn đề thi PE DBI202.',
          descriptionEn:
            'Write DDL with PK/FK/CHECK constraints, master INNER/LEFT JOIN, distinguish WHERE vs HAVING, and write subqueries for the DBI202 PE.',
          lessons: [
            {
              id: 'les-dbi-2-1',
              code: 'DBI-2.1',
              codeEn: 'DBI-2.1',
              title: 'CREATE TABLE, JOIN, GROUP BY / HAVING & Subquery trong T-SQL',
              titleEn: 'CREATE TABLE, JOIN, GROUP BY / HAVING & Subqueries in T-SQL',
              summary:
                'Chạy thử script T-SQL tạo bảng và truy vấn thống kê, đồng thời tránh lỗi kinh điển giữa WHERE và HAVING.',
              summaryEn:
                'Run a complete T-SQL schema and aggregation script, and avoid the classic WHERE vs HAVING mistake.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'dbi-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'fpt_store_queries.sql',
                  description: 'Tạo bảng với PK/FK/CHECK, chèn dữ liệu và truy vấn INNER JOIN + GROUP BY / HAVING + Subquery.',
                  descriptionEn: 'Create tables with PK/FK/CHECK, insert rows, and query with INNER JOIN + GROUP BY / HAVING + Subquery.',
                  language: 'sql',
                  code: `CREATE TABLE Departments (
    DeptID INT PRIMARY KEY,
    DeptName NVARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Employees (
    EmpID INT PRIMARY KEY,
    FullName NVARCHAR(100) NOT NULL,
    Salary DECIMAL(10, 2) CHECK (Salary > 0),
    DeptID INT FOREIGN KEY REFERENCES Departments(DeptID)
);

INSERT INTO Departments VALUES (1, N'Software Engineering'), (2, N'AI & Data');
INSERT INTO Employees VALUES
    (101, N'Nguyen An', 1800, 1),
    (102, N'Tran Binh', 2200, 1),
    (103, N'Le Chi', 1500, 2);

-- Lọc phòng ban có lương trung bình > 1700
SELECT d.DeptName, COUNT(e.EmpID) AS TotalStaff, AVG(e.Salary) AS AvgSalary
FROM Departments d
INNER JOIN Employees e ON d.DeptID = e.DeptID
GROUP BY d.DeptName
HAVING AVG(e.Salary) > 1700;

-- Subquery: Nhân viên có lương cao hơn mức trung bình toàn công ty
SELECT FullName, Salary
FROM Employees
WHERE Salary > (SELECT AVG(Salary) FROM Employees);`,
                },
                {
                  id: 'dbi-2-1-comparison',
                  type: 'comparison',
                  heading: 'Lỗi kinh điển PE DBI202: WHERE vs HAVING',
                  headingEn: 'Classic DBI202 PE Trap: WHERE vs HAVING',
                  leftTitle: 'SAI: Dùng hàm tổng hợp trong WHERE',
                  leftTitleEn: 'WRONG: Aggregate function in WHERE',
                  leftVariant: 'wrong',
                  leftCode: `SELECT DeptID, AVG(Salary)
FROM Employees
WHERE AVG(Salary) > 1700
GROUP BY DeptID;`,
                  leftPoints: [
                    'SQL Server báo lỗi ngay lập tức vì `WHERE` chạy TRƯỚC khi `GROUP BY` gom nhóm.',
                    'Không thể dùng `COUNT()`, `SUM()`, `AVG()`, `MAX()` bên trong `WHERE`.',
                  ],
                  leftPointsEn: [
                    'SQL Server throws an error because `WHERE` executes BEFORE `GROUP BY` aggregation.',
                    'Aggregate functions (`COUNT()`, `SUM()`, `AVG()`, `MAX()`) are illegal inside `WHERE`.',
                  ],
                  rightTitle: 'ĐÚNG: WHERE lọc dòng, HAVING lọc nhóm',
                  rightTitleEn: 'RIGHT: WHERE filters rows, HAVING filters groups',
                  rightVariant: 'right',
                  rightCode: `SELECT DeptID, AVG(Salary) AS AvgSal
FROM Employees
WHERE Salary > 1000
GROUP BY DeptID
HAVING AVG(Salary) > 1700;`,
                  rightPoints: [
                    '`WHERE` lọc từng bản ghi thô trước khi gom nhóm.',
                    '`HAVING` lọc kết quả sau khi `GROUP BY` đã tính xong hàm tổng hợp.',
                    'Thứ tự thực thi SQL: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
                  ],
                  rightPointsEn: [
                    '`WHERE` filters individual raw rows before grouping.',
                    '`HAVING` filters aggregated groups after `GROUP BY`.',
                    'SQL execution order: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
                  ],
                },
                {
                  id: 'dbi-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh DBI-2.1: SQL & Thứ tự thực thi',
                  titleEn: 'Quick Check DBI-2.1: SQL & Execution Order',
                  questions: [
                    {
                      id: 'q-dbi-2-1-a',
                      prompt: 'Trong thứ tự thực thi của một câu lệnh SELECT, mệnh đề nào chạy ngay SAU `GROUP BY`?',
                      promptEn: 'In SQL query execution order, which clause runs immediately AFTER `GROUP BY`?',
                      options: ['WHERE', 'HAVING', 'ORDER BY', 'FROM'],
                      optionsEn: ['WHERE', 'HAVING', 'ORDER BY', 'FROM'],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Lỗi kinh điển PE DBI202: WHERE vs HAVING": Thứ tự chuẩn là `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
                      explanationEn:
                        'See "Classic DBI202 PE Trap: WHERE vs HAVING": The execution order is `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`.',
                    },
                    {
                      id: 'q-dbi-2-1-b',
                      prompt: 'Nếu muốn lấy TẤT CẢ phòng ban kể cả phòng ban chưa có nhân viên nào, bạn phải dùng loại JOIN nào?',
                      promptEn: 'To return ALL departments even if a department has zero employees, which JOIN should you use?',
                      options: ['INNER JOIN', 'LEFT JOIN (với Departments ở bên trái)', 'CROSS JOIN', 'SELF JOIN'],
                      optionsEn: ['INNER JOIN', 'LEFT JOIN (with Departments on the left)', 'CROSS JOIN', 'SELF JOIN'],
                      correctIndex: 1,
                      explanation:
                        'Xem ví dụ trong `fpt_store_queries.sql`: `INNER JOIN` chỉ giữ các dòng khớp ở cả hai bảng, còn `LEFT JOIN` giữ toàn bộ bảng bên trái (`Departments`) và điền `NULL` cho bảng bên phải nếu không có nhân viên.',
                      explanationEn:
                        'See `fpt_store_queries.sql`: `INNER JOIN` keeps only matched rows, whereas `LEFT JOIN` preserves all rows from the left table (`Departments`) with `NULL` for unmatched right-side columns.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-dbi-3',
          number: 3,
          title: 'Chương 3: View, Stored Procedure, Trigger, ACID & Index',
          titleEn: 'Chapter 3: Views, Stored Procedures, Triggers, ACID & Indexes',
          description:
            'Tự động hóa ràng buộc phức tạp với Trigger (`inserted`/`deleted`), đóng gói nghiệp vụ trong Stored Procedure, đảm bảo giao dịch ACID và tối ưu truy vấn bằng Clustered/Non-Clustered Index.',
          descriptionEn:
            'Automate complex business rules with Triggers (`inserted`/`deleted`), encapsulate logic in Stored Procedures, ensure ACID transactions, and tune queries with Clustered/Non-Clustered Indexes.',
          lessons: [
            {
              id: 'les-dbi-3-1',
              code: 'DBI-3.1',
              codeEn: 'DBI-3.1',
              title: 'Trigger (inserted/deleted), Stored Procedure, ACID & Clustered vs Non-Clustered Index',
              titleEn: 'Triggers (inserted/deleted), Stored Procedures, ACID & Clustered vs Non-Clustered Index',
              summary:
                'Thực hành Trigger trên SQL Server với 2 bảng ảo inserted/deleted và so sánh Clustered vs Non-Clustered Index.',
              summaryEn:
                'Practice SQL Server Triggers using the `inserted`/`deleted` virtual tables and compare Clustered vs Non-Clustered Indexes.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'dbi-3-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'trg_order_audit.sql',
                  description: 'Ví dụ Trigger AFTER INSERT/UPDATE dùng bảng ảo `inserted` và Stored Procedure có giao dịch ACID.',
                  descriptionEn: 'AFTER INSERT/UPDATE Trigger using virtual `inserted` table plus an ACID Stored Procedure.',
                  language: 'sql',
                  code: `-- Trigger tự động trừ tồn kho khi thêm chi tiết đơn hàng
CREATE TRIGGER trg_DeductStock
ON OrderDetails
AFTER INSERT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Products p
        INNER JOIN inserted i ON p.ProductID = i.ProductID
        WHERE p.Stock < i.Quantity
    )
    BEGIN
        RAISERROR(N'Không đủ hàng tồn kho!', 16, 1);
        ROLLBACK TRANSACTION;
        RETURN;
    END

    UPDATE p
    SET p.Stock = p.Stock - i.Quantity
    FROM Products p
    INNER JOIN inserted i ON p.ProductID = i.ProductID;
END;
GO

-- Stored Procedure chuyển tiền đảm bảo ACID
CREATE PROCEDURE sp_TransferMoney
    @FromAcc INT, @ToAcc INT, @Amount DECIMAL(12,2)
AS
BEGIN
    BEGIN TRY
        BEGIN TRANSACTION;
        UPDATE Accounts SET Balance = Balance - @Amount WHERE AccID = @FromAcc;
        UPDATE Accounts SET Balance = Balance + @Amount WHERE AccID = @ToAcc;
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;`,
                },
                {
                  id: 'dbi-3-1-index-comparison',
                  type: 'comparison',
                  heading: 'Clustered Index vs Non-Clustered Index (SQL Server)',
                  headingEn: 'Clustered Index vs Non-Clustered Index (SQL Server)',
                  leftTitle: 'Clustered Index',
                  leftTitleEn: 'Clustered Index',
                  leftVariant: 'concept',
                  leftPoints: [
                    'Sắp xếp **vật lý** các dòng dữ liệu thực tế trên đĩa theo thứ tự khóa.',
                    'Mỗi bảng chỉ có **TỐI ĐA 1** Clustered Index (thường tự tạo cùng `PRIMARY KEY`).',
                    'Truy vấn theo khoảng (`BETWEEN`, `ORDER BY`) trên cột này cực nhanh.',
                  ],
                  leftPointsEn: [
                    'Physically sorts the actual data rows on disk by the index key.',
                    'A table can have **AT MOST ONE** Clustered Index (created automatically with `PRIMARY KEY`).',
                    'Range queries (`BETWEEN`, `ORDER BY`) on this key are very fast.',
                  ],
                  rightTitle: 'Non-Clustered Index',
                  rightTitleEn: 'Non-Clustered Index',
                  rightVariant: 'concept',
                  rightPoints: [
                    'Tạo một cấu trúc B-Tree tách rời chứa giá trị khóa + con trỏ trỏ về dòng dữ liệu thật.',
                    'Một bảng có thể có **NHIỀU** Non-Clustered Index (tối đa 999 trong SQL Server).',
                    'Tăng tốc `SELECT ... WHERE`, nhưng làm chậm nhẹ `INSERT/UPDATE/DELETE` vì phải cập nhật cả cây Index.',
                  ],
                  rightPointsEn: [
                    'Builds a separate B-Tree structure storing key values + pointers to actual data rows.',
                    'A table can have **MANY** Non-Clustered Indexes (up to 999 in SQL Server).',
                    'Speeds up `SELECT ... WHERE`, at the cost of slight overhead on `INSERT/UPDATE/DELETE`.',
                  ],
                },
                {
                  id: 'dbi-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh DBI-3.1: Trigger, ACID & Index',
                  titleEn: 'Quick Check DBI-3.1: Triggers, ACID & Indexes',
                  questions: [
                    {
                      id: 'q-dbi-3-1-a',
                      prompt: 'Trong SQL Server Trigger, khi một lệnh `UPDATE` chạy, dữ liệu MỚI và dữ liệu CŨ lần lượt nằm ở hai bảng ảo nào?',
                      promptEn: 'In a SQL Server Trigger, when an `UPDATE` executes, which virtual tables hold the NEW and OLD rows respectively?',
                      options: [
                        'updated và old',
                        'inserted (mới) và deleted (cũ)',
                        'new_rows và old_rows',
                        'deleted (mới) và inserted (cũ)',
                      ],
                      optionsEn: [
                        'updated and old',
                        'inserted (new) and deleted (old)',
                        'new_rows and old_rows',
                        'deleted (new) and inserted (old)',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem `trg_order_audit.sql`: SQL Server không có bảng `updated`; mọi thao tác `UPDATE` được biểu diễn bằng dữ liệu cũ trong `deleted` và dữ liệu mới trong `inserted`.',
                      explanationEn:
                        'See `trg_order_audit.sql`: SQL Server has no `updated` table; `UPDATE` exposes old rows in `deleted` and new rows in `inserted`.',
                    },
                    {
                      id: 'q-dbi-3-1-b',
                      prompt: 'Một bảng trong SQL Server có thể sở hữu tối đa bao nhiêu Clustered Index?',
                      promptEn: 'How many Clustered Indexes can a single SQL Server table have at most?',
                      options: ['0', '1', '2', 'Không giới hạn'],
                      optionsEn: ['0', '1', '2', 'Unlimited'],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Clustered Index vs Non-Clustered Index": Vì Clustered Index quy định thứ tự lưu trữ vật lý của chính bảng dữ liệu nên mỗi bảng chỉ có tối đa 1.',
                      explanationEn:
                        'See "Clustered Index vs Non-Clustered Index": Because a Clustered Index defines the physical storage order of the table itself, there can be at most 1 per table.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    // =========================================================================
    // 4. LAB211 — Thực hành Lập trình Java OOP (LOC)
    // =========================================================================
    {
      id: 'sub-lab211',
      code: 'LAB211',
      name: 'Thực hành Lập trình Java OOP (OOP with Java Lab — LOC)',
      nameEn: 'OOP with Java Lab — LOC (Thực hành Lập trình Java OOP)',
      credits: 3,
      accentTag: 'Thực hành LOC',
      accentTagEn: 'LOC Lab Studio',
      description:
        'Rèn kỹ năng thiết kế kiến trúc Java OOP sạch (MVC/BO), viết bộ Validator/Regex chống crash nhập liệu, xử lý ngoại lệ, Comparator đa tiêu chí, File I/O bền vững và review code đạt chuẩn LOC.',
      descriptionEn:
        'Build clean Java OOP architecture (MVC/BO), write crash-proof InputValidator/Regex utilities, handle exceptions cleanly, apply multi-criteria Comparators, File I/O, and pass LAB211 LOC reviews.',
      chapters: [
        {
          id: 'ch-lab-1',
          number: 1,
          title: 'Chương 1: Kiến trúc Tách lớp MVC/BO, Validator & Xử lý Ngoại lệ sạch',
          titleEn: 'Chapter 1: MVC/BO Layered Architecture, InputValidator & Clean Exceptions',
          description:
            'Tổ chức package `model / validation / controller / view`, viết `InputValidator.java` dùng Regex và né bẫy `Scanner.nextLine()` khi chấm LOC.',
          descriptionEn:
            'Organize `model / validation / controller / view` packages, write a reusable `InputValidator.java` with Regex, and avoid the `Scanner.nextLine()` trap.',
          lessons: [
            {
              id: 'les-lab-1-1',
              code: 'LAB-1.1',
              codeEn: 'LAB-1.1',
              title: 'Kiến trúc MVC/BO, Bộ InputValidator (Regex) & Xử lý Ngoại lệ sạch',
              titleEn: 'MVC/BO Architecture, InputValidator (Regex) & Clean Exception Handling',
              summary:
                'Chạy thử InputValidator.java và rà soát checklist kiến trúc sạch trước khi nộp bài Lab cho giảng viên.',
              summaryEn:
                'Run InputValidator.java and verify the clean-architecture checklist before submitting a Lab for LOC review.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'lab-1-1-prose',
                  type: 'prose',
                  heading: 'Nguyên tắc Tách lớp MVC/BO trong LAB211',
                  headingEn: 'MVC/BO Layered Architecture Principles in LAB211',
                  body:
                    '- **Model (`entity`)**: Chỉ chứa thuộc tính `private`, constructor, getter/setter và `toString()`. Không đặt `Scanner` hay `System.out` trong Model.\n' +
                    '- **Validation (`util/Validator.java`)**: Gom toàn bộ vòng lặp nhập liệu (`getInt`, `getDouble`, `getString`, `getRegex`) vào một lớp dùng chung, luôn đọc bằng `sc.nextLine().trim()` rồi parse (`Integer.parseInt`) để **triệt tiêu vĩnh viễn lỗi trôi lệnh**.\n' +
                    '- **BO / Manager (`bo/Controller`)**: Chỉ xử lý logic nghiệp vụ trên `ArrayList`/`HashMap` (thêm, sửa, xóa, tìm kiếm, sắp xếp), trả về dữ liệu hoặc `boolean`.\n' +
                    '- **View / Main**: Chỉ lo hiển thị menu và gọi hàm từ BO.',
                  bodyEn:
                    '- **Model (`entity`)**: Holds only `private` fields, constructors, getters/setters, and `toString()`. Never put `Scanner` or `System.out` inside Model.\n' +
                    '- **Validation (`util/Validator.java`)**: Centralize all input loops (`getInt`, `getDouble`, `getString`, `getRegex`) using `sc.nextLine().trim()` + `Integer.parseInt` to **eliminate the newline skip bug forever**.\n' +
                    '- **BO / Manager (`bo/Controller`)**: Handles pure business logic on `ArrayList`/`HashMap` (CRUD, search, sort) and returns data or `boolean`.\n' +
                    '- **View / Main**: Renders the console menu and delegates to BO.',
                },
                {
                  id: 'lab-1-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'InputValidator.java',
                  description: 'Bộ InputValidator chuẩn LAB211 chống trôi lệnh Scanner và kiểm tra Regex Email/SĐT.',
                  descriptionEn: 'LAB211-ready InputValidator preventing Scanner buffer bugs with Email/Phone Regex checks.',
                  language: 'java',
                  code: `import java.util.Scanner;
import java.util.regex.Pattern;

public class InputValidator {
    private static final Scanner SC = new Scanner(System.in);

    public static int getInt(String msg, int min, int max) {
        while (true) {
            System.out.print(msg);
            try {
                int val = Integer.parseInt(SC.nextLine().trim());
                if (val >= min && val <= max) return val;
                System.out.printf("Please enter a number in [%d, %d].%n", min, max);
            } catch (NumberFormatException e) {
                System.out.println("Invalid integer! Try again.");
            }
        }
    }

    public static String getNonEmptyString(String msg) {
        while (true) {
            System.out.print(msg);
            String s = SC.nextLine().trim();
            if (!s.isEmpty()) return s;
            System.out.println("Input cannot be empty!");
        }
    }

    public static String getRegexString(String msg, String regex, String err) {
        Pattern p = Pattern.compile(regex);
        while (true) {
            String s = getNonEmptyString(msg);
            if (p.matcher(s).matches()) return s;
            System.out.println(err);
        }
    }

    public static void main(String[] args) {
        System.out.println("InputValidator ready: EMAIL_REGEX = ^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");
    }
}`,
                },
                {
                  id: 'lab-1-1-checklist',
                  type: 'checklist',
                  title: 'Checklist Kiến trúc sạch trước khi Review LOC',
                  titleEn: 'Clean Architecture Checklist Before LOC Review',
                  items: [
                    {
                      id: 'chk-lab-1',
                      text: '100% hàm nhập dùng `sc.nextLine().trim()` + `parse` (tuyệt đối không trộn `nextInt()` với `nextLine()`).',
                      textEn: '100% of input helpers use `sc.nextLine().trim()` + `parse` (never mix `nextInt()` with `nextLine()`).',
                    },
                    {
                      id: 'chk-lab-2',
                      text: 'Không nuốt ngoại lệ (`catch (Exception e) {}` rỗng); luôn thông báo lỗi rõ ràng hoặc log ra.',
                      textEn: 'Never swallow exceptions with empty `catch (Exception e) {}`; always inform the user or log clearly.',
                    },
                    {
                      id: 'chk-lab-3',
                      text: 'Không hardcode chuỗi dài hay trùng lặp logic kiểm tra ở nhiều file; tái sử dụng `InputValidator`.',
                      textEn: 'No duplicated validation loops across files; reuse `InputValidator` methods everywhere.',
                    },
                  ],
                },
                {
                  id: 'lab-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh LAB-1.1: Validation & Exception',
                  titleEn: 'Quick Check LAB-1.1: Validation & Exceptions',
                  questions: [
                    {
                      id: 'q-lab-1-1-a',
                      prompt: 'Tại sao `InputValidator.getInt` đọc bằng `SC.nextLine().trim()` rồi mới gọi `Integer.parseInt(...)` thay vì gọi `SC.nextInt()`?',
                      promptEn: 'Why does `InputValidator.getInt` read via `SC.nextLine().trim()` and `Integer.parseInt(...)` instead of `SC.nextInt()`?',
                      options: [
                        'Vì `nextInt()` không đọc được số âm',
                        'Để tiêu thụ luôn ký tự xuống dòng `\\n`, tránh lỗi trôi lệnh ở lần `nextLine()` kế tiếp',
                        'Vì `nextInt()` chậm hơn 100 lần',
                        'Để tự động chuyển số thành chữ',
                      ],
                      optionsEn: [
                        'Because `nextInt()` cannot read negative numbers',
                        'To consume the trailing newline `\\n` and prevent skipping the next `nextLine()` call',
                        'Because `nextInt()` is 100x slower',
                        'To convert numbers to words automatically',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Nguyên tắc Tách lớp MVC/BO trong LAB211": `nextInt()` để lại ký tự `\\n` trong bộ đệm, làm lệnh `nextLine()` tiếp theo đọc phải chuỗi rỗng.',
                      explanationEn:
                        'See "MVC/BO Layered Architecture Principles": `nextInt()` leaves `\\n` in the buffer, causing the subsequent `nextLine()` to read an empty string.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-lab-2',
          number: 2,
          title: 'Chương 2: Mẫu CRUD lớn, Comparator Đa tiêu chí & Đọc/Ghi File bền vững',
          titleEn: 'Chapter 2: Large CRUD Patterns, Multi-Criteria Comparator & Safe File I/O',
          description:
            'Xây dựng khung bài Lab Quản lý Candidate / Worker / Fruit Shop với sắp xếp nhiều tiêu chí (`Comparator.comparing().thenComparing()`) và lưu/nạp dữ liệu qua `try-with-resources`.',
          descriptionEn:
            'Build Candidate / Worker / Fruit Shop CRUD managers with multi-criteria sorting (`Comparator.comparing().thenComparing()`) and safe `try-with-resources` file persistence.',
          lessons: [
            {
              id: 'les-lab-2-1',
              code: 'LAB-2.1',
              codeEn: 'LAB-2.1',
              title: 'Quản lý CRUD, Comparator Đa tiêu chí & File I/O (try-with-resources)',
              titleEn: 'CRUD Manager, Multi-Criteria Comparator & File I/O (try-with-resources)',
              summary:
                'Chạy thử CandidateManagerDemo.java minh họa sắp xếp đa tiêu chí bằng Java 8+ Comparator và lưu file an toàn.',
              summaryEn:
                'Run CandidateManagerDemo.java demonstrating Java 8+ multi-criteria Comparator sorting and safe file I/O.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'lab-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'CandidateManagerDemo.java',
                  description: 'Quản lý danh sách Candidate với Comparator đa tiêu chí (Type tăng dần, Name tăng dần) và mẫu File I/O `try-with-resources`.',
                  descriptionEn: 'Candidate manager with multi-criteria Comparator (Type asc, Name asc) and `try-with-resources` File I/O.',
                  language: 'java',
                  code: `import java.io.*;
import java.util.*;

class Candidate {
    private String id;
    private String fullName;
    private int type; // 0: Experience, 1: Fresher, 2: Intern

    public Candidate(String id, String fullName, int type) {
        this.id = id;
        this.fullName = fullName;
        this.type = type;
    }

    public String getId() { return id; }
    public String getFullName() { return fullName; }
    public int getType() { return type; }

    @Override
    public String toString() {
        return String.format("%-5s | %-20s | Type %d", id, fullName, type);
    }
}

public class CandidateManagerDemo {
    public static void saveToFile(List<Candidate> list, String path) throws IOException {
        try (BufferedWriter bw = new BufferedWriter(new FileWriter(path))) {
            for (Candidate c : list) {
                bw.write(c.getId() + "," + c.getFullName() + "," + c.getType());
                bw.newLine();
            }
        }
    }

    public static void main(String[] args) {
        List<Candidate> list = new ArrayList<>(Arrays.asList(
            new Candidate("C02", "Tran Binh", 2),
            new Candidate("C01", "Nguyen An", 0),
            new Candidate("C03", "Le Chi", 0)
        ));

        list.sort(Comparator.comparingInt(Candidate::getType)
                            .thenComparing(Candidate::getFullName));

        for (Candidate c : list) {
            System.out.println(c);
        }
    }
}`,
                },
                {
                  id: 'lab-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh LAB-2.1: Comparator & File I/O',
                  titleEn: 'Quick Check LAB-2.1: Comparator & File I/O',
                  questions: [
                    {
                      id: 'q-lab-2-1-a',
                      prompt: 'Lợi ích chính của `try (BufferedWriter bw = new BufferedWriter(...))` (try-with-resources) là gì?',
                      promptEn: 'What is the main advantage of `try (BufferedWriter bw = new BufferedWriter(...))` (try-with-resources)?',
                      options: [
                        'Tự động đóng luồng (`close()`) ngay cả khi xảy ra ngoại lệ, tránh rò rỉ tài nguyên (resource leak)',
                        'Tự động dịch nội dung file sang tiếng Anh',
                        'Bỏ qua mọi IOException mà không cần xử lý',
                        'Tăng dung lượng RAM cấp phát cho JVM',
                      ],
                      optionsEn: [
                        'Automatically closes the stream even if an exception occurs, preventing resource leaks',
                        'Automatically translates file contents to English',
                        'Ignores all IOExceptions without handling',
                        'Increases JVM heap allocation',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem `CandidateManagerDemo.java`: `try-with-resources` đảm bảo mọi đối tượng cài đặt `AutoCloseable` như `BufferedWriter`/`BufferedReader` đều được đóng an toàn sau khối `try`.',
                      explanationEn:
                        'See `CandidateManagerDemo.java`: `try-with-resources` guarantees that any `AutoCloseable` resource like `BufferedWriter`/`BufferedReader` is closed safely after the `try` block.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-lab-3',
          number: 3,
          title: 'Chương 3: Săn lỗi kinh điển (Bug Hunt) & Chiến lược đạt LOC nhanh',
          titleEn: 'Chapter 3: Classic LAB211 Bug Hunt & Fast LOC Pass Strategy',
          description:
            'Nhận diện các lỗi mất điểm phổ biến khi giảng viên chấm bài trực tiếp (sửa ID trùng, xóa phần tử trong `for-each`, quên kiểm tra danh sách rỗng) để bảo toàn điểm LOC.',
          descriptionEn:
            'Spot common live-grading bugs (duplicate ID checks, `ConcurrentModificationException` in `for-each`, missing empty-list guards) to protect your LOC score.',
          lessons: [
            {
              id: 'les-lab-3-1',
              code: 'LAB-3.1',
              codeEn: 'LAB-3.1',
              title: 'Săn lỗi `ConcurrentModificationException`, Trùng ID & Kiểm tra biên',
              titleEn: 'Hunting `ConcurrentModificationException`, Duplicate IDs & Boundary Guards',
              summary:
                'Thực hành Bug Hunt trên đoạn code Java lỗi và ghi nhớ nguyên tắc kiểm tra biên trước khi bảo vệ bài Lab.',
              summaryEn:
                'Practice Bug Hunt on a buggy Java snippet and review boundary-check rules before your live Lab defense.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'lab-3-1-bughunt',
                  type: 'bug_hunt',
                  title: 'Bug Hunt: Tìm 3 lỗi chết người trong hàm xóa & cập nhật Worker',
                  titleEn: 'Bug Hunt: Find 3 Fatal Bugs in Worker Delete & Update',
                  description:
                    'Đoạn code dưới đây thường khiến sinh viên rớt bài Lab ngay khi giảng viên test thử case xóa hoặc sửa.',
                  descriptionEn:
                    'The snippet below frequently causes students to fail live Lab grading when the instructor tests delete or update.',
                  buggyCode: `public void deleteWorker(List<Worker> list, String id) {
    for (Worker w : list) {
        if (w.getId() == id) {
            list.remove(w);
        }
    }
}`,
                  bugs: [
                    {
                      id: 'bug-lab-1',
                      lineHint: 'Dòng 3: `w.getId() == id`',
                      lineHintEn: 'Line 3: `w.getId() == id`',
                      issue: 'So sánh String bằng `==` kiểm tra địa chỉ tham chiếu thay vì nội dung chuỗi, luôn trả về `false` với input từ `Scanner`.',
                      issueEn: 'Comparing Strings with `==` checks reference identity instead of content, returning `false` for `Scanner` input.',
                      fix: 'Dùng `w.getId().equalsIgnoreCase(id)` (sau khi kiểm tra `id != null`).',
                      fixEn: 'Use `w.getId().equalsIgnoreCase(id)` (after null check).',
                    },
                    {
                      id: 'bug-lab-2',
                      lineHint: 'Dòng 2–4: `for (Worker w : list) { list.remove(w); }`',
                      lineHintEn: 'Lines 2–4: `for (Worker w : list) { list.remove(w); }`',
                      issue: 'Xóa phần tử trực tiếp trong vòng `for-each` sẽ ném `ConcurrentModificationException` nếu tiếp tục lặp.',
                      issueEn: 'Calling `list.remove(w)` inside a `for-each` loop throws `ConcurrentModificationException` on the next iteration.',
                      fix: 'Dùng `list.removeIf(w -> w.getId().equalsIgnoreCase(id))` hoặc dùng `Iterator<Worker>` với `it.remove()`.',
                      fixEn: 'Use `list.removeIf(w -> w.getId().equalsIgnoreCase(id))` or `Iterator<Worker>` with `it.remove()`.',
                    },
                    {
                      id: 'bug-lab-3',
                      lineHint: 'Thiếu kiểm tra danh sách rỗng & kết quả không tìm thấy',
                      lineHintEn: 'Missing empty-list & not-found feedback',
                      issue: 'Nếu `list.isEmpty()` hoặc `id` không tồn tại, hàm im lặng thoát mà không báo cho người dùng.',
                      issueEn: 'If `list.isEmpty()` or `id` is not found, the method exits silently without user feedback.',
                      fix: 'Trả về `boolean` để View in thông báo `"Deleted successfully"` hoặc `"ID not found"`.',
                      fixEn: 'Return a `boolean` so the View can print `"Deleted successfully"` or `"ID not found"`.',
                    },
                  ],
                },
                {
                  id: 'lab-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh LAB-3.1: Xử lý lỗi khi chấm bài',
                  titleEn: 'Quick Check LAB-3.1: Live Grading Pitfalls',
                  questions: [
                    {
                      id: 'q-lab-3-1-a',
                      prompt: 'Cách nào an toàn nhất để xóa tất cả phần tử thỏa mãn điều kiện trong `ArrayList` mà không bị `ConcurrentModificationException`?',
                      promptEn: 'What is the safest way to remove matching elements from an `ArrayList` without `ConcurrentModificationException`?',
                      options: [
                        'Dùng `for (Worker w : list)` và gọi `list.remove(w)`',
                        'Dùng `list.removeIf(...)` hoặc `Iterator.remove()`',
                        'Dùng `list.clear()`',
                        'Ép kiểu sang `Object` trước khi xóa',
                      ],
                      optionsEn: [
                        'Use `for (Worker w : list)` and call `list.remove(w)`',
                        'Use `list.removeIf(...)` or `Iterator.remove()`',
                        'Call `list.clear()`',
                        'Cast elements to `Object` before removing',
                      ],
                      correctIndex: 1,
                      explanation:
                        'Xem mục "Bug Hunt: Tìm 3 lỗi chết người trong hàm xóa & cập nhật Worker": `list.removeIf(...)` hoặc `Iterator.remove()` cập nhật biến đếm sửa đổi nội bộ an toàn.',
                      explanationEn:
                        'See "Bug Hunt: Find 3 Fatal Bugs in Worker Delete & Update": `list.removeIf(...)` or `Iterator.remove()` safely updates the internal modification count.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
