import type { Semester } from '../../types/curriculum';

export const ky2Semester: Semester = {
  id: 'sem-2',
  number: 2,
  name: 'Kỳ 2 (Semester 2)',
  nameEn: 'Semester 2 (Kỳ 2)',
  status: 'break',
  termLabel: 'Đang nghỉ chuyển kỳ • Nền tảng Lập trình OOP, Web, Mạng, Hệ điều hành & Toán Rời rạc',
  termLabelEn: 'Transition Break • OOP Java, Web Design, Networking, OS & Discrete Math',
  subjects: [
    // =========================================================================
    // 1. WED201c — Web Design & Development
    // =========================================================================
    {
      id: 'sub-wed201c',
      code: 'WED201c',
      name: 'Thiết kế & Phát triển Web (Web Design & Frontend)',
      nameEn: 'Web Design & Frontend Development (Thiết kế & Phát triển Web)',
      credits: 3,
      accentTag: 'PE thực chiến',
      accentTagEn: 'Practical Exam Ready',
      description:
        'HTML5 ngữ nghĩa & DOM, CSS3 Box Model / Flexbox / Grid & chữa cháy 30 phút, Bootstrap Grid, JS DOM Validation và luật sinh tử thi PE WED201c.',
      descriptionEn:
        'Semantic HTML5 & DOM, CSS3 Box Model / Flexbox / Grid & 30-min CSS rescue, Bootstrap Grid, JS DOM Validation, and WED201c PE survival rules.',
      chapters: [
        {
          id: 'ch-wed-1',
          number: 1,
          title: 'Bộ khung HTML5 Ngữ nghĩa (Semantic), Biểu mẫu (Forms) & Cây DOM',
          titleEn: 'Semantic HTML5 Structure, Forms & DOM Tree (HTML5 Ngữ nghĩa & DOM)',
          description:
            'Trích xuất từ Giáo trình Web Development Volume 2: cấu trúc chuẩn HTML5, thẻ ngữ nghĩa, form validation và phân cấp cây DOM.',
          descriptionEn:
            'Extracted from Web Development Volume 2: standard HTML5 boilerplate, semantic tags, form controls, and DOM tree hierarchy.',
          lessons: [
            {
              id: 'les-wed-1-1',
              code: 'WED-1.1',
              title: 'HTML5 Ngữ nghĩa (Semantic Tags), Biểu mẫu (Forms) & Cây DOM',
              titleEn: 'Semantic HTML5, Forms & DOM Tree (HTML5 Ngữ nghĩa & DOM)',
              summary:
                'Nắm vững cấu trúc tài liệu HTML5 (`<!doctype html>`, `<meta viewport>`), các thẻ ngữ nghĩa (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), thẻ biểu mẫu và cách trình duyệt dựng cây DOM.',
              summaryEn:
                'Master HTML5 document boilerplate (`<!doctype html>`, `<meta viewport>`), semantic elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), form inputs, and DOM tree construction.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'wed-1-1-prose',
                  type: 'prose',
                  heading: '1. Kiến trúc HTML5 Ngữ nghĩa & Vai trò của Bộ ba Web',
                  headingEn: '1. Semantic HTML5 Architecture & The Web Trio',
                  body: 'Theo *Giáo trình Web Development Volume 2*, một trang web chuẩn tách biệt 3 lớp: **HTML** mô tả cấu trúc và ngữ nghĩa nội dung (không phải ngôn ngữ lập trình), **CSS** quy định trình bày (layout, màu sắc, typography), và **JavaScript** xử lý hành vi tương tác qua cây **DOM (Document Object Model)**. Việc dùng thẻ ngữ nghĩa như `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` giúp trình duyệt, công cụ tìm kiếm (SEO) và trình đọc màn hình (Accessibility) hiểu chính xác vai trò từng khối thay vì lạm dụng `<div>`.',
                  bodyEn:
                    'Per *Web Development Volume 2*, a standard webpage separates 3 layers: **HTML** defines content structure and semantics (not a programming language), **CSS** handles presentation (layout, color, typography), and **JavaScript** adds behavior via the **DOM (Document Object Model)**. Using semantic elements like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` helps browsers, search engines (SEO), and screen readers understand each region instead of overusing generic `<div>` tags.',
                },
                {
                  id: 'wed-1-1-callout',
                  type: 'callout',
                  tone: 'rules',
                  title: 'Nguyên tắc Vàng HTML5 trong Giáo trình Volume 2 (Golden Rules)',
                  titleEn: 'HTML5 Golden Rules from Volume 2 (Nguyên tắc Vàng)',
                  items: [
                    'Luôn khai báo `<!doctype html>` ở dòng đầu tiên để kích hoạt Standards Mode (tránh Quirks Mode làm lệch Box Model).',
                    'Bắt buộc có `<meta name="viewport" content="width=device-width, initial-scale=1.0">` trong `<head>` để responsive hoạt động trên mobile.',
                    'Mỗi trang chỉ nên có một thẻ `<h1>` đại diện tiêu đề chính; không dùng nhiều `<h1>` chỉ để phóng to chữ.',
                    'Mọi thẻ `<img>` phải có thuộc tính `alt` mô tả ảnh; mọi `<input>` trong `<form>` cần gắn `<label for="...">` tương ứng.',
                  ],
                  itemsEn: [
                    'Always declare `<!doctype html>` on line 1 to trigger Standards Mode (preventing Quirks Mode Box Model bugs).',
                    'Include `<meta name="viewport" content="width=device-width, initial-scale=1.0">` inside `<head>` for mobile responsiveness.',
                    'Use a single `<h1>` per page for the main title; never abuse `<h1>` just for larger font size.',
                    'Every `<img>` must have a descriptive `alt` attribute; every form `<input>` should pair with a `<label for="...">`.',
                  ],
                },
                {
                  id: 'wed-1-1-table',
                  type: 'table',
                  heading: '2. Bảng tra cứu Thẻ HTML5 Ngữ nghĩa & Biểu mẫu (Forms)',
                  headingEn: '2. Semantic HTML5 & Form Elements Reference',
                  headers: ['Thẻ HTML5', 'Vai trò ngữ nghĩa', 'Ví dụ ngữ cảnh dùng'],
                  headersEn: ['HTML5 Tag', 'Semantic Role', 'Typical Use Case'],
                  rows: [
                    ['<header> / <nav>', 'Đầu trang và thanh điều hướng liên kết', 'Logo + menu điều hướng chính của site'],
                    ['<main> / <section>', 'Nội dung chính duy nhất & từng phân vùng chủ đề', 'Khối giới thiệu sản phẩm, danh sách dịch vụ'],
                    ['<article> / <aside>', 'Nội dung độc lập & thanh bên bổ trợ', 'Thẻ bài viết/homestay & sidebar giỏ đặt phòng'],
                    ['<form> / <label> / <input>', 'Thu thập & xác thực dữ liệu người dùng', 'Form đăng ký tour (`required`, `type="email"`)'],
                    ['<footer>', 'Chân trang chứa bản quyền & liên hệ', 'Thông tin liên hệ, địa chỉ campus FPTU'],
                  ],
                  rowsEn: [
                    ['<header> / <nav>', 'Page header and primary navigation links', 'Site logo + top navigation bar'],
                    ['<main> / <section>', 'Unique main content & thematic sections', 'Featured products, service showcase'],
                    ['<article> / <aside>', 'Self-contained item & complementary sidebar', 'Blog/homestay card & booking cart sidebar'],
                    ['<form> / <label> / <input>', 'Collect and validate user input', 'Tour booking form (`required`, `type="email"`)'],
                    ['<footer>', 'Page footer with copyright & contact info', 'Contact details, FPTU campus address'],
                  ],
                },
                {
                  id: 'wed-1-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'semantic_form_dom.html',
                  language: 'html',
                  livePreview: true,
                  description: 'Chỉnh sửa trực tiếp HTML5 Semantic + Form Validation và xem kết quả Live Preview.',
                  descriptionEn: 'Edit Semantic HTML5 + Form Validation and inspect the Live Preview.',
                  code: `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: Arial, sans-serif; margin: 0; background: #f1f7fa; color: #1e293b; }
    header { background: #2b79b2; color: #fff; padding: 14px 20px; }
    main { max-width: 680px; margin: 16px auto; background: #fff; padding: 18px; border-radius: 8px; }
    label { display: block; margin-top: 10px; font-weight: bold; font-size: 14px; }
    input, button { width: 100%; box-sizing: border-box; padding: 8px 10px; margin-top: 4px; }
    button { margin-top: 14px; background: #16a34a; color: #fff; border: 0; border-radius: 6px; cursor: pointer; }
  </style>
</head>
<body>
  <header>
    <h1 style="margin:0;font-size:20px;">StayNest — Semantic HTML5 Demo</h1>
  </header>
  <main>
    <section>
      <h2 style="margin-top:0;">Đăng ký đặt phòng (Booking Form)</h2>
      <form onsubmit="event.preventDefault(); document.getElementById('msg').textContent='Đã gửi form hợp lệ cho: ' + document.getElementById('fullname').value;">
        <label for="fullname">Họ và tên (Full Name):</label>
        <input id="fullname" type="text" placeholder="Nguyễn Văn A" required>
        <label for="email">Email liên hệ:</label>
        <input id="email" type="email" placeholder="sv@fpt.edu.vn" required>
        <button type="submit">Xác nhận đặt phòng</button>
      </form>
      <p id="msg" style="color:#15803d;font-weight:bold;"></p>
    </section>
  </main>
</body>
</html>`,
                },
                {
                  id: 'wed-1-1-compare',
                  type: 'comparison',
                  heading: '3. So sánh: HTML "Div Soup" vs. HTML5 Ngữ nghĩa chuẩn',
                  headingEn: '3. Comparison: "Div Soup" HTML vs. Semantic HTML5',
                  leftTitle: 'Cách viết cũ / Dễ mất điểm (Wrong)',
                  leftTitleEn: 'Legacy "Div Soup" (Wrong)',
                  leftVariant: 'wrong',
                  leftCode: `<div id="top"><h1>Logo</h1></div>\n<div id="mid">\n  <h1>Tiêu đề bài</h1>\n  <img src="room.jpg">\n</div>`,
                  leftPoints: [
                    'Dùng lặp lại nhiều thẻ `<h1>` sai phân cấp tiêu đề.',
                    'Thiếu `<!doctype html>` và `<meta viewport>`.',
                    'Thẻ `<img>` thiếu thuộc tính `alt` hỗ trợ truy cập.',
                  ],
                  leftPointsEn: [
                    'Multiple `<h1>` tags break heading hierarchy.',
                    'Missing `<!doctype html>` and `<meta viewport>`.',
                    '`<img>` lacks descriptive `alt` attribute.',
                  ],
                  rightTitle: 'HTML5 Ngữ nghĩa chuẩn (Right)',
                  rightTitleEn: 'Clean Semantic HTML5 (Right)',
                  rightVariant: 'right',
                  rightCode: `<header><p class="brand">Logo</p></header>\n<main>\n  <h1>Tiêu đề bài</h1>\n  <img src="room.jpg" alt="Phòng đơn">\n</main>`,
                  rightPoints: [
                    'Chỉ có 1 `<h1>` duy nhất trong `<main>`.',
                    'Phân vùng rõ `<header>`, `<main>`, `<footer>`.',
                    'Đầy đủ `alt`, `label` và `<meta viewport>`.',
                  ],
                  rightPointsEn: [
                    'Single `<h1>` inside `<main>`.',
                    'Clear `<header>`, `<main>`, `<footer>` landmarks.',
                    'Complete `alt`, `label`, and `<meta viewport>`.',
                  ],
                },
                {
                  id: 'wed-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh WED-1.1 (HTML5 & DOM)',
                  titleEn: 'Quick Check WED-1.1 (HTML5 & DOM)',
                  questions: [
                    {
                      id: 'wed-1-1-q1',
                      prompt: 'Vì sao mục "Nguyên tắc Vàng HTML5" yêu cầu luôn đặt `<!doctype html>` ở dòng đầu tiên?',
                      promptEn: 'Why do the HTML5 Golden Rules require `<!doctype html>` on the very first line?',
                      options: [
                        'Để trình duyệt chạy ở Standards Mode, tránh lỗi Box Model của Quirks Mode',
                        'Để tự động tải thư viện Bootstrap 3',
                        'Để biến HTML thành ngôn ngữ lập trình',
                        'Để trình duyệt bỏ qua thẻ <head>',
                      ],
                      optionsEn: [
                        'To force Standards Mode and avoid Quirks Mode Box Model bugs',
                        'To automatically load Bootstrap 3',
                        'To turn HTML into a programming language',
                        'To skip parsing the <head> element',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục Callout "Nguyên tắc Vàng HTML5": `<!doctype html>` kích hoạt Standards Mode giúp trình duyệt tính toán kích thước Box Model chính xác.',
                      explanationEn:
                        'See the "HTML5 Golden Rules" callout: `<!doctype html>` enables Standards Mode so browsers compute Box Model dimensions consistently.',
                    },
                    {
                      id: 'wed-1-1-q2',
                      prompt: 'Thẻ nào phù hợp nhất để bọc nội dung độc lập như một thẻ homestay hoặc bài viết blog?',
                      promptEn: 'Which tag is best suited to wrap a self-contained homestay card or blog post?',
                      options: ['<article>', '<head>', '<meta>', '<br>'],
                      optionsEn: ['<article>', '<head>', '<meta>', '<br>'],
                      correctIndex: 0,
                      explanation:
                        'Xem bảng "2. Bảng tra cứu Thẻ HTML5 Ngữ nghĩa": `<article>` biểu thị một khối nội dung độc lập có thể phân phối riêng.',
                      explanationEn:
                        'See Table "2. Semantic HTML5 Reference": `<article>` represents a self-contained composition.',
                    },
                  ],
                },
                {
                  id: 'wed-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc HTML5 & Giáo trình Web Development (Documents\\Study)',
                  titleEn: 'Original HTML5 & Web Development Textbook (Documents\\Study)',
                  description: 'Mở trực tiếp giáo trình Volume 2 và file đề mẫu `index.html`.',
                  descriptionEn: 'Open Web Development Volume 2 and starter `index.html`.',
                  files: [
                    {
                      id: 'wed-vol2-docx',
                      label: 'Giáo trình Web Development Volume 2 (DOCX)',
                      labelEn: 'Web Development Volume 2 Textbook (DOCX)',
                      relativePath: 'HTML.CSS,JS/Giao_trinh_Web_Development_Chi_Tiet_Volume_2_Truc_Quan.docx',
                      ext: 'docx',
                    },
                    {
                      id: 'wed-html-docx',
                      label: 'Tổng hợp HTML5 cơ bản (`html.docx`)',
                      labelEn: 'HTML5 Summary (`html.docx`)',
                      relativePath: 'Kỳ 2/(WED)/html.docx',
                      ext: 'docx',
                    },
                    {
                      id: 'wed-starter-html',
                      label: 'Starter `Resource/index.html` (Đề mẫu StayNest)',
                      labelEn: 'Starter `Resource/index.html` (StayNest PE)',
                      relativePath: 'Kỳ 2/(WED)/material_0/Resource/index.html',
                      ext: 'code',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-wed-2',
          number: 2,
          title: 'CSS3 Box Model, Flexbox, CSS Grid & Cẩm nang Chữa cháy CSS 30 Phút',
          titleEn: 'CSS3 Box Model, Flexbox, Grid & 30-Min CSS Rescue (Cẩm nang CSS 30 Phút)',
          description:
            'Trích xuất từ `04-BANG-CLASS-KHONG-BOOTSTRAP.md`, `06-TRA-CUU-THUOC-TINH-CSS.md` và `07-CHUA-CHAY-CSS-30-PHUT.md`.',
          descriptionEn:
            'Extracted from `04-BANG-CLASS-KHONG-BOOTSTRAP.md`, `06-TRA-CUU-THUOC-TINH-CSS.md`, and `07-CHUA-CHAY-CSS-30-PHUT.md`.',
          lessons: [
            {
              id: 'les-wed-2-1',
              code: 'WED-2.1',
              title: 'Box Model, Flexbox vs. Grid & Kế hoạch Chữa cháy CSS 30 Phút',
              titleEn: 'Box Model, Flexbox vs. Grid & 30-Min CSS Rescue Plan',
              summary:
                'Phân biệt `margin` / `padding` / `gap`, dùng `box-sizing: border-box`, `object-fit: cover` chống méo ảnh, `nth-of-type()` khi cấm sửa HTML và quy trình 30 phút dựng trang theo ảnh mẫu.',
              summaryEn:
                'Master `margin` / `padding` / `gap`, `box-sizing: border-box`, `object-fit: cover`, `nth-of-type()` selectors when HTML is locked, and the 30-minute layout rescue plan.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'wed-2-1-prose',
                  type: 'prose',
                  heading: '1. Nguyên tắc Vàng Box Model & Selector khi không được sửa HTML',
                  headingEn: '1. Box Model Fundamentals & Structural Selectors',
                  body: 'Theo tài liệu `06-TRA-CUU-THUOC-TINH-CSS.md` và `07-CHUA-CHAY-CSS-30-PHUT.md`, mọi file CSS thực chiến nên mở đầu bằng `* { box-sizing: border-box; }` để `width` bao gồm cả `padding` và `border`, tránh tràn ngang. Phân biệt rõ: **`margin`** là khoảng cách bên ngoài box, **`padding`** là khoảng cách bên trong box, còn **`gap`** là khoảng cách giữa các phần tử con trong Flexbox/Grid. Khi đề PE không cho sửa `index.html`, ta chọn các khối theo cấu trúc `body > div:nth-of-type(1)` (Banner), `nth-of-type(2)` (Nội dung chính), `nth-of-type(3)` (Reviews), `nth-of-type(4)` (Footer) — lưu ý `nth-of-type()` chỉ đếm thẻ `div`, không đếm `<nav>`.',
                  bodyEn:
                    'Per `06-TRA-CUU-THUOC-TINH-CSS.md` and `07-CHUA-CHAY-CSS-30-PHUT.md`, start every stylesheet with `* { box-sizing: border-box; }` so `width` includes `padding` and `border`, preventing horizontal overflow. Distinguish: **`margin`** (outer space), **`padding`** (inner space), and **`gap`** (space between Flex/Grid children). When the PE forbids editing `index.html`, target sections structurally with `body > div:nth-of-type(1)`..`(4)` (`nth-of-type()` ignores `<nav>`).',
                },
                {
                  id: 'wed-2-1-table',
                  type: 'table',
                  heading: '2. Bảng tra cứu Thuộc tính CSS & Class PE nhanh (`04` & `06`)',
                  headingEn: '2. CSS Property & PE Utility Lookup Table (`04` & `06`)',
                  headers: ['Mục tiêu giao diện', 'Thuộc tính CSS chuẩn', 'Class kit không Bootstrap (`04`)'],
                  headersEn: ['Layout Goal', 'Standard CSS Property', 'Non-Bootstrap Kit Class (`04`)'],
                  rows: [
                    ['Bật Flexbox & xếp đều', 'display: flex; flex: 1 1 0;', 'd-flex, flex-1'],
                    ['Căn giữa dọc & ngang', 'align-items: center; justify-content: center;', 'items-center, justify-center'],
                    ['Hai đầu trái–phải & khoảng cách', 'justify-content: space-between; gap: 20px;', 'justify-between, gap-20'],
                    ['Chia cột tỷ lệ 2fr / 1fr', 'display: grid; grid-template-columns: 2fr 1fr;', 'd-flex + basis-66 / basis-33'],
                    ['Ảnh co theo khung không méo', 'width: 100%; height: 220px; object-fit: cover;', 'img-responsive'],
                    ['Căn giữa khối có max-width', 'max-width: 1200px; margin: 0 auto;', 'box-center / mx-auto'],
                  ],
                  rowsEn: [
                    ['Enable Flexbox & equal width', 'display: flex; flex: 1 1 0;', 'd-flex, flex-1'],
                    ['Center vertically & horizontally', 'align-items: center; justify-content: center;', 'items-center, justify-center'],
                    ['Space between & gap', 'justify-content: space-between; gap: 20px;', 'justify-between, gap-20'],
                    ['2fr / 1fr column split', 'display: grid; grid-template-columns: 2fr 1fr;', 'd-flex + basis-66 / basis-33'],
                    ['Responsive image without distortion', 'width: 100%; height: 220px; object-fit: cover;', 'img-responsive'],
                    ['Center block with max-width', 'max-width: 1200px; margin: 0 auto;', 'box-center / mx-auto'],
                  ],
                },
                {
                  id: 'wed-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'responsive_grid_rescue.html',
                  language: 'html',
                  livePreview: true,
                  description: 'Thử nghiệm CSS Grid 2fr/1fr, Flexbox căn giữa và Media Query responsive.',
                  descriptionEn: 'Experiment with CSS Grid 2fr/1fr, Flexbox alignment, and responsive Media Query.',
                  code: `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; background: #f1f7fa; color: #333; }
    .banner { background: #2b79b2; color: #fff; padding: 20px; text-align: center; }
    .layout { max-width: 960px; margin: 16px auto; padding: 0 12px; display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }
    .card-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
    .card, .sidebar { background: #fff; padding: 14px; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .price { color: #15803d; font-weight: bold; }
    @media (max-width: 640px) {
      .layout, .card-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="banner">
    <h2 style="margin:0;">Find Your Perfect Homestay</h2>
  </div>
  <div class="layout">
    <div class="card-grid">
      <div class="card"><strong>Da Lat Pine Villa</strong><p class="price">1,200,000đ / đêm</p></div>
      <div class="card"><strong>Hoi An River House</strong><p class="price">950,000đ / đêm</p></div>
    </div>
    <aside class="sidebar">
      <strong>Booking Cart</strong>
      <p style="font-size:13px;color:#475569;">2 phòng đã chọn • Free Wi-Fi</p>
    </aside>
  </div>
</body>
</html>`,
                },
                {
                  id: 'wed-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh WED-2.1 (CSS3 & Chữa cháy 30 phút)',
                  titleEn: 'Quick Check WED-2.1 (CSS3 & 30-Min Rescue)',
                  questions: [
                    {
                      id: 'wed-2-1-q1',
                      prompt: 'Khi muốn căn giữa một khối `.container` có `max-width: 1200px` theo chiều ngang, ta dùng thuộc tính nào?',
                      promptEn: 'Which property centers a `.container` block with `max-width: 1200px` horizontally?',
                      options: ['margin: 0 auto;', 'text-align: center;', 'padding: 0 auto;', 'float: center;'],
                      optionsEn: ['margin: 0 auto;', 'text-align: center;', 'padding: 0 auto;', 'float: center;'],
                      correctIndex: 0,
                      explanation:
                        'Xem bảng "2. Bảng tra cứu Thuộc tính CSS": `margin: 0 auto;` căn giữa cả khối có chiều rộng xác định (`text-align` chỉ căn chữ bên trong).',
                      explanationEn:
                        'See Table "2. CSS Property Lookup": `margin: 0 auto;` centers a block with a defined width (`text-align` only aligns inline text).',
                    },
                    {
                      id: 'wed-2-1-q2',
                      prompt: 'Thuộc tính nào giữ cho ảnh lấp đầy khung cố định `width: 100%; height: 220px;` mà không bị kéo giãn méo hình?',
                      promptEn: 'Which CSS property fills a fixed `width: 100%; height: 220px;` box without distorting the image?',
                      options: ['object-fit: cover;', 'overflow: scroll;', 'box-sizing: content-box;', 'display: inline;'],
                      optionsEn: ['object-fit: cover;', 'overflow: scroll;', 'box-sizing: content-box;', 'display: inline;'],
                      correctIndex: 0,
                      explanation:
                        'Xem bảng tra cứu mục "Ảnh co theo khung không méo": `object-fit: cover;` cắt gọn phần thừa theo tỷ lệ gốc để ảnh không bị méo.',
                      explanationEn:
                        'See the lookup table row "Responsive image without distortion": `object-fit: cover;` preserves aspect ratio while filling the box.',
                    },
                  ],
                },
                {
                  id: 'wed-2-1-res',
                  type: 'resources',
                  title: 'Kho Bảng tra CSS & Chữa cháy 30 Phút (Documents\\Study)',
                  titleEn: 'CSS Cheat Sheets & 30-Min Rescue Docs (Documents\\Study)',
                  description: 'Mở trực tiếp bộ 4 tài liệu CSS thực chiến trong `Kỳ 2/(WED)/material_0`.',
                  descriptionEn: 'Open the 4 practical CSS cheat sheets in `Kỳ 2/(WED)/material_0`.',
                  files: [
                    {
                      id: 'wed-css-04',
                      label: '04-BANG-CLASS-KHONG-BOOTSTRAP.md',
                      labelEn: '04-BANG-CLASS-KHONG-BOOTSTRAP.md',
                      relativePath: 'Kỳ 2/(WED)/material_0/04-BANG-CLASS-KHONG-BOOTSTRAP.md',
                      ext: 'md',
                    },
                    {
                      id: 'wed-css-06',
                      label: '06-TRA-CUU-THUOC-TINH-CSS.md',
                      labelEn: '06-TRA-CUU-THUOC-TINH-CSS.md',
                      relativePath: 'Kỳ 2/(WED)/material_0/06-TRA-CUU-THUOC-TINH-CSS.md',
                      ext: 'md',
                    },
                    {
                      id: 'wed-css-07',
                      label: '07-CHUA-CHAY-CSS-30-PHUT.md',
                      labelEn: '07-CHUA-CHAY-CSS-30-PHUT.md',
                      relativePath: 'Kỳ 2/(WED)/material_0/07-CHUA-CHAY-CSS-30-PHUT.md',
                      ext: 'md',
                    },
                    {
                      id: 'wed-css-01',
                      label: '01-styleindex-KHONG-BOOTSTRAP.css',
                      labelEn: '01-styleindex-KHONG-BOOTSTRAP.css',
                      relativePath: 'Kỳ 2/(WED)/COPY_NHANH (1)/COPY_NHANH/01-styleindex-KHONG-BOOTSTRAP.css',
                      ext: 'code',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-wed-3',
          number: 3,
          title: 'Bootstrap 3/4 Grid System, JavaScript DOM Validation & Luật Sinh tử Thi PE',
          titleEn: 'Bootstrap Grid, JS DOM Validation & WED201c PE Survival Rules',
          description:
            'Trích xuất từ `00-DOC-TRUOC-KHI-COPY.md`, `05-BANG-CLASS-CO-BOOTSTRAP.md`, `03-mycode.js` và `luat_WED201c.md`.',
          descriptionEn:
            'Extracted from `00-DOC-TRUOC-KHI-COPY.md`, `05-BANG-CLASS-CO-BOOTSTRAP.md`, `03-mycode.js`, and `luat_WED201c.md`.',
          lessons: [
            {
              id: 'les-wed-3-1',
              code: 'WED-3.1',
              title: 'Bootstrap 12 Cột, JS DOM (`mycode.js`) & Checklist 0-Lỗi Thi PE WED201c',
              titleEn: 'Bootstrap 12-Col Grid, JS DOM (`mycode.js`) & Zero-Bug PE Checklist',
              summary:
                'Thứ tự nạp `bootstrap.css` trước `styleindex.css`, tiền tố `pe-` tránh xung đột, xử lý DOM `Showtable` / `ChangeImg` / `CalTotal` không `NaN`, và 6 quy tắc sống còn trước khi nộp bài.',
              summaryEn:
                'Load `bootstrap.css` before `styleindex.css`, use `pe-` helpers to avoid conflicts, write null-safe DOM JS (`Showtable`, `ChangeImg`, `CalTotal`), and verify the 6-item PE checklist.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'wed-3-1-prose',
                  type: 'prose',
                  heading: '1. Phối hợp Bootstrap + CSS PE & JavaScript An toàn (`mycode.js`)',
                  headingEn: '1. Combining Bootstrap + PE CSS & Null-Safe JS (`mycode.js`)',
                  body: 'Theo `00-DOC-TRUOC-KHI-COPY.md` và `05-BANG-CLASS-CO-BOOTSTRAP.md`, khi đề cho phép Bootstrap: luôn link `css/bootstrap.css` **TRƯỚC** `css/styleindex.css` để CSS của mình ghi đè được, và tuyệt đối không copy file `01-styleindex-KHONG-BOOTSTRAP.css` vì sẽ xung đột `.row`, `.col-*`, `.btn`, `.form-control`. Với JavaScript trong `03-mycode.js`, luôn dùng `"use strict"`, kiểm tra `if (!el) return;` (null-guard), dùng `Number.isFinite(number)` khi parse giá tiền để không ra `NaN`, và bọc sự kiện form bằng `e.preventDefault()`.',
                  bodyEn:
                    'Per `00-DOC-TRUOC-KHI-COPY.md` and `05-BANG-CLASS-CO-BOOTSTRAP.md`, when Bootstrap is allowed: link `css/bootstrap.css` **BEFORE** `css/styleindex.css` so your custom styles override defaults, and never mix `01-styleindex-KHONG-BOOTSTRAP.css` (conflicts on `.row`, `.col-*`, `.btn`, `.form-control`). In `03-mycode.js`, use `"use strict"`, null-guards (`if (!el) return;`), `Number.isFinite()` for currency parsing, and `e.preventDefault()` on forms.',
                },
                {
                  id: 'wed-3-1-table',
                  type: 'table',
                  heading: '2. Bảng Class Bootstrap 3/4/5 & Helper Tiền tố `pe-` (`05`)',
                  headingEn: '2. Bootstrap 3/4/5 & `pe-` Safe Helper Classes (`05`)',
                  headers: ['Thành phần UI', 'Class Bootstrap gốc', 'Helper `pe-` an toàn'],
                  headersEn: ['UI Component', 'Native Bootstrap Class', 'Safe `pe-` Helper'],
                  rows: [
                    ['Lưới 12 cột', 'container, row, col-sm-8, col-md-6', 'pe-layout-25-75, pe-grid-4'],
                    ['Nút & Ô nhập liệu', 'btn btn-primary, form-control', 'Không ghi đè `.btn` / `.form-control`'],
                    ['Ảnh responsive', 'img-responsive (BS3) / img-fluid (BS4/5)', 'pe-img-fluid (dùng mọi phiên bản)'],
                    ['Header / Menu / Footer', 'navbar, navbar-nav', 'pe-header-3, pe-menu-vertical, pe-footer-3'],
                  ],
                  rowsEn: [
                    ['12-col Grid', 'container, row, col-sm-8, col-md-6', 'pe-layout-25-75, pe-grid-4'],
                    ['Buttons & Inputs', 'btn btn-primary, form-control', 'Do not override `.btn` / `.form-control`'],
                    ['Responsive Images', 'img-responsive (BS3) / img-fluid (BS4/5)', 'pe-img-fluid (works on all versions)'],
                    ['Header / Menu / Footer', 'navbar, navbar-nav', 'pe-header-3, pe-menu-vertical, pe-footer-3'],
                  ],
                },
                {
                  id: 'wed-3-1-bughunt',
                  type: 'bug_hunt',
                  title: 'Săn lỗi kinh điển PE WED201c (CSS & JS)',
                  titleEn: 'Bug Hunt: Classic WED201c PE Traps (CSS & JS)',
                  description: 'Đoạn code dưới đây mắc 3 lỗi khiến bài thi PE bị mất điểm nặng hoặc 0 điểm. Hãy soi từng lỗi!',
                  descriptionEn: 'This snippet has 3 classic PE traps that cause heavy deductions or 0 points. Spot each one!',
                  buggyCode: `<!-- index.html -->
<link rel="stylesheet" href="CSS/styleindex.css">
<link rel="stylesheet" href="css/bootstrap.css">
<div style="color: red;" class="row">
  <script>
    function cal() {
      let price = Number(document.getElementById("price").value);
      document.getElementById("total").innerText = price * 2;
    }
  </script>
</div>`,
                  bugs: [
                    {
                      id: 'wed-bug-1',
                      lineHint: 'Dòng 2–3: Thứ tự link & chữ hoa/thường',
                      lineHintEn: 'Lines 2–3: Link order & casing',
                      issue: '`CSS/styleindex.css` sai chữ hoa/thường trên server Linux và đặt TRƯỚC `bootstrap.css` nên bị Bootstrap ghi đè.',
                      issueEn: '`CSS/styleindex.css` has wrong case on Linux servers and is placed BEFORE `bootstrap.css`, getting overridden.',
                      fix: 'Link `css/bootstrap.css` trước, rồi mới tới `css/styleindex.css` đúng chữ thường.',
                      fixEn: 'Link `css/bootstrap.css` first, then `css/styleindex.css` in exact lowercase.',
                    },
                    {
                      id: 'wed-bug-2',
                      lineHint: 'Dòng 4: `style="color: red;"` inline',
                      lineHintEn: 'Line 4: Inline `style="color: red;"`',
                      issue: 'Theo `luat_WED201c.md`, cấm viết `style=""` inline, `<style>` hoặc `<script>` trực tiếp trong `index.html` (dễ bị 0 điểm nếu đề cấm sửa HTML).',
                      issueEn: 'Per `luat_WED201c.md`, inline `style=""`, `<style>`, and `<script>` in `index.html` are forbidden.',
                      fix: 'Chuyển toàn bộ CSS sang `css/styleindex.css` và JS sang `js/mycode.js`.',
                      fixEn: 'Move all CSS to `css/styleindex.css` and all JS to `js/mycode.js`.',
                    },
                    {
                      id: 'wed-bug-3',
                      lineHint: 'Dòng 7: Thiếu null-guard & chống `NaN`',
                      lineHintEn: 'Line 7: Missing null-guard & `NaN` check',
                      issue: 'Nếu `#price` không tồn tại hoặc chứa ký tự `$` / dấu phẩy, `Number(...)` sẽ trả về `NaN` hoặc văng `TypeError`.',
                      issueEn: 'If `#price` is missing or contains `$`/commas, `Number(...)` yields `NaN` or throws `TypeError`.',
                      fix: 'Kiểm tra `if (!el) return;` và dùng `parseMoney()` với `Number.isFinite()`.',
                      fixEn: 'Add `if (!el) return;` and sanitize currency with `Number.isFinite()`.',
                    },
                  ],
                },
                {
                  id: 'wed-3-1-checklist',
                  type: 'checklist',
                  title: 'Checklist 6 bước 1 phút trước khi nộp bài WED201c (`00-DOC-TRUOC-KHI-COPY.md`)',
                  titleEn: '6-Point 1-Minute Pre-Submission Checklist (`00-DOC-TRUOC-KHI-COPY.md`)',
                  items: [
                    {
                      id: 'wed-chk-1',
                      text: '1. CSS nạp thành công trong tab Network (status 200, không 404 do sai hoa/thường).',
                      textEn: '1. CSS loads in DevTools Network (HTTP 200, no 404 from wrong casing).',
                    },
                    {
                      id: 'wed-chk-2',
                      text: '2. Không xuất hiện thanh cuộn ngang ngoài ý muốn ở cả 1280px và 375px.',
                      textEn: '2. Zero unintended horizontal scrollbar at both 1280px and 375px.',
                    },
                    {
                      id: 'wed-chk-3',
                      text: '3. Ảnh hiển thị đúng tỷ lệ, không méo (`object-fit: cover` / `img-responsive`).',
                      textEn: '3. Images keep aspect ratio without stretching (`object-fit: cover` / `img-responsive`).',
                    },
                    {
                      id: 'wed-chk-4',
                      text: '4. Không dùng đồng thời `01-styleindex-KHONG-BOOTSTRAP.css` và `02-styleindex-CO-BOOTSTRAP.css`.',
                      textEn: '4. Never mix `01-styleindex-KHONG-BOOTSTRAP.css` with `02-styleindex-CO-BOOTSTRAP.css`.',
                    },
                    {
                      id: 'wed-chk-5',
                      text: '5. Nút/JavaScript chạy đúng yêu cầu và Console không báo lỗi đỏ.',
                      textEn: '5. Buttons/JS features work and DevTools Console has zero errors.',
                    },
                    {
                      id: 'wed-chk-6',
                      text: '6. Nén và nộp đúng thư mục `Resource` theo tên file đề yêu cầu.',
                      textEn: '6. Package and submit the exact `Resource` folder required by the exam.',
                    },
                  ],
                },
                {
                  id: 'wed-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh WED-3.1 (Bootstrap & PE Rules)',
                  titleEn: 'Quick Check WED-3.1 (Bootstrap & PE Rules)',
                  questions: [
                    {
                      id: 'wed-3-1-q1',
                      prompt: 'Khi đề cho phép Bootstrap, thứ tự thẻ `<link>` nào là đúng?',
                      promptEn: 'When Bootstrap is permitted, which `<link>` order is correct?',
                      options: [
                        '`css/bootstrap.css` trước, `css/styleindex.css` sau',
                        '`css/styleindex.css` trước, `css/bootstrap.css` sau',
                        'Chỉ link `01-styleindex-KHONG-BOOTSTRAP.css` chung với Bootstrap',
                        'Nhúng `<style>` trực tiếp vào `index.html`',
                      ],
                      optionsEn: [
                        '`css/bootstrap.css` first, `css/styleindex.css` second',
                        '`css/styleindex.css` first, `css/bootstrap.css` second',
                        'Mix `01-styleindex-KHONG-BOOTSTRAP.css` with Bootstrap',
                        'Put `<style>` directly inside `index.html`',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 "Phối hợp Bootstrap + CSS PE": `bootstrap.css` phải đứng trước để `styleindex.css` có thể ghi đè khi cần.',
                      explanationEn:
                        'See Section 1 "Combining Bootstrap + PE CSS": `bootstrap.css` must come first so `styleindex.css` can override styles.',
                    },
                  ],
                },
                {
                  id: 'wed-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu Bootstrap, JS & Luật PE WED201c (Documents\\Study)',
                  titleEn: 'Bootstrap, JS & WED201c PE Rules (Documents\\Study)',
                  files: [
                    {
                      id: 'wed-doc-00',
                      label: '00-DOC-TRUOC-KHI-COPY.md',
                      labelEn: '00-DOC-TRUOC-KHI-COPY.md',
                      relativePath: 'Kỳ 2/(WED)/material_0/00-DOC-TRUOC-KHI-COPY.md',
                      ext: 'md',
                    },
                    {
                      id: 'wed-doc-05',
                      label: '05-BANG-CLASS-CO-BOOTSTRAP.md',
                      labelEn: '05-BANG-CLASS-CO-BOOTSTRAP.md',
                      relativePath: 'Kỳ 2/(WED)/material_0/05-BANG-CLASS-CO-BOOTSTRAP.md',
                      ext: 'md',
                    },
                    {
                      id: 'wed-js-03',
                      label: '03-mycode.js (JS mẫu không cần thư viện)',
                      labelEn: '03-mycode.js (Vanilla JS PE Templates)',
                      relativePath: 'Kỳ 2/(WED)/COPY_NHANH (1)/COPY_NHANH/03-mycode.js',
                      ext: 'code',
                    },
                    {
                      id: 'wed-luat-pe',
                      label: 'luat_WED201c.md (Luật thi PE WED201c)',
                      labelEn: 'luat_WED201c.md (WED201c PE Rules)',
                      relativePath: 'Kỳ 2/(WED)/DE/material_0/.clinerules/luat_WED201c.md',
                      ext: 'md',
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
    // 2. PRO192 — Object-Oriented Programming in Java
    // =========================================================================
    {
      id: 'sub-pro192',
      code: 'PRO192',
      name: 'Lập trình Hướng đối tượng Java (Object-Oriented Programming)',
      nameEn: 'Object-Oriented Programming in Java (Lập trình OOP Java)',
      credits: 3,
      accentTag: 'OOP & PE Java',
      accentTagEn: 'OOP & Java PE',
      description:
        'Nền tảng Java, bộ nhớ Stack vs Heap, 4 trụ cột OOP (Đóng gói, Kế thừa, Đa hình, Trừu tượng), Collections/ArrayList, xử lý chuỗi nâng cao & giải đề PE Q1–Q4.',
      descriptionEn:
        'Java foundations, Stack vs Heap memory, 4 OOP pillars (Encapsulation, Inheritance, Polymorphism, Abstraction), Collections/ArrayList, String algorithms & PE Q1–Q4 solutions.',
      chapters: [
        {
          id: 'ch-pro-1',
          number: 1,
          title: 'Nền tảng Java, Quản lý Bộ nhớ (Stack vs Heap), Chuỗi & Tính Đóng gói — PE Q1',
          titleEn: 'Java Foundations, Stack vs Heap, Strings & Encapsulation — PE Q1',
          description:
            'Khai thác từ `Introduction.pdf`, `Memory Management in Java.pdf`, `Numbers and Strings.pdf`, `Encapsulation.pdf` và đề thật PE SP26 Q1A (`Employee.java`).',
          descriptionEn:
            'Built from `Introduction.pdf`, `Memory Management in Java.pdf`, `Numbers and Strings.pdf`, `Encapsulation.pdf`, and real PE SP26 Q1A (`Employee.java`).',
          lessons: [
            {
              id: 'les-pro-1-1',
              code: 'PRO-1.1',
              title: 'Quản lý Bộ nhớ (Stack vs Heap), Tính Đóng gói & Thực chiến PE Q1 (`Employee`)',
              titleEn: 'Stack vs Heap Memory, Encapsulation & PE Q1 (`Employee`)',
              summary:
                'Phân biệt vùng nhớ Stack và Heap trong JVM, quy tắc `private` field + `getter`/`setter`, `toString()` và phân tích code thật `Employee.java` từ đề `DE_PE_SP26/Q1A`.',
              summaryEn:
                'Contrast JVM Stack vs Heap memory, `private` fields with `getter`/`setter`, `toString()`, and real `Employee.java` code from `DE_PE_SP26/Q1A`.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'pro-1-1-prose',
                  type: 'prose',
                  heading: '1. Tính Đóng gói (Encapsulation) & Cơ chế Bộ nhớ JVM',
                  headingEn: '1. Encapsulation & JVM Memory Model',
                  body: 'Trong OOP Java (theo `Encapsulation.pdf` và `Memory Management in Java.pdf`), mọi thuộc tính của lớp như `name`, `rate` trong `Employee` phải khai báo `private` để che giấu dữ liệu, chỉ cho phép đọc/sửa qua `getter` và `setter`. Khi gọi `new Employee("john", 2.5)`, đối tượng thực sự nằm trên **Heap**, còn biến tham chiếu và lời gọi hàm nằm trên **Stack**. Trong đề PE Q1A (`Employee.java`), `getName()` chuẩn hóa chữ cái đầu viết hoa bằng `Character.toUpperCase(name.charAt(0))` và `setRate(double upValue)` cộng dồn `this.rate += upValue`.',
                  bodyEn:
                    'In Java OOP (`Encapsulation.pdf` & `Memory Management in Java.pdf`), fields like `name` and `rate` in `Employee` are declared `private` for data hiding, exposed only via `getter` and `setter`. When `new Employee("john", 2.5)` runs, the object lives on the **Heap** while local references and stack frames live on the **Stack**. In PE Q1A (`Employee.java`), `getName()` capitalizes the first character and `setRate(double upValue)` increments `this.rate += upValue`.',
                },
                {
                  id: 'pro-1-1-compare',
                  type: 'comparison',
                  heading: '2. So sánh Vùng nhớ Stack vs. Heap trong Java (`Memory Management in Java.pdf`)',
                  headingEn: '2. Stack vs. Heap Memory in Java (`Memory Management in Java.pdf`)',
                  leftTitle: 'Stack Memory',
                  leftTitleEn: 'Stack Memory',
                  leftVariant: 'concept',
                  leftPoints: [
                    'Lưu biến cục bộ (primitive `int`, `double`) và biến tham chiếu (reference).',
                    'Cơ chế LIFO, tự động giải phóng ngay khi kết thúc method.',
                    'Dung lượng nhỏ hơn nhưng truy xuất cực nhanh; tràn gây `StackOverflowError`.',
                  ],
                  leftPointsEn: [
                    'Stores local primitives (`int`, `double`) and object references.',
                    'LIFO order; automatically freed when a method returns.',
                    'Smaller capacity, ultra-fast access; overflow throws `StackOverflowError`.',
                  ],
                  rightTitle: 'Heap Memory',
                  rightTitleEn: 'Heap Memory',
                  rightVariant: 'concept',
                  rightPoints: [
                    'Lưu toàn bộ đối tượng (`new Employee(...)`) và mảng.',
                    'Chia sẻ giữa các thread; được Garbage Collector (GC) thu gom khi không còn tham chiếu.',
                    'Dung lượng lớn; hết vùng nhớ gây `OutOfMemoryError`.',
                  ],
                  rightPointsEn: [
                    'Stores all object instances (`new Employee(...)`) and arrays.',
                    'Shared across threads; reclaimed by Garbage Collector (GC) when unreachable.',
                    'Larger capacity; exhaustion throws `OutOfMemoryError`.',
                  ],
                },
                {
                  id: 'pro-1-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'Employee.java',
                  language: 'java',
                  description: 'Code chuẩn từ `DE_PE_SP26/Q1A/Employee.java` kèm `main` chạy thử.',
                  descriptionEn: 'Real `DE_PE_SP26/Q1A/Employee.java` with a runnable `main` driver.',
                  code: `public class Employee {
    private String name;
    private double rate;

    public Employee() {
    }

    public Employee(String name, double rate) {
        this.name = name;
        this.rate = rate;
    }

    public void setRate(double upValue) {
        this.rate += upValue;
    }

    public String getName() {
        return Character.toUpperCase(name.charAt(0)) + name.substring(1);
    }

    @Override
    public String toString() {
        return name + "," + rate;
    }

    public static void main(String[] args) {
        Employee e = new Employee("anh", 3.5);
        e.setRate(1.5);
        System.out.println("Name: " + e.getName());
        System.out.println("toString: " + e.toString());
    }
}`,
                },
                {
                  id: 'pro-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh PRO-1.1 (Memory & Encapsulation)',
                  titleEn: 'Quick Check PRO-1.1 (Memory & Encapsulation)',
                  questions: [
                    {
                      id: 'pro-1-1-q1',
                      prompt: 'Khi chạy `Employee e = new Employee("anh", 3.5);`, đối tượng `Employee` thực sự được cấp phát ở đâu?',
                      promptEn: 'When `Employee e = new Employee("anh", 3.5);` executes, where is the `Employee` instance allocated?',
                      options: [
                        'Trên vùng nhớ Heap (biến tham chiếu `e` nằm trên Stack)',
                        'Trên vùng nhớ Stack hoàn toàn',
                        'Trong file `toString()`',
                        'Trong thanh ghi CPU',
                      ],
                      optionsEn: [
                        'On the Heap (while reference `e` sits on the Stack)',
                        'Entirely on the Stack',
                        'Inside `toString()`',
                        'Inside a CPU register',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 2 "So sánh Stack vs. Heap": mọi đối tượng tạo bằng `new` nằm trên Heap, còn biến tham chiếu `e` nằm trên Stack.',
                      explanationEn:
                        'See Section 2 "Stack vs. Heap": every object created with `new` resides on the Heap, while the reference `e` lives on the Stack.',
                    },
                  ],
                },
                {
                  id: 'pro-1-1-res',
                  type: 'resources',
                  title: 'Giáo trình PDF & Đề Q1A PRO192 (Documents\\Study)',
                  titleEn: 'PRO192 PDF Modules & Q1A Source (Documents\\Study)',
                  files: [
                    {
                      id: 'pro-pdf-intro',
                      label: 'Introduction.pdf',
                      labelEn: 'Introduction.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Introduction.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-mem',
                      label: 'Memory Management in Java.pdf',
                      labelEn: 'Memory Management in Java.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Memory Management in Java.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-str',
                      label: 'Numbers and Strings.pdf',
                      labelEn: 'Numbers and Strings.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Numbers and Strings.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-enc',
                      label: 'Encapsulation.pdf',
                      labelEn: 'Encapsulation.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Encapsulation.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-q1a-emp',
                      label: 'DE_PE_SP26 Q1A/Employee.java',
                      labelEn: 'DE_PE_SP26 Q1A/Employee.java',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/DE_PE_SP26/DE_PE_SP26/Q1A/Employee.java',
                      ext: 'code',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-pro-2',
          number: 2,
          title: 'Kế thừa (`extends`), Ghi đè (`@Override`), Đa hình, Abstract Class & Interface — PE Q2 & Q3',
          titleEn: 'Inheritance, `@Override`, Polymorphism, Abstract Class & Interface — PE Q2 & Q3',
          description:
            'Trích xuất từ `Inheritance.pdf`, `Polymorphism.pdf` và đề PE SP26 Q2A (`Cake`/`SpecCake`) & Q3A (`IProduct`/`MyProduct`).',
          descriptionEn:
            'Extracted from `Inheritance.pdf`, `Polymorphism.pdf`, and PE SP26 Q2A (`Cake`/`SpecCake`) & Q3A (`IProduct`/`MyProduct`).',
          lessons: [
            {
              id: 'les-pro-2-1',
              code: 'PRO-2.1',
              title: 'Kế thừa (`super`), `@Override`, Abstract Class vs. Interface (`SpecCake` & `MyProduct`)',
              titleEn: 'Inheritance (`super`), `@Override`, Abstract Class vs. Interface (`SpecCake` & `MyProduct`)',
              summary:
                'Cách lớp con `SpecCake extends Cake` gọi `super(color, quantity)`, ghi đè `toString()`, và bảng phân biệt `Abstract Class` vs `Interface` trong đề Q2/Q3.',
              summaryEn:
                'How subclass `SpecCake extends Cake` invokes `super(color, quantity)`, overrides `toString()`, and `Abstract Class` vs `Interface` comparison for Q2/Q3.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'pro-2-1-prose',
                  type: 'prose',
                  heading: '1. Kế thừa & Đa hình trong Đề thi PE Q2 (`SpecCake extends Cake`)',
                  headingEn: '1. Inheritance & Polymorphism in PE Q2 (`SpecCake extends Cake`)',
                  body: 'Trong PE Q2 (`Inheritance.pdf` & `SpecCake.java`), lớp con dùng `extends` để kế thừa thuộc tính/phương thức của lớp cha. Constructor đầy đủ tham số phải gọi `super(color, quantity)` ở dòng đầu tiên. Để thay đổi thuộc tính `private` của lớp cha (như `color` trong `Cake`), lớp con phải gọi `setColor(getColor().substring(1))` chứ không truy cập trực tiếp `this.color`. Khi ghi đè `toString()`, ta dùng `super.toString() + "," + type` với annotation `@Override`.',
                  bodyEn:
                    'In PE Q2 (`Inheritance.pdf` & `SpecCake.java`), a subclass uses `extends` to inherit parent members. The parameterized constructor must call `super(color, quantity)` on line 1. To mutate a `private` parent field (like `color` in `Cake`), call `setColor(getColor().substring(1))` instead of accessing `this.color`. When overriding `toString()`, return `super.toString() + "," + type` with `@Override`.',
                },
                {
                  id: 'pro-2-1-table',
                  type: 'table',
                  heading: '2. Phân biệt Abstract Class vs. Interface (Chuẩn JDK 8 thi PRO192)',
                  headingEn: '2. Abstract Class vs. Interface (JDK 8 Exam Standard)',
                  headers: ['Tiêu chí', 'Abstract Class (`abstract class`)', 'Interface (`interface`)'],
                  headersEn: ['Criteria', 'Abstract Class (`abstract class`)', 'Interface (`interface`)'],
                  rows: [
                    ['Từ khóa kế thừa', 'extends (đơn kế thừa 1 lớp cha)', 'implements (đa kế thừa nhiều interface)'],
                    ['Thuộc tính (Fields)', 'Có thể có biến instance `private`, `protected`', 'Mặc định là hằng số `public static final`'],
                    ['Constructor', 'Có constructor (gọi qua `super(...)`)', 'Không có constructor'],
                    ['Phương thức', 'Có cả abstract method và method có thân hàm', 'Mặc định `public abstract` (JDK 8 thêm `default`/`static`)'],
                    ['Vai trò trong PE', 'Ít gặp hơn; dùng cho quan hệ "IS-A" có trạng thái chung', 'Rất phổ biến ở Q3 (`IProduct`) & Q4 (`IString`)'],
                  ],
                  rowsEn: [
                    ['Inheritance Keyword', 'extends (single parent class)', 'implements (multiple interfaces)'],
                    ['Fields', 'Can have `private` / `protected` instance fields', 'Implicitly `public static final` constants'],
                    ['Constructor', 'Has constructors (called via `super(...)`)', 'No constructors'],
                    ['Methods', 'Both abstract and concrete methods', 'Implicitly `public abstract` (JDK 8 adds `default`/`static`)'],
                    ['PE Exam Role', 'Used for "IS-A" with shared state', 'Core pattern in Q3 (`IProduct`) & Q4 (`IString`)'],
                  ],
                },
                {
                  id: 'pro-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'SpecCakeDemo.java',
                  language: 'java',
                  description: 'Code thực tế `Cake` và `SpecCake` từ `DE_PE_SP26/Q2A` chạy thử.',
                  descriptionEn: 'Real `Cake` and `SpecCake` from `DE_PE_SP26/Q2A` ready to run.',
                  code: `class Cake {
    private String color;
    private int quantity;

    public Cake() {}
    public Cake(String color, int quantity) {
        this.color = color;
        this.quantity = quantity;
    }
    public String getColor() { return color; }
    public int getQuantity() { return quantity; }
    public void setColor(String color) { this.color = color; }

    @Override
    public String toString() {
        return color + "," + quantity;
    }
}

public class SpecCake extends Cake {
    private String type;

    public SpecCake() {}
    public SpecCake(String color, int quantity, String type) {
        super(color, quantity);
        this.type = type;
    }

    public void setData() {
        setColor(getColor().substring(1));
    }

    public String getValue() {
        return (getQuantity() <= 5 ? "no " : "") + "discount";
    }

    @Override
    public String toString() {
        return super.toString() + "," + type;
    }

    public static void main(String[] args) {
        SpecCake sc = new SpecCake("White", 8, "Cheese");
        sc.setData();
        System.out.println(sc);
        System.out.println(sc.getValue());
    }
}`,
                },
                {
                  id: 'pro-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh PRO-2.1 (Inheritance & Interface)',
                  titleEn: 'Quick Check PRO-2.1 (Inheritance & Interface)',
                  questions: [
                    {
                      id: 'pro-2-1-q1',
                      prompt: 'Trong `SpecCake(String color, int quantity, String type)`, tại sao phải gọi `super(color, quantity)`?',
                      promptEn: 'In `SpecCake(String color, int quantity, String type)`, why must `super(color, quantity)` be called?',
                      options: [
                        'Để khởi tạo `color` và `quantity` thông qua constructor của lớp cha `Cake`',
                        'Để tạo một Interface mới',
                        'Để bỏ qua `toString()` của lớp cha',
                        'Vì Java không cho phép `private` trong lớp cha',
                      ],
                      optionsEn: [
                        'To initialize `color` and `quantity` via the parent `Cake` constructor',
                        'To create a new Interface',
                        'To bypass the parent `toString()`',
                        'Because Java forbids `private` fields in parent classes',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 "Kế thừa & Đa hình trong PE Q2": `color` và `quantity` là `private` ở `Cake`, nên constructor lớp con gọi `super(...)` để khởi tạo.',
                      explanationEn:
                        'See Section 1 "Inheritance & Polymorphism in PE Q2": `color` and `quantity` are `private` in `Cake`, so the subclass calls `super(...)`.',
                    },
                  ],
                },
                {
                  id: 'pro-2-1-res',
                  type: 'resources',
                  title: 'PDF Kế thừa, Đa hình & Đề Q2A/Q3A (Documents\\Study)',
                  titleEn: 'Inheritance, Polymorphism PDFs & Q2A/Q3A (Documents\\Study)',
                  files: [
                    {
                      id: 'pro-pdf-inh',
                      label: 'Inheritance.pdf',
                      labelEn: 'Inheritance.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Inheritance.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-poly',
                      label: 'Polymorphism.pdf',
                      labelEn: 'Polymorphism.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Polymorphism.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-q2a-spec',
                      label: 'DE_PE_SP26 Q2A/SpecCake.java',
                      labelEn: 'DE_PE_SP26 Q2A/SpecCake.java',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/DE_PE_SP26/DE_PE_SP26/Q2A/SpecCake.java',
                      ext: 'code',
                    },
                    {
                      id: 'pro-q3a-myprod',
                      label: 'DE_PE_SP26 Q3A/MyProduct.java',
                      labelEn: 'DE_PE_SP26 Q3A/MyProduct.java',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/DE_PE_SP26/DE_PE_SP26/Q3A/MyProduct.java',
                      ext: 'code',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-pro-3',
          number: 3,
          title: 'Collections (`ArrayList`/`Collections.sort`), Xử lý Chuỗi nâng cao, Ngoại lệ & File I/O — PE Q3 & Q4',
          titleEn: 'Collections (`ArrayList`/`Collections.sort`), Advanced Strings, Exceptions & File I/O — PE Q3 & Q4',
          description:
            'Gồm 2 bài chuyên sâu: PRO-3.1 (Collections & Sorting — PE Q3) và PRO-3.2 (Chuỗi nâng cao, Exception & File I/O — PE Q4).',
          descriptionEn:
            'Includes 2 deep-dive lessons: PRO-3.1 (Collections & Sorting — PE Q3) and PRO-3.2 (Advanced Strings, Exceptions & File I/O — PE Q4).',
          lessons: [
            {
              id: 'les-pro-3-1',
              code: 'PRO-3.1',
              title: 'Collections (`ArrayList`), `Collections.sort` & Thực chiến PE Q3 (`MyProduct`)',
              titleEn: 'Collections (`ArrayList`), `Collections.sort` & PE Q3 (`MyProduct`)',
              summary:
                'Thao tác `List<T>`, duyệt tìm max/đếm điều kiện, sắp xếp nhiều tiêu chí bằng `Collections.sort` + Lambda Comparator chuẩn JDK 8, và 6 quy tắc sinh tử NetBeans 17.',
              summaryEn:
                'Master `List<T>` traversal, max/filter counting, multi-key sorting with `Collections.sort` + JDK 8 Lambda Comparator, and the 6 NetBeans 17 PE rules.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'pro-3-1-callout',
                  type: 'callout',
                  tone: 'rules',
                  title: '6 Quy tắc Sinh tử khi thi PRO192 PE (`Tai_Lieu_On_Thi_Phuong_Thuc_Java_Toan_Dien-v2.docx`)',
                  titleEn: '6 Critical Rules for PRO192 PE (`Tai_Lieu_On_Thi_Phuong_Thuc_Java_Toan_Dien-v2.docx`)',
                  items: [
                    'Môi trường chuẩn: Apache NetBeans IDE 17 + JDK 1.8 (không dùng cú pháp Java 14+ như `record`, `var` khi biên dịch JDK 8).',
                    'Phím tắt tăng tốc: `Alt + Insert` (sinh Constructor/Getter/Setter/`toString`), `Alt + Enter` (implement abstract methods).',
                    'Không sửa chữ ký hàm (`f1`, `f2`, `f3`) trong Interface có sẵn; không đổi tên package/class.',
                    'Khi chấm điểm tự động: `Shift + F11` (Clean and Build) để tạo file `.jar` mới nhất trong `dist/`.',
                  ],
                  itemsEn: [
                    'Standard environment: Apache NetBeans IDE 17 + JDK 1.8 (avoid Java 14+ syntax like `record` or `var`).',
                    'Speed shortcuts: `Alt + Insert` (generate Constructor/Getter/Setter/`toString`), `Alt + Enter` (implement all abstract methods).',
                    'Never alter method signatures (`f1`, `f2`, `f3`) in provided interfaces or rename classes.',
                    'Before submission: `Shift + F11` (Clean and Build) to update the `.jar` inside `dist/`.',
                  ],
                },
                {
                  id: 'pro-3-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'MyProduct.java',
                  language: 'java',
                  description: 'Code thực chiến `MyProduct` (`DE_PE_SP26/Q3A`) tìm giá lớn nhất (`f1`) và sắp xếp tăng dần theo `price` (`f2`).',
                  descriptionEn: 'Real `MyProduct` (`DE_PE_SP26/Q3A`) finding max price (`f1`) and sorting ascending by `price` (`f2`).',
                  code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

class Product {
    private String name;
    private int price;
    public Product() {}
    public Product(String name, int price) { this.name = name; this.price = price; }
    public int getPrice() { return price; }
    @Override public String toString() { return name + "," + price; }
}

public class MyProduct {
    public Product f1(List<Product> t) {
        if (t == null || t.isEmpty()) return null;
        Product maxPrice = t.get(0);
        for (Product b : t) {
            if (b.getPrice() > maxPrice.getPrice()) {
                maxPrice = b;
            }
        }
        return maxPrice;
    }

    public void f2(List<Product> t) {
        Collections.sort(t, (o1, o2) -> Integer.compare(o1.getPrice(), o2.getPrice()));
    }

    public static void main(String[] args) {
        List<Product> list = new ArrayList<>();
        list.add(new Product("Laptop", 1200));
        list.add(new Product("Mouse", 25));
        list.add(new Product("Monitor", 350));
        MyProduct mp = new MyProduct();
        System.out.println("Max: " + mp.f1(list));
        mp.f2(list);
        System.out.println("Sorted: " + list);
    }
}`,
                },
                {
                  id: 'pro-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh PRO-3.1 (Collections & PE Q3)',
                  titleEn: 'Quick Check PRO-3.1 (Collections & PE Q3)',
                  questions: [
                    {
                      id: 'pro-3-1-q1',
                      prompt: 'Phím tắt nào trong NetBeans tự động sinh toàn bộ các hàm `f1`, `f2`, `f3` khi con trỏ đặt trên `implements IProduct`?',
                      promptEn: 'Which NetBeans shortcut auto-generates `f1`, `f2`, `f3` when the cursor is on `implements IProduct`?',
                      options: ['Alt + Enter', 'Ctrl + Z', 'Shift + Delete', 'Alt + F4'],
                      optionsEn: ['Alt + Enter', 'Ctrl + Z', 'Shift + Delete', 'Alt + F4'],
                      correctIndex: 0,
                      explanation:
                        'Xem Callout "6 Quy tắc Sinh tử PRO192 PE": `Alt + Enter` -> "Implement all abstract methods" tự sinh khung hàm từ Interface.',
                      explanationEn:
                        'See the "6 Critical Rules for PRO192 PE" callout: `Alt + Enter` -> "Implement all abstract methods".',
                    },
                  ],
                },
                {
                  id: 'pro-3-1-res',
                  type: 'resources',
                  title: 'PDF ArrayOfObjects, Collections & Cẩm nang PRO192 (Documents\\Study)',
                  titleEn: 'ArrayOfObjects, Collections PDFs & PRO192 Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'pro-pdf-arr',
                      label: 'ArrayOfObjects.pdf',
                      labelEn: 'ArrayOfObjects.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/ArrayOfObjects.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-col',
                      label: 'Collections.pdf',
                      labelEn: 'Collections.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Collections.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-guide-v2',
                      label: 'Tai_Lieu_On_Thi_Phuong_Thuc_Java_Toan_Dien-v2.docx',
                      labelEn: 'Tai_Lieu_On_Thi_Phuong_Thuc_Java_Toan_Dien-v2.docx',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/TaiLieuOn/Tai_Lieu_On_Thi_Phuong_Thuc_Java_Toan_Dien-v2.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
            {
              id: 'les-pro-3-2',
              code: 'PRO-3.2',
              title: 'Xử lý Chuỗi nâng cao (`MyString`), Ngoại lệ & File I/O — PE Q4',
              titleEn: 'Advanced Strings (`MyString`), Exceptions & File I/O — PE Q4',
              summary:
                'Trích xuất thuật toán `f1` (đếm tần suất chữ số) và `f2` (đảo ngược từng cụm chữ số liên tiếp) từ `Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx`, kết hợp `try-catch` và `BufferedReader`.',
              summaryEn:
                'Extract `f1` (most frequent digit) and `f2` (reverse consecutive digit groups) from `Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx`, plus `try-catch` and `BufferedReader`.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'pro-3-2-prose',
                  type: 'prose',
                  heading: '1. Kỹ thuật Xử lý Chuỗi PE Q4, Ngoại lệ & File I/O',
                  headingEn: '1. PE Q4 String Patterns, Exception Handling & File I/O',
                  body: 'Trong `Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx`, đề Q4 thường yêu cầu phân tích ký tự với `Character.isDigit(c)`, `StringBuilder`, `split("\\\\s+")` và mảng tần suất `int[] freq = new int[10]`. Với Ngoại lệ (`Exception Handling.pdf`), phân biệt **Checked Exception** (như `IOException`, bắt buộc `try-catch` hoặc `throws`) và **Unchecked Exception** (`NullPointerException`, `IndexOutOfBoundsException`). Với File I/O (`File IO.pdf`), dùng `BufferedReader` đọc từng dòng trong khối `try-with-resources` để tự động đóng luồng an toàn.',
                  bodyEn:
                    'In `Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx`, Q4 tasks rely on `Character.isDigit(c)`, `StringBuilder`, `split("\\\\s+")`, and frequency arrays `int[] freq = new int[10]`. For Exceptions (`Exception Handling.pdf`), distinguish **Checked Exceptions** (`IOException`, require `try-catch` or `throws`) from **Unchecked Exceptions** (`NullPointerException`, `IndexOutOfBoundsException`). For File I/O (`File IO.pdf`), wrap `BufferedReader` in `try-with-resources` for automatic stream closing.',
                },
                {
                  id: 'pro-3-2-sandbox',
                  type: 'code_sandbox',
                  filename: 'MyStringQ4.java',
                  language: 'java',
                  description: 'Giải Q4 (`Dich_De_Song_Ngu...docx`): `f1` tìm chữ số xuất hiện nhiều nhất; `f2` đảo ngược từng cụm chữ số.',
                  descriptionEn: 'Q4 Solution: `f1` most frequent digit; `f2` reverse each consecutive digit group.',
                  code: `public class MyStringQ4 {
    public int f1(String str) {
        int[] freq = new int[10];
        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (Character.isDigit(c)) {
                freq[c - '0']++;
            }
        }
        int bestDigit = 0, maxCount = -1;
        for (int d = 0; d <= 9; d++) {
            if (freq[d] >= maxCount && freq[d] > 0) {
                maxCount = freq[d];
                bestDigit = d;
            }
        }
        return bestDigit;
    }

    public String f2(String str) {
        StringBuilder res = new StringBuilder();
        StringBuilder digits = new StringBuilder();
        for (int i = 0; i < str.length(); i++) {
            char c = str.charAt(i);
            if (Character.isDigit(c)) {
                digits.append(c);
            } else {
                if (digits.length() > 0) {
                    res.append(digits.reverse());
                    digits.setLength(0);
                }
                res.append(c);
            }
        }
        if (digits.length() > 0) res.append(digits.reverse());
        return res.toString();
    }

    public static void main(String[] args) {
        MyStringQ4 ms = new MyStringQ4();
        System.out.println("f1: " + ms.f1("a1b2c1d1e2"));
        System.out.println("f2: " + ms.f2("abc123def45!67"));
    }
}`,
                },
                {
                  id: 'pro-3-2-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh PRO-3.2 (Strings, Exceptions & File I/O)',
                  titleEn: 'Quick Check PRO-3.2 (Strings, Exceptions & File I/O)',
                  questions: [
                    {
                      id: 'pro-3-2-q1',
                      prompt: 'Trong `MyStringQ4.f1`, biểu thức `c - \'0\'` có tác dụng gì?',
                      promptEn: 'In `MyStringQ4.f1`, what does `c - \'0\'` accomplish?',
                      options: [
                        'Chuyển ký tự chữ số (`\'0\'`..`\'9\'`) thành giá trị số nguyên (`0`..`9`) để làm chỉ số mảng `freq`',
                        'Xóa ký tự khỏi chuỗi',
                        'Chuyển chữ thường thành chữ hoa',
                        'Ném ra `NumberFormatException`',
                      ],
                      optionsEn: [
                        'Converts a digit char (`\'0\'`..`\'9\'`) to an integer index (`0`..`9`) for `freq`',
                        'Deletes the character from the string',
                        'Converts lowercase to uppercase',
                        'Throws `NumberFormatException`',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 và `MyStringQ4.java`: phép trừ mã ASCII `c - \'0\'` đổi ký tự số sang `int` 0–9 cực nhanh mà không cần `Integer.parseInt`.',
                      explanationEn:
                        'See Section 1 and `MyStringQ4.java`: ASCII subtraction `c - \'0\'` maps digit chars to `int` 0–9 without `Integer.parseInt`.',
                    },
                  ],
                },
                {
                  id: 'pro-3-2-res',
                  type: 'resources',
                  title: 'PDF Exception, File I/O & Giải đề Q3-Q4 Song ngữ (Documents\\Study)',
                  titleEn: 'Exception, File I/O PDFs & Bilingual Q3-Q4 Solutions',
                  files: [
                    {
                      id: 'pro-pdf-exc',
                      label: 'Exception Handling.pdf',
                      labelEn: 'Exception Handling.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/Exception Handling.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-pdf-io',
                      label: 'File IO.pdf',
                      labelEn: 'File IO.pdf',
                      relativePath: 'Kỳ 2/(PRO192)/2_PRO192/resource/File IO.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'pro-doc-q4q3',
                      label: 'Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx',
                      labelEn: 'Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/TaiLieuOn/Dich_De_Song_Ngu_Va_Code_Giai_Chi_Tiet_Q4_Q3_PRO192.docx',
                      ext: 'docx',
                    },
                    {
                      id: 'pro-q4a-str',
                      label: 'DE_PE_SP26 Q4A/MyString.java',
                      labelEn: 'DE_PE_SP26 Q4A/MyString.java',
                      relativePath: 'JAVAKY2/DeVaTaiNguyen/DE_PE_SP26/DE_PE_SP26/Q4A/MyString.java',
                      ext: 'code',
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
    // 3. NWC204 — Computer Networking
    // =========================================================================
    {
      id: 'sub-nwc204',
      code: 'NWC204',
      name: 'Mạng Máy tính (Computer Networking)',
      nameEn: 'Computer Networking (Mạng Máy tính)',
      credits: 3,
      accentTag: 'CCNA & Packet Tracer',
      accentTagEn: 'CCNA & Packet Tracer',
      description:
        'Mô hình OSI vs TCP/IP, Ethernet Switching, chia Subnet IPv4/VLSM, IPv6, cấu hình Cisco IOS (Router/Switch) và giao thức TCP/UDP/DNS/DHCP.',
      descriptionEn:
        'OSI vs TCP/IP models, Ethernet Switching, IPv4/VLSM Subnetting, IPv6, Cisco IOS configuration, and TCP/UDP/DNS/DHCP protocols.',
      chapters: [
        {
          id: 'ch-nwc-1',
          number: 1,
          title: 'Mô hình OSI vs. TCP/IP, Tầng Vật lý, Ethernet Frame & Switching',
          titleEn: 'OSI vs. TCP/IP, Physical Layer, Ethernet Frame & Switching',
          description:
            'Tổng hợp từ `ITN_Module_1.pptx` đến `ITN_Module_7.pptx` cùng video bài giảng thực hành từ `Link-YTB.txt`.',
          descriptionEn:
            'Synthesized from `ITN_Module_1.pptx` through `ITN_Module_7.pptx` plus the lecture playlist from `Link-YTB.txt`.',
          lessons: [
            {
              id: 'les-nwc-1-1',
              code: 'NWC-1.1',
              title: '7 Tầng OSI, Đơn vị dữ liệu PDU, Địa chỉ MAC & Cơ chế Switch',
              titleEn: '7-Layer OSI, PDU Encapsulation, MAC Addressing & Switching',
              summary:
                'Đối chiếu 7 tầng OSI với 4 tầng TCP/IP, quy trình đóng gói PDU (Data → Segment → Packet → Frame → Bits) và cách Switch học địa chỉ MAC.',
              summaryEn:
                'Map 7 OSI layers to 4 TCP/IP layers, trace PDU encapsulation (Data → Segment → Packet → Frame → Bits), and understand Switch MAC table learning.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'nwc-1-1-prose',
                  type: 'prose',
                  heading: '1. Đóng gói Dữ liệu (Encapsulation) & Nguyên lý Ethernet Switch',
                  headingEn: '1. Data Encapsulation & Ethernet Switch Operation',
                  body: 'Khi dữ liệu đi từ tầng Application xuống Physical (`ITN_Module_3.pptx`), mỗi tầng gắn thêm header riêng tạo thành **PDU (Protocol Data Unit)**: tầng Transport đóng gói **Segment**, tầng Network gắn IP nguồn/đích tạo **Packet**, tầng Data Link gắn MAC nguồn/đích và FCS tạo **Frame**, và tầng Physical truyền **Bits** lên cáp đồng/quang. Switch tầng 2 (`ITN_Module_7.pptx`) xây dựng bảng MAC bằng cách học **Source MAC** của frame đi vào và chuyển tiếp dựa trên **Destination MAC** (flood nếu chưa biết hoặc là broadcast `FF:FF:FF:FF:FF:FF`).',
                  bodyEn:
                    'As data moves from Application down to Physical (`ITN_Module_3.pptx`), each layer adds its header to form a **PDU**: Transport creates a **Segment**, Network adds source/dest IP to form a **Packet**, Data Link adds source/dest MAC and FCS to form a **Frame**, and Physical transmits **Bits**. A Layer-2 Switch (`ITN_Module_7.pptx`) learns **Source MAC** addresses dynamically and forwards based on **Destination MAC** (flooding unknown unicast and `FF:FF:FF:FF:FF:FF` broadcast).',
                },
                {
                  id: 'nwc-1-1-table',
                  type: 'table',
                  heading: '2. Bảng đối chiếu 7 Tầng OSI, TCP/IP, PDU & Thiết bị',
                  headingEn: '2. OSI 7-Layer, TCP/IP, PDU & Device Mapping',
                  headers: ['Tầng OSI', 'Mô hình TCP/IP', 'PDU', 'Địa chỉ / Thiết bị tiêu biểu'],
                  headersEn: ['OSI Layer', 'TCP/IP Model', 'PDU', 'Address / Key Device'],
                  rows: [
                    ['7. Application / 6. Presentation / 5. Session', 'Application', 'Data', 'HTTP, DNS, DHCP, FTP'],
                    ['4. Transport', 'Transport', 'Segment / Datagram', 'Port (TCP / UDP)'],
                    ['3. Network', 'Internet', 'Packet', 'IPv4 / IPv6 — Router'],
                    ['2. Data Link', 'Network Access', 'Frame', 'MAC 48-bit — Switch / NIC'],
                    ['1. Physical', 'Network Access', 'Bits', 'Cáp UTP, Cáp quang, Hub'],
                  ],
                  rowsEn: [
                    ['7. Application / 6. Presentation / 5. Session', 'Application', 'Data', 'HTTP, DNS, DHCP, FTP'],
                    ['4. Transport', 'Transport', 'Segment / Datagram', 'Port numbers (TCP / UDP)'],
                    ['3. Network', 'Internet', 'Packet', 'IPv4 / IPv6 — Router'],
                    ['2. Data Link', 'Network Access', 'Frame', '48-bit MAC — Switch / NIC'],
                    ['1. Physical', 'Network Access', 'Bits', 'UTP Copper, Fiber, Hub'],
                  ],
                },
                {
                  id: 'nwc-1-1-video',
                  type: 'video',
                  title: 'Video Hướng dẫn Mạng & Packet Tracer NWC204 (`Project/Link-YTB.txt`)',
                  titleEn: 'NWC204 Networking & Packet Tracer Walkthrough (`Project/Link-YTB.txt`)',
                  url: 'https://www.youtube.com/watch?v=NjGSHRJ7pjo&list=PLfCcNaC07nDU',
                  duration: 'Playlist NWC204',
                  authorNote: 'Link gốc lưu trong `Kỳ 2/(NWC204)/Project/Link-YTB.txt` — xem để nắm thao tác Packet Tracer & định tuyến.',
                  authorNoteEn: 'Original link from `Kỳ 2/(NWC204)/Project/Link-YTB.txt` — watch for Packet Tracer & routing labs.',
                },
                {
                  id: 'nwc-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh NWC-1.1 (OSI & Switching)',
                  titleEn: 'Quick Check NWC-1.1 (OSI & Switching)',
                  questions: [
                    {
                      id: 'nwc-1-1-q1',
                      prompt: 'PDU ở tầng Network (Layer 3) và tầng Data Link (Layer 2) lần lượt có tên là gì?',
                      promptEn: 'What are the PDUs at the Network Layer (Layer 3) and Data Link Layer (Layer 2) respectively?',
                      options: ['Packet và Frame', 'Segment và Data', 'Frame và Bits', 'Bits và Packet'],
                      optionsEn: ['Packet and Frame', 'Segment and Data', 'Frame and Bits', 'Bits and Packet'],
                      correctIndex: 0,
                      explanation:
                        'Xem bảng "2. Bảng đối chiếu 7 Tầng OSI": Tầng 3 (Network) dùng **Packet** với địa chỉ IP; Tầng 2 (Data Link) dùng **Frame** với địa chỉ MAC.',
                      explanationEn:
                        'See Table "2. OSI 7-Layer Mapping": Layer 3 (Network) uses **Packet** (IP); Layer 2 (Data Link) uses **Frame** (MAC).',
                    },
                  ],
                },
                {
                  id: 'nwc-1-1-res',
                  type: 'resources',
                  title: 'Slide Cisco ITN Modules 1–7 (Documents\\Study)',
                  titleEn: 'Cisco ITN Modules 1–7 Slides (Documents\\Study)',
                  files: [
                    {
                      id: 'nwc-m1',
                      label: 'ITN_Module_1.pptx (Networking Today)',
                      labelEn: 'ITN_Module_1.pptx (Networking Today)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_1.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m3',
                      label: 'ITN_Module_3.pptx (Protocols and Models)',
                      labelEn: 'ITN_Module_3.pptx (Protocols and Models)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_3.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m5',
                      label: 'ITN_Module_5.pptx (Number Systems)',
                      labelEn: 'ITN_Module_5.pptx (Number Systems)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_5.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m7',
                      label: 'ITN_Module_7.pptx (Ethernet Switching)',
                      labelEn: 'ITN_Module_7.pptx (Ethernet Switching)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_7.pptx',
                      ext: 'pptx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-nwc-2',
          number: 2,
          title: 'Định địa chỉ IPv4, Chia Subnet / VLSM, IPv6 & Cấu hình Router Cisco IOS',
          titleEn: 'IPv4 Addressing, Subnetting / VLSM, IPv6 & Cisco IOS Configuration',
          description:
            'Trích xuất từ `ITN_Module_8.pptx`..`ITN_Module_13.pptx`, đề thi PE `21.docx` và file cấu hình thật `R2.txt`.',
          descriptionEn:
            'Extracted from `ITN_Module_8.pptx`..`ITN_Module_13.pptx`, PE exam `21.docx`, and real Cisco config `R2.txt`.',
          lessons: [
            {
              id: 'les-nwc-2-1',
              code: 'NWC-2.1',
              title: 'Chia Subnet VLSM (/24, /26, /27, /30), IPv6 & Lệnh Cisco IOS Thực chiến (`R2.txt`)',
              titleEn: 'VLSM Subnetting (/24, /26, /27, /30), IPv6 & Cisco IOS CLI (`R2.txt`)',
              summary:
                'Công thức tính số host khả dụng `2^h - 2`, bảng tra nhanh CIDR/Subnet Mask dùng trong đề PE `21.docx`, cấu trúc IPv6 128-bit và bộ lệnh `R2-78` trong `R2.txt`.',
              summaryEn:
                'Usable hosts formula `2^h - 2`, CIDR/Subnet Mask cheat sheet used in PE `21.docx`, 128-bit IPv6 basics, and real `R2-78` Cisco IOS commands from `R2.txt`.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'nwc-2-1-prose',
                  type: 'prose',
                  heading: '1. Chia Mạng con VLSM trong Đề thi PE NWC204 (`21.docx`)',
                  headingEn: '1. VLSM Subnetting in the NWC204 PE Exam (`21.docx`)',
                  body: 'Trong đề PE thực hành (`21.docx`), mỗi sinh viên dùng số X = 100 + N (N là 2 số cuối MSSV, ví dụ MSSV `DE200078` → N = 78, X = 178). Khi thiết kế LAN 3 cần **60 hosts**, ta cần `2^h - 2 >= 60` → `h = 6` bit host → prefix `/26` (`255.255.255.192`, tối đa 62 hosts). LAN 4 cần **30 hosts** → `h = 5` bit host → prefix `/27` (`255.255.255.224`, 30 hosts). Liên kết điểm-điểm giữa hai Router `R1–R2` dùng `/30` (`255.255.255.252`, đúng 2 IP khả dụng).',
                  bodyEn:
                    'In the practical PE (`21.docx`), candidates compute X = 100 + N (last 2 digits of Student ID, e.g., `DE200078` → N = 78, X = 178). For LAN 3 needing **60 hosts**, `2^h - 2 >= 60` requires `h = 6` host bits → `/26` (`255.255.255.192`, 62 hosts). LAN 4 needing **30 hosts** requires `h = 5` → `/27` (`255.255.255.224`, 30 hosts). Point-to-point `R1–R2` links use `/30` (`255.255.255.252`, 2 usable IPs).',
                },
                {
                  id: 'nwc-2-1-table',
                  type: 'table',
                  heading: '2. Bảng tra nhanh Subnet Mask / CIDR & Số Host khả dụng',
                  headingEn: '2. Subnet Mask / CIDR & Usable Hosts Cheat Sheet',
                  headers: ['Prefix CIDR', 'Subnet Mask', 'Bit Host (h)', 'Số Host khả dụng (2^h - 2)'],
                  headersEn: ['CIDR Prefix', 'Subnet Mask', 'Host Bits (h)', 'Usable Hosts (2^h - 2)'],
                  rows: [
                    ['/24', '255.255.255.0', '8', '254 hosts (LAN chuẩn)'],
                    ['/25', '255.255.255.128', '7', '126 hosts'],
                    ['/26', '255.255.255.192', '6', '62 hosts (LAN 3 trong đề 21.docx)'],
                    ['/27', '255.255.255.224', '5', '30 hosts (LAN 4 trong đề 21.docx)'],
                    ['/30', '255.255.255.252', '2', '2 hosts (Link Serial R1–R2)'],
                  ],
                  rowsEn: [
                    ['/24', '255.255.255.0', '8', '254 hosts (Standard LAN)'],
                    ['/25', '255.255.255.128', '7', '126 hosts'],
                    ['/26', '255.255.255.192', '6', '62 hosts (LAN 3 in 21.docx)'],
                    ['/27', '255.255.255.224', '5', '30 hosts (LAN 4 in 21.docx)'],
                    ['/30', '255.255.255.252', '2', '2 hosts (Point-to-point R1–R2)'],
                  ],
                },
                {
                  id: 'nwc-2-1-sandbox',
                  type: 'code_sandbox',
                  filename: 'R2_IOS_Config.txt',
                  language: 'c',
                  description: 'Cấu hình Cisco IOS thực tế trích từ `Pro Rach/R2.txt` (hostname, interface IP, static route, banner motd).',
                  descriptionEn: 'Real Cisco IOS commands extracted from `Pro Rach/R2.txt` (hostname, interface IP, static route, banner).',
                  code: `enable
configure terminal
hostname R2-78
enable secret Secret78!
banner motd #AUTHORIZED ACCESS ONLY-78#

interface GigabitEthernet0/0/0
 ip address 192.168.178.65 255.255.255.192
 no shutdown
exit

interface Serial0/1/0
 ip address 172.16.0.2 255.255.255.252
 no shutdown
exit

ip route 10.0.0.0 255.0.0.0 172.16.0.1
end
copy running-config startup-config`,
                },
                {
                  id: 'nwc-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh NWC-2.1 (Subnetting & Cisco IOS)',
                  titleEn: 'Quick Check NWC-2.1 (Subnetting & Cisco IOS)',
                  questions: [
                    {
                      id: 'nwc-2-1-q1',
                      prompt: 'Một LAN yêu cầu tối thiểu 60 địa chỉ IP cho host. Prefix CIDR nhỏ nhất (tiết kiệm IP nhất) đáp ứng được là gì?',
                      promptEn: 'A LAN requires at least 60 host IPs. Which CIDR prefix is the most efficient match?',
                      options: ['/26 (62 hosts)', '/27 (30 hosts)', '/25 (126 hosts)', '/30 (2 hosts)'],
                      optionsEn: ['/26 (62 hosts)', '/27 (30 hosts)', '/25 (126 hosts)', '/30 (2 hosts)'],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 và Bảng 2: với h = 6 bit host (/26, mask `.192`), ta có `2^6 - 2 = 62` host khả dụng, vừa đủ cho 60 hosts.',
                      explanationEn:
                        'See Section 1 and Table 2: with h = 6 host bits (/26, mask `.192`), `2^6 - 2 = 62` usable hosts satisfies 60 hosts.',
                    },
                  ],
                },
                {
                  id: 'nwc-2-1-res',
                  type: 'resources',
                  title: 'Slide IPv4/IPv6 & Đề thi PE Cisco Packet Tracer (Documents\\Study)',
                  titleEn: 'IPv4/IPv6 Slides & Cisco PE Files (Documents\\Study)',
                  files: [
                    {
                      id: 'nwc-m11',
                      label: 'ITN_Module_11.pptx (IPv4 Addressing)',
                      labelEn: 'ITN_Module_11.pptx (IPv4 Addressing)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_11.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m12',
                      label: 'ITN_Module_12.pptx (IPv6 Addressing)',
                      labelEn: 'ITN_Module_12.pptx (IPv6 Addressing)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_12.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-r2-txt',
                      label: 'Pro Rach/R2.txt (File cấu hình mẫu Router R2)',
                      labelEn: 'Pro Rach/R2.txt (Sample Router R2 Config)',
                      relativePath: 'Kỳ 2/(NWC204)/Pro Rach/R2.txt',
                      ext: 'txt',
                    },
                    {
                      id: 'nwc-pe-21',
                      label: 'Pro Rach/21.docx (Đề bài PE Q2)',
                      labelEn: 'Pro Rach/21.docx (PE Q2 Specification)',
                      relativePath: 'Kỳ 2/(NWC204)/Pro Rach/21.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-nwc-3',
          number: 3,
          title: 'Tầng Giao vận (TCP vs. UDP), Tầng Ứng dụng (DNS/DHCP/HTTP) & Bảo mật Mạng',
          titleEn: 'Transport Layer (TCP vs. UDP), Application Layer (DNS/DHCP/HTTP) & Network Security',
          description:
            'Trích xuất từ `ITN_Module_14.pptx`, `ITN_Module_15.pptx`, `ITN_Module_16.pptx` và `Tong_Hop_Lenh_Thi_PE_NWC204_DE200078.docx`.',
          descriptionEn:
            'Extracted from `ITN_Module_14.pptx`, `ITN_Module_15.pptx`, `ITN_Module_16.pptx`, and `Tong_Hop_Lenh_Thi_PE_NWC204_DE200078.docx`.',
          lessons: [
            {
              id: 'les-nwc-3-1',
              code: 'NWC-3.1',
              title: 'TCP 3-Way Handshake vs. UDP, Dịch vụ DNS/DHCP/HTTP & Bảo mật SSH',
              titleEn: 'TCP 3-Way Handshake vs. UDP, DNS/DHCP/HTTP & SSH Security',
              summary:
                'So sánh chi tiết TCP (SYN → SYN-ACK → ACK, truyền tin cậy) và UDP (tốc độ cao), cổng Well-known Ports và cấu hình bảo mật SSH/Banner.',
              summaryEn:
                'Compare TCP (3-Way Handshake, reliable delivery) vs. UDP (low overhead), Well-known Ports, and SSH/Banner security hardening.',
              estimatedMinutes: 20,
              blocks: [
                {
                  id: 'nwc-3-1-prose',
                  type: 'prose',
                  heading: '1. Tầng Giao vận (TCP/UDP) & Các giao thức Tầng Ứng dụng',
                  headingEn: '1. Transport Layer (TCP/UDP) & Application Protocols',
                  body: 'Ở tầng Giao vận (`ITN_Module_14.pptx`), **TCP** thiết lập kết nối qua bắt tay 3 bước (**SYN → SYN-ACK → ACK**), đánh số thứ tự (Sequence/ACK) và truyền lại gói mất — phù hợp cho HTTP (80), HTTPS (443), SSH (22), SMTP (25). Ngược lại, **UDP** không kết nối (connectionless), header chỉ 8 byte, không đảm bảo thứ tự nên tối ưu cho DNS (53), DHCP (67/68), VoIP và streaming. Ở tầng Bảo mật (`ITN_Module_16.pptx`), luôn ưu tiên **SSH** (mã hóa) thay vì Telnet (gửi mật khẩu dạng rõ).',
                  bodyEn:
                    'At the Transport Layer (`ITN_Module_14.pptx`), **TCP** establishes sessions via a 3-way handshake (**SYN → SYN-ACK → ACK**) with sequencing and retransmission — ideal for HTTP (80), HTTPS (443), SSH (22), and SMTP (25). **UDP** is connectionless with an 8-byte header and no retransmission, ideal for DNS (53), DHCP (67/68), VoIP, and streaming. For device security (`ITN_Module_16.pptx`), always use encrypted **SSH** over plaintext Telnet.',
                },
                {
                  id: 'nwc-3-1-compare',
                  type: 'comparison',
                  heading: '2. So sánh TCP vs. UDP (`ITN_Module_14.pptx`)',
                  headingEn: '2. TCP vs. UDP Comparison (`ITN_Module_14.pptx`)',
                  leftTitle: 'TCP (Transmission Control Protocol)',
                  leftTitleEn: 'TCP (Transmission Control Protocol)',
                  leftVariant: 'concept',
                  leftPoints: [
                    'Hướng kết nối (Connection-oriented): 3-Way Handshake SYN, SYN-ACK, ACK.',
                    'Độ tin cậy cao: kiểm soát luồng (Flow Control), truyền lại gói tin mất.',
                    'Header 20 byte; dùng cho Web (HTTP/HTTPS), Email (SMTP/POP3), SSH (22).',
                  ],
                  leftPointsEn: [
                    'Connection-oriented: 3-Way Handshake (SYN, SYN-ACK, ACK).',
                    'Reliable delivery: flow control and retransmission of lost segments.',
                    '20-byte header; used by Web (HTTP/HTTPS), Email (SMTP/POP3), SSH (22).',
                  ],
                  rightTitle: 'UDP (User Datagram Protocol)',
                  rightTitleEn: 'UDP (User Datagram Protocol)',
                  rightVariant: 'concept',
                  rightPoints: [
                    'Phi kết nối (Connectionless): gửi thẳng không cần bắt tay.',
                    'Độ trễ cực thấp, chấp nhận mất gói (Best-effort).',
                    'Header 8 byte; dùng cho DNS (53), DHCP (67/68), VoIP, Video Streaming.',
                  ],
                  rightPointsEn: [
                    'Connectionless: sends datagrams immediately without handshake.',
                    'Ultra-low latency, best-effort delivery.',
                    '8-byte header; used by DNS (53), DHCP (67/68), VoIP, Video Streaming.',
                  ],
                },
                {
                  id: 'nwc-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh NWC-3.1 (TCP/UDP & Application)',
                  titleEn: 'Quick Check NWC-3.1 (TCP/UDP & Application)',
                  questions: [
                    {
                      id: 'nwc-3-1-q1',
                      prompt: 'Thứ tự 3 bước bắt tay của giao thức TCP (3-Way Handshake) là gì?',
                      promptEn: 'What is the exact sequence of the TCP 3-Way Handshake?',
                      options: ['SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'DNS → DHCP → HTTP', 'RST → SYN → ACK'],
                      optionsEn: ['SYN → SYN-ACK → ACK', 'ACK → SYN → FIN', 'DNS → DHCP → HTTP', 'RST → SYN → ACK'],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 và Bảng so sánh TCP vs UDP: Client gửi SYN, Server đáp SYN-ACK, Client xác nhận ACK để mở phiên truyền.',
                      explanationEn:
                        'See Section 1 and the TCP vs UDP comparison: Client sends SYN, Server replies SYN-ACK, Client confirms ACK.',
                    },
                  ],
                },
                {
                  id: 'nwc-3-1-res',
                  type: 'resources',
                  title: 'Slide Modules 14–16 & Tổng hợp Lệnh PE (Documents\\Study)',
                  titleEn: 'Modules 14–16 Slides & PE Command Summary (Documents\\Study)',
                  files: [
                    {
                      id: 'nwc-m14',
                      label: 'ITN_Module_14.pptx (Transport Layer)',
                      labelEn: 'ITN_Module_14.pptx (Transport Layer)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_14.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m15',
                      label: 'ITN_Module_15.pptx (Application Layer)',
                      labelEn: 'ITN_Module_15.pptx (Application Layer)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_15.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-m16',
                      label: 'ITN_Module_16.pptx (Network Security Fundamentals)',
                      labelEn: 'ITN_Module_16.pptx (Network Security Fundamentals)',
                      relativePath: 'Kỳ 2/(NWC204)/Slides/ITN_Module_16.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'nwc-lenh-pe',
                      label: 'Tong_Hop_Lenh_Thi_PE_NWC204_DE200078.docx',
                      labelEn: 'Tong_Hop_Lenh_Thi_PE_NWC204_DE200078.docx',
                      relativePath: 'Kỳ 2/(NWC204)/TaiLieuOn/Tong_Hop_Lenh_Thi_PE_NWC204_DE200078.docx',
                      ext: 'docx',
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
    // 4. OSG202 — Operating Systems
    // =========================================================================
    {
      id: 'sub-osg202',
      code: 'OSG202',
      name: 'Hệ điều hành (Operating Systems)',
      nameEn: 'Operating Systems (Hệ điều hành)',
      credits: 3,
      accentTag: 'OS & Linux Lab',
      accentTagEn: 'OS & Linux Lab',
      description:
        'Kiến trúc HĐH & System Call, Tiến trình/Luồng & Lập lịch CPU, Bộ nhớ ảo (Paging/LRU), Deadlock (Coffman & Banker) và Hệ thống tập tin / Đĩa I/O / Linux.',
      descriptionEn:
        'OS architecture & System Calls, Processes/Threads & CPU Scheduling, Virtual Memory (Paging/LRU), Deadlocks (Coffman & Banker), File Systems, Disk I/O & Linux.',
      chapters: [
        {
          id: 'ch-osg-1',
          number: 1,
          title: 'Kiến trúc Hệ điều hành, Tiến trình (Processes), Luồng (Threads) & Điều phối CPU',
          titleEn: 'OS Architecture, Processes, Threads & CPU Scheduling',
          description:
            'Trích xuất từ `Chapter01-Introduction.pptx`, `Chapter02-Processes and Threads.pptx` và cẩm nang `1-2-6.docx`.',
          descriptionEn:
            'Extracted from `Chapter01-Introduction.pptx`, `Chapter02-Processes and Threads.pptx`, and cram guide `1-2-6.docx`.',
          lessons: [
            {
              id: 'les-osg-1-1',
              code: 'OSG-1.1',
              title: '3 Trạng thái Tiến trình, Công thức Đa chương & So sánh FCFS / SJF / SRTF / Round-Robin',
              titleEn: '3 Process States, Multiprogramming & FCFS / SJF / SRTF / Round-Robin',
              summary:
                'Hai vai trò của HĐH (Extended Machine & Resource Manager), 3 trạng thái Running/Ready/Blocked, công thức `1 - p^n` và bảng giải thuật điều phối CPU.',
              summaryEn:
                'Two OS roles (Extended Machine & Resource Manager), Running/Ready/Blocked transitions, `1 - p^n` CPU utilization, and CPU scheduling algorithms.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'osg-1-1-prose',
                  type: 'prose',
                  heading: '1. Kiến trúc HĐH, System Call & Vòng đời Tiến trình',
                  headingEn: '1. OS Roles, System Calls & Process Lifecycle',
                  body: 'Theo `Chapter01-Introduction.pptx` và `1-2-6.docx`, Hệ điều hành đóng 2 vai trò: **Extended Machine** (che giấu phần cứng phức tạp bằng System Call như `read`/`write`) và **Resource Manager** (phân phối CPU, RAM, I/O công bằng). Tiến trình có 3 trạng thái chính: **Running**, **Ready** và **Blocked**. Lưu ý bẫy thi: một tiến trình đang **Blocked** (chờ I/O) khi có dữ liệu sẽ chuyển về **Ready** chứ KHÔNG bao giờ nhảy thẳng sang **Running**. Hiệu suất sử dụng CPU khi có `n` tiến trình với xác suất chờ I/O là `p` được tính bằng `CPU Utilization = 1 - p^n`.',
                  bodyEn:
                    'Per `Chapter01-Introduction.pptx` and `1-2-6.docx`, an OS acts as an **Extended Machine** (abstracting hardware via System Calls like `read`/`write`) and a **Resource Manager** (allocating CPU, RAM, I/O). A process transitions among **Running**, **Ready**, and **Blocked**. Exam trap: a **Blocked** process moves to **Ready** when I/O completes—NEVER directly to **Running**. CPU utilization for `n` processes each waiting I/O with probability `p` is `1 - p^n`.',
                },
                {
                  id: 'osg-1-1-callout',
                  type: 'callout',
                  tone: 'tip',
                  title: 'Công thức Tính toán Lập lịch CPU hay thi OSG202 (`1-2-6.docx`)',
                  titleEn: 'Must-Know CPU Scheduling Formulas (`1-2-6.docx`)',
                  items: [
                    'Turnaround Time (TAT) = Completion Time (Thời điểm xong) − Arrival Time (Thời điểm đến).',
                    'Waiting Time (WT) = Turnaround Time (TAT) − Burst Time (Thời gian thực thi CPU).',
                    'Response Time (RT) = Thời điểm CPU chạy lần đầu − Arrival Time.',
                    'Hiệu suất CPU đa chương: `CPU Utilization = 1 - p^n` (ví dụ `p = 0.8`, `n = 4` → `1 - 0.8^4 = 59.04%`).',
                  ],
                  itemsEn: [
                    'Turnaround Time (TAT) = Completion Time − Arrival Time.',
                    'Waiting Time (WT) = Turnaround Time (TAT) − CPU Burst Time.',
                    'Response Time (RT) = First CPU Run Time − Arrival Time.',
                    'Multiprogramming CPU Utilization: `1 - p^n` (e.g., `p = 0.8`, `n = 4` → `59.04%`).',
                  ],
                },
                {
                  id: 'osg-1-1-table',
                  type: 'table',
                  heading: '2. Bảng so sánh Giải thuật Điều phối CPU (`Chapter02` & `1-2-6.docx`)',
                  headingEn: '2. CPU Scheduling Algorithms Comparison (`Chapter02` & `1-2-6.docx`)',
                  headers: ['Giải thuật', 'Preemptive?', 'Ưu điểm', 'Nhược điểm / Bẫy thi'],
                  headersEn: ['Algorithm', 'Preemptive?', 'Strength', 'Weakness / Exam Trap'],
                  rows: [
                    ['FCFS (First-Come First-Served)', 'Không', 'Đơn giản, công bằng theo thứ tự đến', 'Hiệu ứng Convoy (tiến trình dài chặn ngắn)'],
                    ['SJF (Shortest Job First)', 'Không', 'Tối ưu Waiting Time trung bình (khi cùng đến)', 'Có thể gây đói CPU (Starvation) cho tiến trình dài'],
                    ['SRTF / SRTN (Shortest Remaining Time)', 'Có', 'Tối ưu nhất về Avg Waiting Time', 'Chi phí chuyển ngữ cảnh (Context Switch) cao'],
                    ['Round-Robin (RR)', 'Có (theo Quantum q)', 'Công bằng tuyệt đối, Response Time tốt', 'Nếu q quá lớn → thành FCFS; q quá nhỏ → tốn overhead'],
                  ],
                  rowsEn: [
                    ['FCFS (First-Come First-Served)', 'Non-preemptive', 'Simple, fair by arrival order', 'Convoy effect (long job blocks short ones)'],
                    ['SJF (Shortest Job First)', 'Non-preemptive', 'Optimal avg Waiting Time (simultaneous arrival)', 'Risk of starvation for long jobs'],
                    ['SRTF / SRTN (Shortest Remaining Time)', 'Preemptive', 'Lowest possible average Waiting Time', 'Higher context-switch overhead'],
                    ['Round-Robin (RR)', 'Preemptive (Quantum q)', 'Fair CPU share, great Response Time', 'Large q → FCFS; tiny q → high context-switch overhead'],
                  ],
                },
                {
                  id: 'osg-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh OSG-1.1 (Processes & CPU Scheduling)',
                  titleEn: 'Quick Check OSG-1.1 (Processes & CPU Scheduling)',
                  questions: [
                    {
                      id: 'osg-1-1-q1',
                      prompt: 'Một tiến trình đang ở trạng thái **Blocked** (chờ đọc đĩa). Khi đĩa đọc xong, nó chuyển sang trạng thái nào?',
                      promptEn: 'When a **Blocked** process finishes waiting for disk I/O, which state does it transition to?',
                      options: ['Ready', 'Running trực tiếp', 'Terminated', 'Zombie'],
                      optionsEn: ['Ready', 'Directly to Running', 'Terminated', 'Zombie'],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 "Vòng đời Tiến trình": Blocked luôn chuyển về **Ready** để xếp hàng chờ Bộ lập lịch chọn vào Running.',
                      explanationEn:
                        'See Section 1 "Process Lifecycle": a Blocked process always moves to **Ready** to wait for the CPU scheduler.',
                    },
                    {
                      id: 'osg-1-1-q2',
                      prompt: 'Công thức nào tính chính xác Thời gian chờ (Waiting Time) của một tiến trình?',
                      promptEn: 'Which formula accurately computes a process Waiting Time (WT)?',
                      options: [
                        'Turnaround Time − Burst Time',
                        'Completion Time + Arrival Time',
                        'Burst Time − Arrival Time',
                        '1 - p^n',
                      ],
                      optionsEn: [
                        'Turnaround Time − Burst Time',
                        'Completion Time + Arrival Time',
                        'Burst Time − Arrival Time',
                        '1 - p^n',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem Callout "Công thức Tính toán Lập lịch CPU": `WT = TAT - Burst Time`.',
                      explanationEn:
                        'See the "CPU Scheduling Formulas" callout: `WT = TAT - Burst Time`.',
                    },
                  ],
                },
                {
                  id: 'osg-1-1-res',
                  type: 'resources',
                  title: 'Slide Chương 1–2 & Cẩm nang Ôn thi OSG202 (Documents\\Study)',
                  titleEn: 'Chapters 1–2 Slides & OSG202 Cram Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'osg-ch1',
                      label: 'Chapter01-Introduction.pptx',
                      labelEn: 'Chapter01-Introduction.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter01-Introduction.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch2',
                      label: 'Chapter02-Processes and Threads.pptx',
                      labelEn: 'Chapter02-Processes and Threads.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter02-Processes and Threads.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-cram-126',
                      label: 'TaiLieuOn/1-2-6.docx (Cẩm nang Ch. 1, 2, 6)',
                      labelEn: 'TaiLieuOn/1-2-6.docx (Ch. 1, 2, 6 Cram Guide)',
                      relativePath: 'Kỳ 2/(OSG202)/TaiLieuOn/1-2-6.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-osg-2',
          number: 2,
          title: 'Quản lý Bộ nhớ Ảo (Paging/Segmentation), Thay thế Trang & Tắc nghẽn Deadlock',
          titleEn: 'Virtual Memory (Paging/Segmentation), Page Replacement & Deadlocks',
          description:
            'Trích xuất từ `Chapter03-Memory Management.pptx`, `Chapter06-Deadlocks.pptx` và cẩm nang `3-4-5.docx`.',
          descriptionEn:
            'Extracted from `Chapter03-Memory Management.pptx`, `Chapter06-Deadlocks.pptx`, and cram guide `3-4-5.docx`.',
          lessons: [
            {
              id: 'les-osg-2-1',
              code: 'OSG-2.1',
              title: 'Phân trang (Paging), Thay thế Trang (FIFO/Optimal/LRU) & 4 Điều kiện Deadlock / Banker',
              titleEn: 'Paging, Page Replacement (FIFO/Optimal/LRU) & Deadlocks / Banker',
              summary:
                'Ánh xạ địa chỉ ảo sang vật lý qua Page Table & TLB, so sánh FIFO / Optimal / LRU (Belady Anomaly), 4 điều kiện Coffman và các bước giải thuật Banker.',
              summaryEn:
                'Virtual-to-physical address translation via Page Table & TLB, FIFO / Optimal / LRU (Belady Anomaly), 4 Coffman conditions, and Banker’s algorithm steps.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'osg-2-1-prose',
                  type: 'prose',
                  heading: '1. Quản lý Bộ nhớ Ảo (Paging) & Thuật toán Thay thế Trang',
                  headingEn: '1. Virtual Memory (Paging) & Page Replacement Algorithms',
                  body: 'Trong `Chapter03-Memory Management.pptx` và `3-4-5.docx`, bộ nhớ ảo chia thành các **Pages** (kích thước cố định, ví dụ 4KB) ánh xạ vào các **Frames** trên RAM thông qua **MMU** và bảng trang (**Page Table**), tăng tốc bằng bộ đệm **TLB**. Khi trang cần dùng không có trong RAM sẽ xảy ra **Page Fault**. Ba giải thuật thay thế trang kinh điển: **FIFO** (dễ bị nghịch lý Belady — tăng frame nhưng tăng lỗi trang), **Optimal** (thay trang lâu dùng nhất trong tương lai — chuẩn lý thuyết) và **LRU** (thay trang ít dùng gần đây nhất — tốt nhất trong thực tế).',
                  bodyEn:
                    'Per `Chapter03-Memory Management.pptx` and `3-4-5.docx`, virtual memory divides address space into fixed-size **Pages** mapped to physical **Frames** via **MMU** and **Page Table**, accelerated by the **TLB**. A missing page triggers a **Page Fault**. Three classic replacement algorithms: **FIFO** (suffers from Belady’s Anomaly), **Optimal** (replaces page unused longest in the future), and **LRU** (replaces least recently used page).',
                },
                {
                  id: 'osg-2-1-callout',
                  type: 'callout',
                  tone: 'warning',
                  title: '4 Điều kiện Coffman gây Deadlock & Thuật toán Banker (`Chapter06`)',
                  titleEn: '4 Coffman Deadlock Conditions & Banker’s Algorithm (`Chapter06`)',
                  items: [
                    '1. Mutual Exclusion (Loại trừ tương hỗ): Tài nguyên chỉ cấp cho 1 tiến trình tại một thời điểm.',
                    '2. Hold and Wait (Giữ và chờ): Đang giữ tài nguyên này nhưng lại xin thêm tài nguyên khác.',
                    '3. No Preemption (Không trưng dụng): Không thể tước đoạt cưỡng bức tài nguyên đang được giữ.',
                    '4. Circular Wait (Chờ vòng tròn): Tồn tại chu trình P1 chờ P2 chờ ... chờ P1.',
                    'Thuật toán Banker (Deadlock Avoidance): Tính `Need = Max - Allocation`, lặp tìm tiến trình có `Need <= Work (Available)`, cộng `Work += Allocation` để chứng minh tồn tại Safe Sequence.',
                  ],
                  itemsEn: [
                    '1. Mutual Exclusion: Each resource is assigned to at most one process at a time.',
                    '2. Hold and Wait: Processes holding resources can request additional ones.',
                    '3. No Preemption: Resources cannot be forcibly taken away.',
                    '4. Circular Wait: A closed chain of processes each waits for a resource held by the next.',
                    'Banker’s Algorithm: Compute `Need = Max - Allocation`, iteratively find a process with `Need <= Work`, update `Work += Allocation` to verify a Safe Sequence.',
                  ],
                },
                {
                  id: 'osg-2-1-table',
                  type: 'table',
                  heading: '2. So sánh nhanh Giải thuật Thay thế Trang (Page Replacement)',
                  headingEn: '2. Page Replacement Algorithms Comparison',
                  headers: ['Giải thuật', 'Nguyên tắc chọn trang thay thế', 'Bẫy / Lưu ý thi OSG202'],
                  headersEn: ['Algorithm', 'Eviction Rule', 'Exam Notes / Traps'],
                  rows: [
                    ['FIFO', 'Trang vào RAM sớm nhất (cũ nhất)', 'Có thể xảy ra Belady’s Anomaly'],
                    ['Optimal (OPT)', 'Trang lâu được dùng lại nhất trong tương lai', 'Ít Page Fault nhất nhưng không cài đặt được thực tế'],
                    ['LRU (Least Recently Used)', 'Trang lâu nhất chưa được truy cập trong quá khứ', 'Không bị Belady’s Anomaly (Stack algorithm)'],
                  ],
                  rowsEn: [
                    ['FIFO', 'Oldest loaded page in memory', 'Subject to Belady’s Anomaly'],
                    ['Optimal (OPT)', 'Page not needed for longest time in future', 'Lowest fault rate; theoretical benchmark only'],
                    ['LRU (Least Recently Used)', 'Page unused for the longest time in the past', 'Immune to Belady’s Anomaly (stack algorithm)'],
                  ],
                },
                {
                  id: 'osg-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh OSG-2.1 (Paging & Deadlocks)',
                  titleEn: 'Quick Check OSG-2.1 (Paging & Deadlocks)',
                  questions: [
                    {
                      id: 'osg-2-1-q1',
                      prompt: 'Trong thuật toán Banker, công thức tính ma trận nhu cầu còn lại `Need` là gì?',
                      promptEn: 'In Banker’s Algorithm, how is the remaining `Need` matrix computed?',
                      options: ['Need = Max − Allocation', 'Need = Allocation + Available', 'Need = Max + Work', 'Need = 1 − p^n'],
                      optionsEn: ['Need = Max − Allocation', 'Need = Allocation + Available', 'Need = Max + Work', 'Need = 1 − p^n'],
                      correctIndex: 0,
                      explanation:
                        'Xem Callout "4 Điều kiện Coffman & Thuật toán Banker": `Need = Max - Allocation`.',
                      explanationEn:
                        'See the "Coffman Conditions & Banker’s Algorithm" callout: `Need = Max - Allocation`.',
                    },
                  ],
                },
                {
                  id: 'osg-2-1-res',
                  type: 'resources',
                  title: 'Slide Memory, Deadlocks & Cẩm nang Ch. 3-4-5 (Documents\\Study)',
                  titleEn: 'Memory, Deadlocks Slides & Ch. 3-4-5 Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'osg-ch3',
                      label: 'Chapter03-Memory Management.pptx',
                      labelEn: 'Chapter03-Memory Management.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter03-Memory Management.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch6',
                      label: 'Chapter06-Deadlocks.pptx',
                      labelEn: 'Chapter06-Deadlocks.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter06-Deadlocks.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-cram-345',
                      label: 'TaiLieuOn/3-4-5.docx (Cẩm nang Ch. 3, 4, 5)',
                      labelEn: 'TaiLieuOn/3-4-5.docx (Ch. 3, 4, 5 Cram Guide)',
                      relativePath: 'Kỳ 2/(OSG202)/TaiLieuOn/3-4-5.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-osg-3',
          number: 3,
          title: 'Hệ thống Tập tin, Lập lịch Đĩa I/O, Ảo hóa, Bảo mật & Thực hành Linux',
          titleEn: 'File Systems, Disk I/O Scheduling, Virtualization, Security & Linux Lab',
          description:
            'Trích xuất từ `Chapter04`, `Chapter05`, `Chapter07`, `Chapter09`, `Chapter10` và `Manual linux-commands.pdf`.',
          descriptionEn:
            'Extracted from `Chapter04`, `Chapter05`, `Chapter07`, `Chapter09`, `Chapter10`, and `Manual linux-commands.pdf`.',
          lessons: [
            {
              id: 'les-osg-3-1',
              code: 'OSG-3.1',
              title: 'Lập lịch Đĩa (SSTF/SCAN/C-SCAN), I-node Linux, Hypervisor & Lệnh Shell',
              titleEn: 'Disk Scheduling (SSTF/SCAN/C-SCAN), Linux I-node, Hypervisors & Shell',
              summary:
                'So sánh các thuật toán lập lịch đầu đọc đĩa cứng, cấu trúc I-node trong UNIX/Linux, Hypervisor Type 1 vs Type 2 và bộ lệnh Linux cốt lõi (`chmod`, `grep`, `ps`, `kill`).',
              summaryEn:
                'Compare disk arm scheduling (SSTF/SCAN/C-SCAN), UNIX/Linux I-nodes, Type 1 vs Type 2 Hypervisors, and essential Linux commands (`chmod`, `grep`, `ps`, `kill`).',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'osg-3-1-prose',
                  type: 'prose',
                  heading: '1. Hệ thống Tập tin (I-node), Ảo hóa & Bảo mật Hệ điều hành',
                  headingEn: '1. File Systems (I-node), Virtualization & OS Security',
                  body: 'Trong `Chapter04-FileSystems.pptx` và `Chapter10-UNIXandLinuxAndAndroid.pptx`, UNIX/Linux quản lý mỗi tệp qua một cấu trúc **i-node** chứa quyền truy cập, kích thước và con trỏ tới các khối dữ liệu (tách biệt với tên tệp lưu trong thư mục). Ở `Chapter07-VirtualizationAndTheCloud.pptx`, **Type 1 Hypervisor** (Bare-metal như ESXi, KVM) chạy trực tiếp trên phần cứng, hiệu năng cao hơn **Type 2 Hypervisor** (Hosted như VMware Workstation, VirtualBox) chạy trên HĐH chủ.',
                  bodyEn:
                    'In `Chapter04-FileSystems.pptx` and `Chapter10-UNIXandLinuxAndAndroid.pptx`, UNIX/Linux tracks each file via an **i-node** storing permissions, size, and block pointers (separate from filenames in directories). Per `Chapter07-VirtualizationAndTheCloud.pptx`, a **Type 1 Hypervisor** (bare-metal: ESXi, KVM) runs directly on hardware, offering higher performance than a **Type 2 Hypervisor** (hosted: VMware Workstation, VirtualBox).',
                },
                {
                  id: 'osg-3-1-table',
                  type: 'table',
                  heading: '2. Bảng Giải thuật Lập lịch Đĩa (Disk Arm Scheduling — `Chapter05`)',
                  headingEn: '2. Disk Arm Scheduling Algorithms (`Chapter05`)',
                  headers: ['Giải thuật', 'Cách di chuyển đầu đọc', 'Đặc điểm chính'],
                  headersEn: ['Algorithm', 'Head Movement Rule', 'Key Characteristic'],
                  rows: [
                    ['FCFS', 'Phục vụ đúng thứ tự yêu cầu trong hàng đợi', 'Công bằng nhưng quãng đường Seek Time lớn'],
                    ['SSTF (Shortest Seek Time First)', 'Chọn cylinder gần vị trí đầu đọc hiện tại nhất', 'Giảm Seek Time mạnh nhưng có thể gây Starvation'],
                    ['SCAN (Elevator)', 'Quét 1 chiều tới cuối đĩa rồi đảo chiều quét lại', 'Tránh Starvation, thời gian chờ đồng đều hơn'],
                    ['C-SCAN (Circular SCAN)', 'Quét 1 chiều tới cuối đĩa rồi nhảy về đầu (không phục vụ khi quay về)', 'Thời gian chờ đồng nhất nhất cho mọi cylinder'],
                  ],
                  rowsEn: [
                    ['FCFS', 'Services requests strictly in arrival order', 'Fair but high total seek distance'],
                    ['SSTF (Shortest Seek Time First)', 'Picks cylinder closest to current head position', 'Low seek time; may starve distant requests'],
                    ['SCAN (Elevator)', 'Sweeps to one end of disk then reverses direction', 'Prevents starvation; balanced wait times'],
                    ['C-SCAN (Circular SCAN)', 'Sweeps one way, jumps back to start without servicing', 'Most uniform wait time across cylinders'],
                  ],
                },
                {
                  id: 'osg-3-1-callout',
                  type: 'callout',
                  tone: 'info',
                  title: 'Bộ lệnh Linux Thực hành Lab (`Manual linux-commands.pdf`)',
                  titleEn: 'Essential Linux Lab Commands (`Manual linux-commands.pdf`)',
                  items: [
                    '`ls -la`: Liệt kê tất cả tệp (kể cả ẩn) kèm quyền hạn `rwx`, chủ sở hữu và kích thước.',
                    '`chmod 755 script.sh`: Cấp quyền `rwx` cho chủ (7) và `r-x` cho group/others (5).',
                    '`grep -rn "pattern" dir/`: Tìm kiếm chuỗi đệ quy trong thư mục kèm số dòng.',
                    '`ps aux | grep java` & `kill -9 <PID>`: Kiểm tra tiến trình đang chạy và buộc dừng theo PID.',
                  ],
                  itemsEn: [
                    '`ls -la`: List all files (including hidden) with `rwx` permissions, owner, and size.',
                    '`chmod 755 script.sh`: Set `rwx` for owner (7) and `r-x` for group/others (5).',
                    '`grep -rn "pattern" dir/`: Recursively search text with line numbers.',
                    '`ps aux | grep java` & `kill -9 <PID>`: Inspect running processes and force-terminate by PID.',
                  ],
                },
                {
                  id: 'osg-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh OSG-3.1 (Disk I/O, Hypervisor & Linux)',
                  titleEn: 'Quick Check OSG-3.1 (Disk I/O, Hypervisor & Linux)',
                  questions: [
                    {
                      id: 'osg-3-1-q1',
                      prompt: 'Lệnh `chmod 755 app.sh` cấp quyền gì cho chủ sở hữu (owner) và người dùng khác (others)?',
                      promptEn: 'What permissions does `chmod 755 app.sh` grant to owner and others?',
                      options: [
                        'Owner: đọc/ghi/thực thi (rwx); Others: đọc/thực thi (r-x)',
                        'Owner: chỉ đọc; Others: toàn quyền',
                        'Xóa quyền thực thi của mọi người',
                        'Chuyển tệp thành thư mục',
                      ],
                      optionsEn: [
                        'Owner: read/write/execute (rwx); Others: read/execute (r-x)',
                        'Owner: read-only; Others: full access',
                        'Removes execute permission for everyone',
                        'Converts the file into a directory',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem Callout "Bộ lệnh Linux Thực hành Lab": 7 = 4+2+1 (`rwx`), 5 = 4+0+1 (`r-x`).',
                      explanationEn:
                        'See the "Essential Linux Lab Commands" callout: 7 = 4+2+1 (`rwx`), 5 = 4+0+1 (`r-x`).',
                    },
                  ],
                },
                {
                  id: 'osg-3-1-res',
                  type: 'resources',
                  title: 'Slide File Systems, I/O, Virtualization, Linux & Lab PDF (Documents\\Study)',
                  titleEn: 'File Systems, I/O, Virtualization, Linux Slides & Lab PDF',
                  files: [
                    {
                      id: 'osg-ch4',
                      label: 'Chapter04-FileSystems.pptx',
                      labelEn: 'Chapter04-FileSystems.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter04-FileSystems.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch5',
                      label: 'Chapter05-Input-Output.pptx',
                      labelEn: 'Chapter05-Input-Output.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter05-Input-Output.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch7',
                      label: 'Chapter07-VirtualizationAndTheCloud.pptx',
                      labelEn: 'Chapter07-VirtualizationAndTheCloud.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter07-VirtualizationAndTheCloud.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch9',
                      label: 'Chapter09-Security.pptx',
                      labelEn: 'Chapter09-Security.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter09-Security.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-ch10',
                      label: 'Chapter10-UNIXandLinuxAndAndroid.pptx',
                      labelEn: 'Chapter10-UNIXandLinuxAndAndroid.pptx',
                      relativePath: 'Kỳ 2/(OSG202)/1_OSG202/Slide/Chapter10-UNIXandLinuxAndAndroid.pptx',
                      ext: 'pptx',
                    },
                    {
                      id: 'osg-linux-man',
                      label: 'lab/Manual linux-commands.pdf',
                      labelEn: 'lab/Manual linux-commands.pdf',
                      relativePath: 'Kỳ 2/(OSG202)/lab/Manual linux-commands.pdf',
                      ext: 'pdf',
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
    // 5. MAD101 — Discrete Mathematics
    // =========================================================================
    {
      id: 'sub-mad101',
      code: 'MAD101',
      name: 'Toán Rời rạc (Discrete Mathematics)',
      nameEn: 'Discrete Mathematics (Toán Rời rạc)',
      credits: 3,
      accentTag: 'Logic & Đồ thị',
      accentTagEn: 'Logic & Graphs',
      description:
        'Logic mệnh đề & vị từ, tập hợp/hàm/quan hệ tương đương, độ phức tạp Big-O & số học đồng dư Euclid, quy nạp/truy hồi, tổ hợp đếm Dirichlet và lý thuyết đồ thị.',
      descriptionEn:
        'Propositional & predicate logic, sets/functions/equivalence relations, Big-O & modular arithmetic, induction/recurrences, counting/pigeonhole, and graph theory.',
      chapters: [
        {
          id: 'ch-mad-1',
          number: 1,
          title: 'Logic Mệnh đề, Logic Vị từ, Tập hợp, Hàm & Quan hệ Tương đương',
          titleEn: 'Propositional & Predicate Logic, Sets, Functions & Equivalence Relations',
          description:
            'Trích xuất từ `slidefpt/1.1.pdf`, `1.2.pdf`, `1.3(test).pdf`, `Formula sheet for MAD101 được dùng.pdf` và `TaiLieuOn/1-2.docx`.',
          descriptionEn:
            'Extracted from `slidefpt/1.1.pdf`, `1.2.pdf`, `1.3(test).pdf`, `Formula sheet for MAD101 được dùng.pdf`, and `TaiLieuOn/1-2.docx`.',
          lessons: [
            {
              id: 'les-mad-1-1',
              code: 'MAD-1.1',
              title: 'Luật Tương đương Logic, Lượng từ (∀/∃), Power Set & Hàm Đơn ánh / Song ánh',
              titleEn: 'Logical Equivalences, Quantifiers (∀/∃), Power Sets & Bijections',
              summary:
                'Dịch mệnh đề kéo theo `p → q` ("only if", "sufficient", "necessary"), luật De Morgan cho lượng từ, bẫy `∈` vs `⊆`, công thức `|P(A)| = 2^n` và phân loại hàm.',
              summaryEn:
                'Translate implication `p → q` ("only if", "sufficient", "necessary"), De Morgan’s laws for quantifiers, `∈` vs `⊆` traps, `|P(A)| = 2^n`, and function classifications.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'mad-1-1-prose',
                  type: 'prose',
                  heading: '1. Logic Kéo theo, Lượng từ lồng nhau & Bẫy Tập hợp',
                  headingEn: '1. Implications, Nested Quantifiers & Set Theory Traps',
                  body: 'Theo cẩm nang `1-2.docx` và `1.1.pdf`: mệnh đề `p → q` chỉ **sai (False)** duy nhất khi `p = True` và `q = False`, tương đương với `¬p ∨ q` và phản đảo `¬q → ¬p`. Khi dịch câu tiếng Anh: `"p is sufficient for q"` và `"p only if q"` đều là `p → q`, còn `"p is necessary for q"` là `q → p`. Với tập hợp, luôn phân biệt **`∈`** (phần tử thuộc tập) với **`⊆`** (tập con): tập lũy thừa của tập có `n` phần tử có kích thước `|P(A)| = 2^n`.',
                  bodyEn:
                    'Per `1-2.docx` and `1.1.pdf`: `p → q` is **False** only when `p = True` and `q = False`, equivalent to `¬p ∨ q` and contrapositive `¬q → ¬p`. In English translations: `"p is sufficient for q"` and `"p only if q"` map to `p → q`, whereas `"p is necessary for q"` maps to `q → p`. For sets, distinguish **`∈`** (element) from **`⊆`** (subset): a set of size `n` has power set cardinality `|P(A)| = 2^n`.',
                },
                {
                  id: 'mad-1-1-table',
                  type: 'table',
                  heading: '2. Bảng Luật Tương đương Logic & Lượng từ Trọng tâm (`Formula sheet`)',
                  headingEn: '2. Core Logical Equivalences & Quantifier Laws (`Formula sheet`)',
                  headers: ['Tên luật / Khái niệm', 'Biểu thức tương đương', 'Ghi chú chống bẫy'],
                  headersEn: ['Law / Concept', 'Equivalent Form', 'Trap-Avoidance Note'],
                  rows: [
                    ['Luật De Morgan (Mệnh đề)', '¬(p ∧ q) ≡ ¬p ∨ ¬q ; ¬(p ∨ q) ≡ ¬p ∧ ¬q', 'Đảo dấu ∧ ↔ ∨ khi phá ngoặc ¬'],
                    ['Phép kéo theo & Phản đảo', 'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p', 'Đảo (q → p) KHÔNG tương đương p → q'],
                    ['Phủ định Lượng từ', '¬(∀x P(x)) ≡ ∃x ¬P(x) ; ¬(∃x P(x)) ≡ ∀x ¬P(x)', 'Đổi ∀ ↔ ∃ và phủ định vị từ'],
                    ['Quan hệ Tương đương', 'Phản xạ (Reflexive) + Đối xứng (Symmetric) + Bắc cầu (Transitive)', 'Khác Thứ tự bộ phận (Phản đối xứng)'],
                  ],
                  rowsEn: [
                    ['De Morgan’s Laws', '¬(p ∧ q) ≡ ¬p ∨ ¬q ; ¬(p ∨ q) ≡ ¬p ∧ ¬q', 'Flip ∧ ↔ ∨ when distributing ¬'],
                    ['Implication & Contrapositive', 'p → q ≡ ¬p ∨ q ≡ ¬q → ¬p', 'Converse (q → p) is NOT equivalent to p → q'],
                    ['Negating Quantifiers', '¬(∀x P(x)) ≡ ∃x ¬P(x) ; ¬(∃x P(x)) ≡ ∀x ¬P(x)', 'Flip ∀ ↔ ∃ and negate predicate'],
                    ['Equivalence Relation', 'Reflexive + Symmetric + Transitive', 'Partial Order uses Antisymmetric instead'],
                  ],
                },
                {
                  id: 'mad-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh MAD-1.1 (Logic & Tập hợp)',
                  titleEn: 'Quick Check MAD-1.1 (Logic & Sets)',
                  questions: [
                    {
                      id: 'mad-1-1-q1',
                      prompt: 'Phủ định của mệnh đề lượng từ `∀x (x > 0 → P(x))` là biểu thức nào?',
                      promptEn: 'What is the negation of `∀x (x > 0 → P(x))`?',
                      options: [
                        '∃x (x > 0 ∧ ¬P(x))',
                        '∃x (x > 0 → ¬P(x))',
                        '∀x (x ≤ 0 ∧ ¬P(x))',
                        '∀x ¬P(x)',
                      ],
                      optionsEn: [
                        '∃x (x > 0 ∧ ¬P(x))',
                        '∃x (x > 0 → ¬P(x))',
                        '∀x (x ≤ 0 ∧ ¬P(x))',
                        '∀x ¬P(x)',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem Bảng "2. Bảng Luật Tương đương Logic": `¬∀x (A → B) ≡ ∃x ¬(¬A ∨ B) ≡ ∃x (A ∧ ¬B)`.',
                      explanationEn:
                        'See Table "2. Core Logical Equivalences": `¬∀x (A → B) ≡ ∃x ¬(¬A ∨ B) ≡ ∃x (A ∧ ¬B)`.',
                    },
                  ],
                },
                {
                  id: 'mad-1-1-res',
                  type: 'resources',
                  title: 'Formula Sheet, Slide 1.1–1.3 & Cẩm nang Ch. 1–2 (Documents\\Study)',
                  titleEn: 'Formula Sheet, Slides 1.1–1.3 & Ch. 1–2 Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'mad-formula',
                      label: 'Formula sheet for MAD101 được dùng.pdf',
                      labelEn: 'Formula sheet for MAD101 được dùng.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/Formula sheet for MAD101 được dùng.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-1-1',
                      label: 'slidefpt/1.1.pdf',
                      labelEn: 'slidefpt/1.1.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/1.1.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-1-2',
                      label: 'slidefpt/1.2.pdf',
                      labelEn: 'slidefpt/1.2.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/1.2.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-1-3',
                      label: 'slidefpt/1.3(test).pdf',
                      labelEn: 'slidefpt/1.3(test).pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/1.3(test).pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-doc-12',
                      label: 'TaiLieuOn/1-2.docx',
                      labelEn: 'TaiLieuOn/1-2.docx',
                      relativePath: 'Kỳ 2/(MAD101)/TaiLieuOn/1-2.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-mad-2',
          number: 2,
          title: 'Độ phức tạp Thuật toán (Big-O), Số học Đồng dư (Euclid/Modulo), Quy nạp & Truy hồi',
          titleEn: 'Algorithm Complexity (Big-O), Modular Arithmetic (Euclid), Induction & Recurrences',
          description:
            'Trích xuất từ `slidefpt/2.1.pdf`, `2.2.pdf`, `2.3(ass).pdf`, `3.1.pdf`, `3.2.pdf` và `TaiLieuOn/3-4.docx`.',
          descriptionEn:
            'Extracted from `slidefpt/2.1.pdf`, `2.2.pdf`, `2.3(ass).pdf`, `3.1.pdf`, `3.2.pdf`, and `TaiLieuOn/3-4.docx`.',
          lessons: [
            {
              id: 'les-mad-2-1',
              code: 'MAD-2.1',
              title: 'Phân cấp Big-O, Thuật toán Euclid (GCD), Nghịch đảo Modulo & Hệ thức Truy hồi',
              titleEn: 'Big-O Hierarchy, Euclidean GCD, Modular Inverse & Linear Recurrences',
              summary:
                'Thứ tự tăng trưởng Big-O, giải nhanh `gcd(a, b)` bằng Euclid, tìm nghịch đảo modulo `a^-1 mod m`, quy nạp toán học và giải phương trình đặc trưng truy hồi bậc 2.',
              summaryEn:
                'Big-O growth hierarchy, Euclidean `gcd(a, b)`, modular inverse `a^-1 mod m`, mathematical induction, and solving 2nd-order linear recurrences.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'mad-2-1-prose',
                  type: 'prose',
                  heading: '1. Độ phức tạp Big-O, Đồng dư & Phương trình Đặc trưng Truy hồi',
                  headingEn: '1. Big-O Complexity, Modular Arithmetic & Characteristic Equations',
                  body: 'Theo `3-4.docx` và `2.1.pdf`–`3.2.pdf`: thứ tự tăng trưởng hàm từ nhỏ đến lớn là `O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`. Trong Số học đồng dư, `a ≡ b (mod m)` nghĩa là `m | (a - b)`; thuật toán Euclid tính `gcd(a, b) = gcd(b, a mod b)` và nghịch đảo modulo `x` sao cho `ax ≡ 1 (mod m)` chỉ tồn tại khi `gcd(a, m) = 1`. Với hệ thức truy hồi tuyến tính thuần nhất `a_n = c_1 a_{n-1} + c_2 a_{n-2}`, ta giải phương trình đặc trưng `r^2 - c_1 r - c_2 = 0` để tìm nghiệm tổng quát.',
                  bodyEn:
                    'Per `3-4.docx` and `2.1.pdf`–`3.2.pdf`: the Big-O growth hierarchy is `O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n) < O(n!)`. In modular arithmetic, `a ≡ b (mod m)` means `m | (a - b)`; Euclid’s algorithm computes `gcd(a, b) = gcd(b, a mod b)`, and a modular inverse `ax ≡ 1 (mod m)` exists iff `gcd(a, m) = 1`. For `a_n = c_1 a_{n-1} + c_2 a_{n-2}`, solve `r^2 - c_1 r - c_2 = 0` for the closed-form solution.',
                },
                {
                  id: 'mad-2-1-table',
                  type: 'table',
                  heading: '2. Công thức Trọng tâm Chương 2–3 MAD101',
                  headingEn: '2. Key Formulas for MAD101 Chapters 2–3',
                  headers: ['Chủ đề', 'Công thức / Quy tắc', 'Ví dụ áp dụng'],
                  headersEn: ['Topic', 'Formula / Rule', 'Example'],
                  rows: [
                    ['Big-O', 'O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)', 'Binary Search: O(log n); Merge Sort: O(n log n)'],
                    ['Thuật toán Euclid', 'gcd(a, b) = gcd(b, a mod b) tới khi b = 0', 'gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = 6'],
                    ['Quy nạp toán học', 'Bước cơ sở P(n_0) + Bước quy nạp (P(k) → P(k+1))', 'Chứng minh 1 + 2 + ... + n = n(n+1)/2'],
                    ['Truy hồi bậc 2', 'r_1 != r_2: a_n = α r_1^n + β r_2^n', 'a_n = 5a_{n-1} - 6a_{n-2} → r = 2, 3'],
                  ],
                  rowsEn: [
                    ['Big-O', 'O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n)', 'Binary Search: O(log n); Merge Sort: O(n log n)'],
                    ['Euclidean Algorithm', 'gcd(a, b) = gcd(b, a mod b) until b = 0', 'gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = 6'],
                    ['Math Induction', 'Base case P(n_0) + Inductive step (P(k) → P(k+1))', 'Prove 1 + 2 + ... + n = n(n+1)/2'],
                    ['2nd-Order Recurrence', 'r_1 != r_2: a_n = α r_1^n + β r_2^n', 'a_n = 5a_{n-1} - 6a_{n-2} → r = 2, 3'],
                  ],
                },
                {
                  id: 'mad-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh MAD-2.1 (Big-O & Number Theory)',
                  titleEn: 'Quick Check MAD-2.1 (Big-O & Number Theory)',
                  questions: [
                    {
                      id: 'mad-2-1-q1',
                      prompt: 'Điều kiện cần và đủ để số nguyên `a` có nghịch đảo modulo `m` (`ax ≡ 1 (mod m)`) là gì?',
                      promptEn: 'What is the necessary and sufficient condition for `a` to have a modular inverse modulo `m`?',
                      options: ['gcd(a, m) = 1', 'a chia hết cho m', 'm là số chẵn', 'a > m'],
                      optionsEn: ['gcd(a, m) = 1', 'a is divisible by m', 'm is even', 'a > m'],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 "Độ phức tạp Big-O & Đồng dư": nghịch đảo modulo tồn tại khi và chỉ khi `a` và `m` nguyên tố cùng nhau (`gcd(a, m) = 1`).',
                      explanationEn:
                        'See Section 1 "Big-O & Modular Arithmetic": a modular inverse exists iff `a` and `m` are coprime (`gcd(a, m) = 1`).',
                    },
                  ],
                },
                {
                  id: 'mad-2-1-res',
                  type: 'resources',
                  title: 'Slide 2.1–3.2 & Cẩm nang Ch. 3–4 MAD101 (Documents\\Study)',
                  titleEn: 'Slides 2.1–3.2 & Ch. 3–4 Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'mad-2-1',
                      label: 'slidefpt/2.1.pdf',
                      labelEn: 'slidefpt/2.1.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/2.1.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-2-2',
                      label: 'slidefpt/2.2.pdf',
                      labelEn: 'slidefpt/2.2.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/2.2.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-2-3',
                      label: 'slidefpt/2.3(ass).pdf',
                      labelEn: 'slidefpt/2.3(ass).pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/2.3(ass).pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-3-1',
                      label: 'slidefpt/3.1.pdf',
                      labelEn: 'slidefpt/3.1.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/3.1.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-3-2',
                      label: 'slidefpt/3.2.pdf',
                      labelEn: 'slidefpt/3.2.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/3.2.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-doc-34',
                      label: 'TaiLieuOn/3-4.docx',
                      labelEn: 'TaiLieuOn/3-4.docx',
                      relativePath: 'Kỳ 2/(MAD101)/TaiLieuOn/3-4.docx',
                      ext: 'docx',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: 'ch-mad-3',
          number: 3,
          title: 'Tổ hợp Đếm, Nguyên lý Dirichlet, Lý thuyết Đồ thị & Cây Khung nhỏ nhất',
          titleEn: 'Counting, Pigeonhole Principle, Graph Theory & Minimum Spanning Trees',
          description:
            'Trích xuất từ `slidefpt/4.1.pdf`, `4.2.pdf`, `4.3(test).pdf`, `5.1.pdf` và `TaiLieuOn/5-6.docx`.',
          descriptionEn:
            'Extracted from `slidefpt/4.1.pdf`, `4.2.pdf`, `4.3(test).pdf`, `5.1.pdf`, and `TaiLieuOn/5-6.docx`.',
          lessons: [
            {
              id: 'les-mad-3-1',
              code: 'MAD-3.1',
              title: 'Nguyên lý Chuồng Bồ Câu (Dirichlet), Chu trình Euler/Hamilton, Dijkstra & Prim/Kruskal',
              titleEn: 'Pigeonhole Principle, Euler/Hamilton Circuits, Dijkstra & Prim/Kruskal',
              summary:
                'Phân biệt Chỉnh hợp/Tổ hợp có lặp & không lặp, Nguyên lý Dirichlet `⌈N/k⌉`, định lý bắt tay `∑deg(v) = 2|E|`, điều kiện Euler và cây khung nhỏ nhất (MST).',
              summaryEn:
                'Permutations/Combinations with and without repetition, Pigeonhole `⌈N/k⌉`, Handshaking theorem `∑deg(v) = 2|E|`, Euler criteria, and Prim/Kruskal MST.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'mad-3-1-prose',
                  type: 'prose',
                  heading: '1. Tổ hợp Đếm, Nguyên lý Dirichlet & Đồ thị Euler / Hamilton',
                  headingEn: '1. Counting, Pigeonhole Principle & Euler / Hamilton Graphs',
                  body: 'Theo `5-6.docx` và `4.1.pdf`–`5.1.pdf`: **Nguyên lý Dirichlet (Pigeonhole)** khẳng định nếu xếp `N` vật vào `k` hộp thì có ít nhất một hộp chứa `⌈N/k⌉` vật. Trong Lý thuyết Đồ thị vô hướng `G = (V, E)`, định lý bắt tay phát biểu **`∑ deg(v) = 2|E|`** (số đỉnh bậc lẻ luôn chẵn). Đồ thị liên thông có **Chu trình Euler** (đi qua mọi **cạnh** đúng 1 lần) khi và chỉ khi **mọi đỉnh đều có bậc chẵn**; có **Đường đi Euler** khi có đúng 0 hoặc 2 đỉnh bậc lẻ.',
                  bodyEn:
                    'Per `5-6.docx` and `4.1.pdf`–`5.1.pdf`: the **Pigeonhole Principle** guarantees that placing `N` objects into `k` boxes leaves at least one box with `⌈N/k⌉` objects. In an undirected graph `G = (V, E)`, the Handshaking Theorem states **`∑ deg(v) = 2|E|`** (odd-degree vertices are always even in count). A connected graph has an **Euler Circuit** (traversing every **edge** once) iff **every vertex has even degree**, and an **Euler Path** iff it has 0 or 2 odd-degree vertices.',
                },
                {
                  id: 'mad-3-1-table',
                  type: 'table',
                  heading: '2. Bảng Tổng hợp Tổ hợp & Thuật toán Đồ thị (`4.1`–`5.1`)',
                  headingEn: '2. Counting & Graph Algorithms Summary (`4.1`–`5.1`)',
                  headers: ['Khái niệm / Thuật toán', 'Công thức / Điều kiện', 'Ứng dụng trọng tâm'],
                  headersEn: ['Concept / Algorithm', 'Formula / Condition', 'Core Application'],
                  rows: [
                    ['Tổ hợp không lặp C(n, k)', 'n! / (k!(n - k)!)', 'Chọn tập con k phần tử (không xét thứ tự)'],
                    ['Tổ hợp có lặp (Chia kẹo Euler)', 'C(n + k - 1, k)', 'Số nghiệm nguyên không âm x1 + ... + xn = k'],
                    ['Chu trình Euler vs. Hamilton', 'Euler: mọi đỉnh bậc chẵn | Hamilton: qua mọi đỉnh đúng 1 lần', 'Phân biệt đi qua mọi CẠNH (Euler) vs ĐỈNH (Hamilton)'],
                    ['Dijkstra vs. Prim / Kruskal', 'Dijkstra: đường đi ngắn nhất 1 nguồn | Prim/Kruskal: MST (n-1 cạnh)', 'Tìm cây khung nhỏ nhất (MST) có tổng trọng số min'],
                  ],
                  rowsEn: [
                    ['Combination C(n, k)', 'n! / (k!(n - k)!)', 'Unordered selection of k items from n'],
                    ['Combination w/ Repetition', 'C(n + k - 1, k)', 'Non-negative integer solutions to x1 + ... + xn = k'],
                    ['Euler vs. Hamilton Circuit', 'Euler: all even degrees | Hamilton: visit every vertex once', 'Distinguish every EDGE (Euler) vs every VERTEX (Hamilton)'],
                    ['Dijkstra vs. Prim / Kruskal', 'Dijkstra: single-source shortest path | Prim/Kruskal: MST (n-1 edges)', 'Minimum Spanning Tree (MST) total weight'],
                  ],
                },
                {
                  id: 'mad-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh MAD-3.1 (Counting & Graph Theory)',
                  titleEn: 'Quick Check MAD-3.1 (Counting & Graph Theory)',
                  questions: [
                    {
                      id: 'mad-3-1-q1',
                      prompt: 'Điều kiện cần và đủ để một đa đồ thị liên thông vô hướng có **Chu trình Euler** là gì?',
                      promptEn: 'What is the necessary and sufficient condition for a connected undirected multigraph to have an **Euler Circuit**?',
                      options: [
                        'Mọi đỉnh đều có bậc chẵn',
                        'Mọi đỉnh đều có bậc lẻ',
                        'Đồ thị có đúng 2 đỉnh bậc lẻ',
                        'Đồ thị không có cạnh nào',
                      ],
                      optionsEn: [
                        'Every vertex has even degree',
                        'Every vertex has odd degree',
                        'Exactly 2 vertices have odd degree',
                        'The graph has zero edges',
                      ],
                      correctIndex: 0,
                      explanation:
                        'Xem mục 1 "Đồ thị Euler / Hamilton": Chu trình Euler tồn tại khi và chỉ khi đồ thị liên thông và mọi đỉnh đều có bậc chẵn.',
                      explanationEn:
                        'See Section 1 "Euler / Hamilton Graphs": an Euler Circuit exists iff the connected graph has all vertices of even degree.',
                    },
                  ],
                },
                {
                  id: 'mad-3-1-res',
                  type: 'resources',
                  title: 'Slide 4.1–5.1 & Cẩm nang Ch. 5–6 MAD101 (Documents\\Study)',
                  titleEn: 'Slides 4.1–5.1 & Ch. 5–6 Guide (Documents\\Study)',
                  files: [
                    {
                      id: 'mad-4-1',
                      label: 'slidefpt/4.1.pdf',
                      labelEn: 'slidefpt/4.1.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/4.1.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-4-2',
                      label: 'slidefpt/4.2.pdf',
                      labelEn: 'slidefpt/4.2.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/4.2.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-4-3',
                      label: 'slidefpt/4.3(test).pdf',
                      labelEn: 'slidefpt/4.3(test).pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/4.3(test).pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-5-1',
                      label: 'slidefpt/5.1.pdf',
                      labelEn: 'slidefpt/5.1.pdf',
                      relativePath: 'Kỳ 2/(MAD101)/slidefpt/5.1.pdf',
                      ext: 'pdf',
                    },
                    {
                      id: 'mad-doc-56',
                      label: 'TaiLieuOn/5-6.docx',
                      labelEn: 'TaiLieuOn/5-6.docx',
                      relativePath: 'Kỳ 2/(MAD101)/TaiLieuOn/5-6.docx',
                      ext: 'docx',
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
