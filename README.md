# FPT Study Hub (`coti-study`)

Nền tảng học tập song ngữ (**Tiếng Việt kèm thuật ngữ Anh** ↔ **English with Vietnamese gloss**) cho sinh viên Kỹ thuật Phần mềm Đại học FPT, tổng hợp lộ trình, giáo trình, bài tập Lab/PE, video bài giảng, câu hỏi trắc nghiệm và kho tài liệu gốc từ **Kỳ 1 đến Kỳ 3**.

## Tính năng chính

- **Lộ trình đa học kỳ (Kỳ 1 → Kỳ 3):** Điều hướng trực tiếp từ Trang chủ, Bộ chọn Kỳ, Tổng quan Kỳ và Lộ trình từng môn học (`WED201c`, `PRO192`, `NWC204`, `OSG202`, `MAD101`, `PRF192`, `CEA201`, `MAE101`, `CSI106`, `SSA101`, `CSD201`, `DBI202`, `JPD113`, `LAB211`).
- **Chế độ học song ngữ thông minh (`VI | EN`):** Hiển thị thuật ngữ đối chiếu theo ngữ cảnh với tùy chọn ẩn gọn hoặc mở rộng ngay trong bài đọc.
- **Trình đọc giáo trình chuẩn biên tập & Live Code Sandbox:** Hỗ trợ Markdown có cấu trúc, bảng tra cứu, so sánh Đúng/Sai, chạy thử HTML/CSS/JS trực tiếp và **mở code 1 chạm** sang VS Code, Antigravity, IntelliJ IDEA, NetBeans hoặc Cursor.
- **Tích hợp kho tài liệu & AI Tóm tắt:** Đọc PDF/Markdown/mã nguồn nội bộ từ thư mục `Documents\Study` (tùy biến qua biến môi trường `FPT_STUDY_ROOT`) và sinh tóm tắt/bảng tổng hợp/câu hỏi củng cố qua Gemini API hoặc Ollama cục bộ.
- **Admin Studio & Quick Add:** Tự thêm video bài giảng, câu hỏi trắc nghiệm, khối nội dung hoặc nhập tài liệu mới và lưu nguyên tử về `data/curriculum.json`.

## Cài đặt & Chạy cục bộ

```bash
npm install
npm run dev
```

Ứng dụng chạy mặc định tại **`http://localhost:5180`** (hoặc chạy nhanh trên Windows bằng [Chạy Web Học FPT.bat](Chạy%20Web%20Học%20FPT.bat)).

### Kiểm tra type & đóng gói production

```bash
npm run build
```

## Cấu trúc thư mục chính

- `src/components/`: Shell ứng dụng (`TopBar`, `Sidebar`, `GuestLanding`, `SemesterPicker`, `SemesterHub`, `SubjectRoadmap`, `CommandPalette`, `AuthModal`, `AiSummarizerModal`).
- `src/features/reader/`: Trình đọc bài học và các block nội dung (văn bản, sandbox code, so sánh, video, trắc nghiệm, kho tài liệu).
- `src/features/admin/`: Giao diện quản trị học liệu và modal thêm nhanh.
- `src/data/`: Dữ liệu chương trình hạt giống (`seedCurriculum.ts`, `semesters/ky1.ts` – `ky3.ts`).
- `vite.config.ts`: Plugin API cục bộ cho lưu học liệu, mở IDE, quét `Documents\Study`, xác thực và AI tóm tắt.
