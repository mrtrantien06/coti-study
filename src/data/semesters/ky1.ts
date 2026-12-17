import type { Semester } from '../../types/curriculum';

export const ky1Semester: Semester = {
  id: 'sem-1',
  number: 1,
  name: 'Kỳ 1 (Semester 1)',
  nameEn: 'Semester 1 (Kỳ 1)',
  status: 'completed',
  termLabel: 'Đã hoàn thành • Nền tảng Khoa học Máy tính (CS Foundations)',
  termLabelEn: 'Completed • Computer Science Foundations (Nền tảng Khoa học Máy tính)',
  subjects: [
    // =========================================================================
    // 1. PRF192 - Programming Fundamentals
    // =========================================================================
    {
      id: 'sub-prf192',
      code: 'PRF192',
      name: 'Lập trình C căn bản (Programming Fundamentals)',
      nameEn: 'Programming Fundamentals in C (Lập trình C căn bản)',
      credits: 3,
      accentTag: 'Nền tảng cốt lõi',
      accentTagEn: 'Core Foundation',
      description:
        'Tư duy thuật toán (Algorithmic Thinking), cú pháp C chuẩn, vòng lặp kiểm tra đầu vào (Input Validation), hàm mô-đun (Modular Functions), con trỏ (Pointers), mảng (Arrays), chuỗi (Strings), struct và tập tin nhị phân (Binary File I/O).',
      descriptionEn:
        'Algorithmic thinking (tư duy thuật toán), standard C syntax, input validation loops (vòng lặp kiểm tra đầu vào), modular functions (hàm mô-đun), pointers (con trỏ), arrays (mảng), strings (chuỗi), structs, and binary file I/O (tệp nhị phân).',
      chapters: [
        {
          id: 'ch-prf-1',
          number: 1,
          title: 'Chương 1: Cú pháp C, Biến, Nhập xuất & Cấu trúc Rẽ nhánh / Vòng lặp',
          titleEn: 'Chapter 1: C Syntax, Variables, I/O & Control Flow / Loops (Cú pháp C & Vòng lặp)',
          description:
            'Nền tảng kiểu dữ liệu, toán tử bitwise, câu lệnh điều kiện if...else, vòng lặp for/while và tối ưu kiểm tra số học O(sqrt(n)) từ bài tập thực tế PRF192.',
          descriptionEn:
            'Data types, bitwise operators, if...else branching, for/while loops, and O(sqrt(n)) number-theory optimization from real PRF192 exercises.',
          lessons: [
            {
              id: 'les-prf-1-1',
              code: 'PRF-1.1',
              title: 'Cú pháp C chuẩn, Toán tử Bitwise & Vòng lặp số học (Even/Odd, Prime, Perfect)',
              titleEn: 'Standard C Syntax, Bitwise Operators & Number Loops (Cú pháp C & Vòng lặp)',
              summary:
                'Tổng hợp từ Slot 01–07 và các bài tập Function exercises: kiểm tra chẵn/lẻ bằng bitwise (num & 1), tối ưu vòng lặp i * i <= num cho số nguyên tố (Prime) và số hoàn hảo (Perfect Number).',
              summaryEn:
                'Synthesized from Slots 01–07 and Function exercises: bitwise parity check (num & 1), and i * i <= num loop optimization for Prime and Perfect Numbers.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'prf-1-1-prose',
                  type: 'prose',
                  heading: '1. Kiểu dữ liệu, Đặc tả định dạng (Format Specifiers) & Vòng lặp tối ưu',
                  headingEn: '1. Data Types, Format Specifiers & Loop Optimization (Kiểu dữ liệu & Vòng lặp)',
                  body: 'Trong C chuẩn (`stdio.h`), mọi biến phải khai báo rõ kiểu trước khi dùng (`int`, `float`, `double`, `char`). Khi dùng `scanf()`, bắt buộc truyền địa chỉ `&variable` để hàm ghi trực tiếp vào ô nhớ. Trong `4. Check Even or Odd.c`, phép toán bitwise `!(num & 1)` kiểm tra bit cuối cùng (LSB) nhanh hơn phép chia lấy dư `% 2`. Ở `6. Prime Numbers in an Interval.c` và `9. Perfect Numbers in an Interval.c`, thay vì duyệt `i` từ `2` đến `num - 1` (độ phức tạp O(n)), ta chỉ duyệt `i * i <= num` (O(sqrt(n))) vì mọi ước lớn hơn `sqrt(num)` luôn đi kèm một ước đối ứng `num / i` nhỏ hơn `sqrt(num)`.',
                  bodyEn: 'In standard C (`stdio.h`), variables must be declared with explicit types (`int`, `float`, `double`, `char`). With `scanf()`, always pass the address `&variable` so input writes directly into memory. In `4. Check Even or Odd.c`, bitwise `!(num & 1)` checks the least significant bit (LSB) directly. In `6. Prime Numbers in an Interval.c` and `9. Perfect Numbers in an Interval.c`, iterating `i * i <= num` reduces complexity from O(n) to O(sqrt(n)) because every divisor above `sqrt(num)` pairs with `num / i` below it.'
                },
                {
                  id: 'prf-1-1-table',
                  type: 'table',
                  heading: 'Bảng tổng hợp Đặc tả Định dạng (Format Specifiers) & Quy tắc C cơ bản',
                  headingEn: 'C Format Specifiers & Core Rules Reference (Bảng đặc tả định dạng C)',
                  headers: ['Kiểu dữ liệu (Type)', 'Kích thước chuẩn', 'Đặc tả printf/scanf', 'Lưu ý thực hành (Best Practice)'],
                  headersEn: ['Data Type (Kiểu dữ liệu)', 'Typical Size', 'printf/scanf Specifier', 'Best Practice (Lưu ý)'],
                  rows: [
                    ['int', '4 bytes', '%d', 'Dùng cho số nguyên; tránh tràn số khi nhân i * i (cân nhắc long long nếu num lớn)'],
                    ['float', '4 bytes', '%f (%.2f)', 'Độ chính xác ~6–7 chữ số thập phân; ép kiểu (float)s / n khi chia hai số int'],
                    ['double', '8 bytes', '%lf', 'Dùng %lf trong scanf() và %f hoặc %.2lf trong printf()'],
                    ['char', '1 byte', '%c', 'Thêm khoảng trắng trước " %c" trong scanf() để bỏ qua ký tự Enter (\\n) còn sót'],
                    ['Bitwise & / %', 'Toán tử', 'num & 1 / num % 2', 'num & 1 trả về 1 nếu lẻ, 0 nếu chẵn (hiệu quả với số nguyên không âm)']
                  ],
                  rowsEn: [
                    ['int', '4 bytes', '%d', 'Used for integers; watch overflow in i * i (use long long for large inputs)'],
                    ['float', '4 bytes', '%f (%.2f)', '~6–7 decimal digits precision; cast (float)s / n before integer division'],
                    ['double', '8 bytes', '%lf', 'Use %lf in scanf() and %f or %.2lf in printf()'],
                    ['char', '1 byte', '%c', 'Prefix " %c" in scanf() to skip leftover newline (\\n) in input buffer'],
                    ['Bitwise & / %', 'Operators', 'num & 1 / num % 2', 'num & 1 returns 1 if odd, 0 if even']
                  ]
                },
                {
                  id: 'prf-1-1-code',
                  type: 'code_sandbox',
                  filename: 'EvenOdd_Prime_Perfect.c',
                  language: 'c',
                  description: 'Code thực tế từ 4. Check Even or Odd.c, 6. Prime Numbers in an Interval.c và 9. Perfect Numbers in an Interval.c',
                  descriptionEn: 'Real C code from 4. Check Even or Odd.c, 6. Prime Numbers in an Interval.c, and 9. Perfect Numbers in an Interval.c',
                  code: `#include <stdio.h>

int isEven(int num) {
    return !(num & 1);
}

int isPrime(int num) {
    if (num <= 1) return 0;
    for (int i = 2; i * i <= num; i++) {
        if (num % i == 0) return 0;
    }
    return 1;
}

int isPerfect(int num) {
    if (num <= 1) return 0;
    int sum = 1;
    for (int i = 2; i * i <= num; i++) {
        if (num % i == 0) {
            if (i * i != num)
                sum = sum + i + num / i;
            else
                sum = sum + i;
        }
    }
    return (sum == num);
}

int main() {
    int n = 28;
    printf("%d is %s\\n", n, isEven(n) ? "even" : "odd");
    printf("Primes [1..30]: ");
    for (int i = 1; i <= 30; i++) {
        if (isPrime(i)) printf("%d ", i);
    }
    printf("\\nPerfect numbers [1..500]: ");
    for (int i = 1; i <= 500; i++) {
        if (isPerfect(i)) printf("%d ", i);
    }
    printf("\\n");
    return 0;
}`
                },
                {
                  id: 'prf-1-1-callout',
                  type: 'callout',
                  tone: 'warning',
                  title: 'Lỗi kinh điển khi viết hàm isPerfect() và chia số nguyên',
                  titleEn: 'Classic Pitfalls in isPerfect() & Integer Division (Lỗi hay gặp)',
                  items: [
                    'Nếu `i * i == num` (số chính phương như 36 có ước 6), chỉ được cộng `i` một lần — cộng cả `i + num / i` sẽ bị nhân đôi ước!',
                    'Quên trường hợp biên `num <= 1`: số 1 không phải số nguyên tố (Prime) và cũng không phải số hoàn hảo (Perfect).',
                    'Trong `Workshop1.c`, phép chia `s / n` khi cả hai là `int` sẽ cắt phần thập phân; phải ép kiểu `(float)s / n`.'
                  ],
                  itemsEn: [
                    'When `i * i == num` (perfect square like 36 with divisor 6), add `i` only once — adding both `i + num / i` double-counts it!',
                    'Forgetting boundary `num <= 1`: 1 is neither Prime nor Perfect.',
                    'In `Workshop1.c`, `s / n` performs integer division; cast `(float)s / n` to preserve decimals.'
                  ]
                },
                {
                  id: 'prf-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 1 (PRF192)',
                  titleEn: 'Chapter 1 Quick Check (PRF192)',
                  questions: [
                    {
                      id: 'q-prf-1-1',
                      prompt: 'Trong hàm isPrime(int num), vì sao điều kiện vòng lặp là `i * i <= num` thay vì `i < num`?',
                      promptEn: 'In isPrime(int num), why is the loop condition `i * i <= num` instead of `i < num`?',
                      options: [
                        'Để giảm độ phức tạp từ O(n) xuống O(sqrt(n)) vì ước lớn hơn sqrt(num) luôn có ước đối ứng nhỏ hơn',
                        'Để tránh lỗi chia cho 0 khi num = 1',
                        'Vì ngôn ngữ C không cho phép so sánh i < num trong vòng lặp for',
                        'Để hàm luôn trả về 1 với mọi số chẵn'
                      ],
                      optionsEn: [
                        'To reduce complexity from O(n) to O(sqrt(n)) since any divisor > sqrt(num) pairs with one <= sqrt(num)',
                        'To avoid division by zero when num = 1',
                        'Because C does not allow i < num in for loops',
                        'So the function always returns 1 for even numbers'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: Nếu num có ước a > sqrt(num), thì b = num / a < sqrt(num) cũng là ước của num. Do đó chỉ cần kiểm tra đến sqrt(num) là đủ.',
                      explanationEn: 'See Section 1: If num has a divisor a > sqrt(num), then b = num / a < sqrt(num) is also a divisor, so checking up to sqrt(num) is sufficient.'
                    },
                    {
                      id: 'q-prf-1-2',
                      prompt: 'Biểu thức `!(num & 1)` trong `4. Check Even or Odd.c` trả về `1` khi nào?',
                      promptEn: 'When does `!(num & 1)` in `4. Check Even or Odd.c` return `1`?',
                      options: [
                        'Khi num là số chẵn (bit cuối cùng bằng 0)',
                        'Khi num là số lẻ (bit cuối cùng bằng 1)',
                        'Khi num bằng 1',
                        'Khi num là số âm'
                      ],
                      optionsEn: [
                        'When num is even (least significant bit is 0)',
                        'When num is odd (least significant bit is 1)',
                        'When num equals 1',
                        'When num is negative'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem code sandbox: Số chẵn có bit cuối bằng 0 nên `num & 1` bằng `0`, phủ định `!0` cho kết quả `1` (true).',
                      explanationEn: 'See code sandbox: Even numbers have LSB = 0, so `num & 1` is `0`, and `!0` evaluates to `1` (true).'
                    }
                  ]
                },
                {
                  id: 'prf-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 1 PRF192 (Documents\\Study)',
                  titleEn: 'PRF192 Chapter 1 Source Files',
                  files: [
                    {
                      id: 'prf-res-c-pdf',
                      label: 'Giáo trình C_Programming (PDF)',
                      labelEn: 'C_Programming Textbook (PDF)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/66d18e92e85918746a8eba9a_C_Programming.pdf',
                      ext: 'pdf',
                      sizeLabel: '305 KB'
                    },
                    {
                      id: 'prf-res-even',
                      label: '4. Check Even or Odd.c',
                      labelEn: '4. Check Even or Odd.c',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Function exercises/4. Check Even or Odd.c',
                      ext: 'code',
                      sizeLabel: '1 KB'
                    },
                    {
                      id: 'prf-res-prime',
                      label: '6. Prime Numbers in an Interval.c',
                      labelEn: '6. Prime Numbers in an Interval.c',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Function exercises/6. Prime Numbers in an Interval.c',
                      ext: 'code',
                      sizeLabel: '1 KB'
                    },
                    {
                      id: 'prf-res-perfect',
                      label: '9. Perfect Numbers in an Interval.c',
                      labelEn: '9. Perfect Numbers in an Interval.c',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Function exercises/9. Perfect Numbers in an Interval.c',
                      ext: 'code',
                      sizeLabel: '1 KB'
                    },
                    {
                      id: 'prf-res-slide-logics',
                      label: 'Slide Slot 05-06-07: Basic Logics (PPTX)',
                      labelEn: 'Slide Slot 05-06-07: Basic Logics (PPTX)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Slides/Slot_05_06_07_Basic_Logics.pptx',
                      ext: 'pptx',
                      sizeLabel: '1872 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-prf-2',
          number: 2,
          title: 'Chương 2: Hàm, Con trỏ (Pointers), Mảng 1 chiều & Xử lý Chuỗi',
          titleEn: 'Chapter 2: Functions, Pointers, 1D Arrays & String Processing (Hàm, Con trỏ & Chuỗi)',
          description:
            'Thiết kế chương trình mô-đun từ Workshop1.c và workshop2.c, truyền tham chiếu qua con trỏ (Pass-by-Reference), cấp phát động malloc() và thao tác mảng/chuỗi C.',
          descriptionEn:
            'Modular program design from Workshop1.c & workshop2.c, pass-by-reference via pointers, malloc() dynamic allocation, and C array/string manipulation.',
          lessons: [
            {
              id: 'les-prf-2-1',
              code: 'PRF-2.1',
              title: 'Hàm mô-đun (Workshop 1 & 2), Con trỏ (Pointers) & Mảng / Chuỗi trong C',
              titleEn: 'Modular Functions (Workshops 1 & 2), Pointers & Arrays/Strings in C',
              summary:
                'Phân tích cấu trúc hàm trong workshop2.c (inputSalary, calculateAllowance, calculateTax, calculateNetIncome), cơ chế con trỏ *p / &x và các lỗi con trỏ hay gặp.',
              summaryEn:
                'Analyze modular functions in workshop2.c (inputSalary, calculateAllowance, calculateTax, calculateNetIncome), pointer mechanics *p / &x, and common pointer bugs.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'prf-2-1-prose',
                  type: 'prose',
                  heading: '1. Tách hàm mô-đun (Workshops 1–2) & Cơ chế Con trỏ (Pointers)',
                  headingEn: '1. Modular Functions (Workshops 1–2) & Pointer Mechanics (Hàm & Con trỏ)',
                  body: 'Trong `Workshop1.c`, vòng lặp `while (n < 1)` và `while (p < 0 || p > 10)` bảo vệ dữ liệu đầu vào trước khi cộng dồn điểm và đếm số sinh viên đạt (`p >= 5`). Sang `workshop2.c`, nghiệp vụ tính lương nhân viên được tách thành 4 hàm độc lập: `inputSalary()`, `calculateAllowance()` (25% nếu < 6tr, 15% nếu <= 15tr, 10% nếu > 15tr), `calculateTax()` (10% phần vượt 8tr), và `calculateNetIncome()`. Khi cần hàm thay đổi giá trị biến gốc bên ngoài (như `swap(&a, &b)`) hoặc làm việc với mảng lớn / cấp phát động (`malloc`), ta dùng con trỏ `int *p` lưu địa chỉ ô nhớ (`&x`) và giải tham chiếu `*p` để đọc/ghi.',
                  bodyEn: 'In `Workshop1.c`, `while (n < 1)` and `while (p < 0 || p > 10)` validate input before accumulating class totals and pass counts (`p >= 5`). In `workshop2.c`, payroll logic is split into 4 modular functions: `inputSalary()`, `calculateAllowance()` (25% if < 6M, 15% if <= 15M, 10% otherwise), `calculateTax()` (10% above 8M), and `calculateNetIncome()`. When a function must mutate caller variables (e.g., `swap(&a, &b)`) or manage dynamic memory (`malloc`), pointers `int *p` store memory addresses (`&x`) and dereference via `*p`.'
                },
                {
                  id: 'prf-2-1-comp',
                  type: 'comparison',
                  heading: 'So sánh Con trỏ Sai vs Đúng (Pass-by-Value vs Pass-by-Reference)',
                  headingEn: 'Wrong vs Right Pointer Usage (So sánh Con trỏ Sai & Đúng)',
                  leftTitle: 'Sai: Truyền tham trị & Con trỏ chưa khởi tạo',
                  leftTitleEn: 'Wrong: Pass-by-Value & Uninitialized Pointer',
                  leftVariant: 'wrong',
                  leftCode: `void swapWrong(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp; // Chi doi ban sao!
}
int *p; // Wild pointer!
*p = 10; // Crash / Undefined Behavior`,
                  leftPoints: [
                    'Hàm `swapWrong(a, b)` chỉ hoán đổi bản sao cục bộ, biến gốc trong `main()` không đổi.',
                    'Con trỏ `int *p` chưa gán địa chỉ hợp lệ mà ghi `*p = 10` gây lỗi Segmentation Fault.'
                  ],
                  leftPointsEn: [
                    '`swapWrong(a, b)` only swaps local copies; caller variables remain unchanged.',
                    'Dereferencing an uninitialized wild pointer `*p = 10` causes Segmentation Fault.'
                  ],
                  rightTitle: 'Đúng: Truyền địa chỉ (&) & Khởi tạo NULL / địa chỉ hợp lệ',
                  rightTitleEn: 'Right: Pass Address (&) & Initialize Pointer',
                  rightVariant: 'right',
                  rightCode: `void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
int x = 5, y = 10;
swap(&x, &y); // x=10, y=5`,
                  rightPoints: [
                    'Truyền `&x, &y` và thao tác qua `*a, *b` thay đổi trực tiếp ô nhớ của biến gốc.',
                    'Luôn khởi tạo con trỏ bằng địa chỉ biến (`&x`), `malloc()`, hoặc `NULL` trước khi dùng.'
                  ],
                  rightPointsEn: [
                    'Passing `&x, &y` and dereferencing `*a, *b` mutates the original memory locations.',
                    'Always initialize pointers with `&x`, `malloc()`, or `NULL` before use.'
                  ]
                },
                {
                  id: 'prf-2-1-code',
                  type: 'code_sandbox',
                  filename: 'Workshop1_And_Workshop2_Modular.c',
                  language: 'c',
                  description: 'Trích xuất logic chuẩn từ Workshop1.c và workshop2.c (Payroll & Input Validation)',
                  descriptionEn: 'Real modular C code extracted from Workshop1.c and workshop2.c',
                  code: `#include <stdio.h>

float calculateAllowance(float basic_salary) {
    if (basic_salary < 6000000) return basic_salary * 0.25f;
    else if (basic_salary <= 15000000) return basic_salary * 0.15f;
    else return basic_salary * 0.10f;
}

float calculateTax(float total_income) {
    if (total_income > 8000000) {
        return (total_income - 8000000) * 0.10f;
    }
    return 0.0f;
}

float calculateNetIncome(float basic_salary, float allowance, float tax) {
    return basic_salary + allowance - tax;
}

void reverseArray(int *arr, int n) {
    int *left = arr;
    int *right = arr + n - 1;
    while (left < right) {
        int tmp = *left;
        *left = *right;
        *right = tmp;
        left++;
        right--;
    }
}

int main() {
    float basic = 10000000;
    float allow = calculateAllowance(basic);
    float tax = calculateTax(basic + allow);
    float net = calculateNetIncome(basic, allow, tax);
    printf("Basic: %.0f | Allowance: %.0f | Tax: %.0f | Net: %.0f\\n",
           basic, allow, tax, net);

    int a[5] = {10, 20, 30, 40, 50};
    reverseArray(a, 5);
    printf("Reversed array: ");
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    return 0;
}`
                },
                {
                  id: 'prf-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 2 (PRF192)',
                  titleEn: 'Chapter 2 Quick Check (PRF192)',
                  questions: [
                    {
                      id: 'q-prf-2-1',
                      prompt: 'Trong `workshop2.c`, nếu `basic_salary = 10,000,000`, mức phụ cấp (allowance) và thuế (tax) lần lượt là bao nhiêu?',
                      promptEn: 'In `workshop2.c`, if `basic_salary = 10,000,000`, what are the allowance and tax?',
                      options: [
                        'Allowance = 1,500,000 (15%); Tax = 350,000 (10% của phần vượt 8,000,000)',
                        'Allowance = 2,500,000 (25%); Tax = 450,000',
                        'Allowance = 1,000,000 (10%); Tax = 300,000',
                        'Allowance = 1,500,000; Tax = 0'
                      ],
                      optionsEn: [
                        'Allowance = 1,500,000 (15%); Tax = 350,000 (10% of excess over 8,000,000)',
                        'Allowance = 2,500,000 (25%); Tax = 450,000',
                        'Allowance = 1,000,000 (10%); Tax = 300,000',
                        'Allowance = 1,500,000; Tax = 0'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem code `workshop2.c`: 10,000,000 <= 15,000,000 nên phụ cấp 15% = 1,500,000. Tổng thu nhập = 11,500,000 > 8,000,000 nên thuế = (11,500,000 - 8,000,000) * 10% = 350,000.',
                      explanationEn: 'See `workshop2.c`: 10,000,000 <= 15,000,000 gives 15% allowance = 1,500,000. Total income = 11,500,000 > 8,000,000 gives tax = 3,500,000 * 10% = 350,000.'
                    },
                    {
                      id: 'q-prf-2-2',
                      prompt: 'Chuỗi ký tự (String) trong C kết thúc bằng ký tự đặc biệt nào?',
                      promptEn: 'Which special character terminates a C string?',
                      options: [
                        "Ký tự null '\\0' (ASCII 0)",
                        "Ký tự xuống dòng '\\n'",
                        'Ký tự khoảng trắng',
                        'EOF (-1)'
                      ],
                      optionsEn: [
                        "Null terminator '\\0' (ASCII 0)",
                        "Newline '\\n'",
                        'Space character',
                        'EOF (-1)'
                      ],
                      correctIndex: 0,
                      explanation: "Mọi hàm thư viện <string.h> như strlen, strcpy, strcmp đều dựa vào ký tự kết thúc '\\0' để xác định điểm dừng của chuỗi.",
                      explanationEn: "Standard <string.h> functions (strlen, strcpy, strcmp) rely on '\\0' to detect the end of a string."
                    }
                  ]
                },
                {
                  id: 'prf-2-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 2 PRF192 (Workshops & Slides)',
                  titleEn: 'PRF192 Chapter 2 Source Files',
                  files: [
                    {
                      id: 'prf-res-ws1',
                      label: 'Workshop1.c (Thống kê điểm lớp)',
                      labelEn: 'Workshop1.c (Class Score Stats)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/bt/Workshop1.c',
                      ext: 'code',
                      sizeLabel: '1 KB'
                    },
                    {
                      id: 'prf-res-ws2',
                      label: 'workshop2.c (Tính lương & thuế)',
                      labelEn: 'workshop2.c (Salary & Tax)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/bt/workshop2.c',
                      ext: 'code',
                      sizeLabel: '4 KB'
                    },
                    {
                      id: 'prf-res-ptr-slide',
                      label: 'Slide Slot 10: Pointers (PPTX)',
                      labelEn: 'Slide Slot 10: Pointers (PPTX)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Slides/Slot_10_Pointers.pptx',
                      ext: 'pptx',
                      sizeLabel: '1220 KB'
                    },
                    {
                      id: 'prf-res-str-slide',
                      label: 'Slide Slot 16-17-18: Strings (PPTX)',
                      labelEn: 'Slide Slot 16-17-18: Strings (PPTX)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Slides/Slot_16_17_18_Strings.pptx',
                      ext: 'pptx',
                      sizeLabel: '1607 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-prf-3',
          number: 3,
          title: 'Chương 3: Cấu trúc struct, Tập tin (File I/O) & Tổng ôn Đề thi thử PE/FE',
          titleEn: 'Chapter 3: Structs, File I/O & PE/FE Practice Exam Review (Struct, File & Đề PE)',
          description:
            'Quản lý dữ liệu có cấu trúc với struct và tệp nhị phân (fwrite/fread) từ Assignment_Option1.docx cùng các dạng bài kinh điển trong PRF192_Đề test thử 1 & 2.',
          descriptionEn:
            'Managing structured records with struct and binary files (fwrite/fread) from Assignment_Option1.docx, plus classic problems from PRF192 Practice Tests 1 & 2.',
          lessons: [
            {
              id: 'les-prf-3-1',
              code: 'PRF-3.1',
              title: 'Struct, Binary File I/O (Assignment) & Luyện đề PE PRF192 (Đề 1–2)',
              titleEn: 'Structs, Binary File I/O (Assignment) & PRF192 PE Mock Exams',
              summary:
                'Tổng hợp mô hình CRUD trên file nhị phân `products.dat` (`struct Product` trong `Assignment_Option1.docx`) và 10 dạng bài thi PE 85 phút (`isPalindrome`, `malloc`, tìm phần tử nhỏ thứ 2/3, ma trận 3x3, `struct Student/Book`).',
              summaryEn:
                'Covers binary-file CRUD (`struct Product` in `Assignment_Option1.docx`) and the 10-question 85-minute PE exam patterns (`isPalindrome`, `malloc`, 2nd/3rd smallest, 3x3 matrix, `struct Student/Book`).',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'prf-3-1-prose',
                  type: 'prose',
                  heading: '1. Struct & File nhị phân (Binary File I/O) trong Assignment_Option1',
                  headingEn: '1. Structs & Binary File I/O in Assignment_Option1 (Struct & Tệp nhị phân)',
                  body: 'Trong `Assignment_Option1.docx`, hệ thống quản lý sản phẩm dùng `struct Product` (`product_id`, `product_name`, `price`, `quantity`) lưu trữ xuống tập tin nhị phân với các chế độ `"wb"` (ghi mới/ghi đè), `"ab"` (thêm mới cuối file), `"rb"` (đọc hiển thị toàn bộ) và `"rb+"` (đọc và ghi đè tại vị trí bản ghi cần sửa bằng `fseek()`). Song song đó, `PRF192_Đề test thử 1.docx` và `2.docx` kiểm tra 10 câu trong 85 phút: từ vòng lặp cơ bản, `isPalindrome()`, hoán đổi không biến phụ bằng con trỏ, cấp phát động `malloc(5 * sizeof(int))`, xử lý chuỗi (đổi hoa/thường, đếm từ), ma trận 3x3 (tổng hàng/cột, nhân ma trận), đến `struct Student` và `struct Book`.',
                  bodyEn: 'In `Assignment_Option1.docx`, the product inventory system uses `struct Product` (`product_id`, `product_name`, `price`, `quantity`) persisted to a binary file with `"wb"` (overwrite), `"ab"` (append), `"rb"` (read all), and `"rb+"` (update in-place via `fseek()`). Meanwhile, `PRF192_Đề test thử 1.docx` and `2.docx` test 10 problems in 85 minutes: loops, `isPalindrome()`, pointer swap without temp variable, `malloc(5 * sizeof(int))`, string case/word counting, 3x3 matrix operations, and `struct Student` / `struct Book`.'
                },
                {
                  id: 'prf-3-1-code',
                  type: 'code_sandbox',
                  filename: 'Struct_BinaryFile_And_PE_Pattern.c',
                  language: 'c',
                  description: 'Mẫu struct + Binary File I/O (Assignment_Option1) và isPalindrome (Đề test thử 1)',
                  descriptionEn: 'Struct + Binary File I/O pattern (Assignment_Option1) & isPalindrome (Mock Exam 1)',
                  code: `#include <stdio.h>
#include <string.h>

typedef struct {
    int product_id;
    char product_name[50];
    float price;
    int quantity;
} Product;

int isPalindrome(int num) {
    int orig = num, rev = 0;
    while (num > 0) {
        rev = rev * 10 + num % 10;
        num /= 10;
    }
    return orig == rev;
}

void saveProductBinary(const char *filename, Product p) {
    FILE *fp = fopen(filename, "ab");
    if (fp == NULL) {
        printf("Cannot open file!\\n");
        return;
    }
    fwrite(&p, sizeof(Product), 1, fp);
    fclose(fp);
}

int main() {
    printf("12321 palindrome? %d\\n", isPalindrome(12321));
    Product p = {101, "Mechanical Keyboard", 79.5f, 15};
    printf("Product #%d: %s - $%.2f (Qty: %d)\\n",
           p.product_id, p.product_name, p.price, p.quantity);
    return 0;
}`
                },
                {
                  id: 'prf-3-1-table',
                  type: 'table',
                  heading: 'Ma trận 10 dạng bài thi thử PE PRF192 (85 phút)',
                  headingEn: 'PRF192 PE 10-Question Exam Matrix (85 Minutes)',
                  headers: ['Câu', 'Chủ đề trọng tâm (Đề 1 & Đề 2)', 'Kỹ thuật C cần nhớ'],
                  headersEn: ['Q#', 'Core Topic (Mock 1 & 2)', 'Key C Technique'],
                  rows: [
                    ['Q1–Q3', 'Nhập xuất, chẵn/lẻ, năm nhuận, tổng chữ số', 'Ép kiểu float, năm nhuận (y%4==0 && y%100!=0) || y%400==0'],
                    ['Q4–Q5', 'isPalindrome(), power(), swap con trỏ, malloc(5)', 'Luôn kiểm tra ptr != NULL và free(ptr) sau khi dùng'],
                    ['Q6', 'Đổi chữ thường -> hoa / Đếm số từ trong chuỗi', 'Dùng fgets() hoặc xóa \\n; kiểm tra khoảng trắng chuyển trạng thái'],
                    ['Q7–Q9', 'Đảo ngược mảng, ma trận 3x3, phần tử nhỏ thứ 2/3', 'Không dùng mảng phụ: hoán đổi i và n-1-i; theo dõi min1, min2, min3'],
                    ['Q10', 'struct Student (3 điểm) / struct Book (giá cao nhất)', 'Dùng mảng struct, getchar() trước fgets() nếu xen kẽ scanf()']
                  ],
                  rowsEn: [
                    ['Q1–Q3', 'I/O, even/odd, leap year, sum of digits', 'Float cast, leap year (y%4==0 && y%100!=0) || y%400==0'],
                    ['Q4–Q5', 'isPalindrome(), power(), pointer swap, malloc(5)', 'Check ptr != NULL and call free(ptr) when done'],
                    ['Q6', 'Lowercase to uppercase / Word count in string', 'Use fgets(), strip trailing \\n, track space-to-word transitions'],
                    ['Q7–Q9', 'In-place array reverse, 3x3 matrix, 2nd/3rd smallest', 'Swap i with n-1-i; track distinct min1, min2, min3'],
                    ['Q10', 'struct Student (3 scores) / struct Book (max price)', 'Array of structs; clear input buffer between scanf() and fgets()']
                  ]
                },
                {
                  id: 'prf-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 3 (PRF192)',
                  titleEn: 'Chapter 3 Quick Check (PRF192)',
                  questions: [
                    {
                      id: 'q-prf-3-1',
                      prompt: 'Trong `Assignment_Option1.docx`, để thêm bản ghi `struct Product` vào cuối file nhị phân mà không xóa dữ liệu cũ, ta mở file với mode nào?',
                      promptEn: 'In `Assignment_Option1.docx`, which fopen() mode appends a `struct Product` record to a binary file without erasing existing data?',
                      options: ['"ab"', '"wb"', '"rb"', '"w+"'],
                      optionsEn: ['"ab"', '"wb"', '"rb"', '"w+"'],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: `"wb"` và `"w+"` sẽ ghi đè/xóa nội dung file cũ; `"rb"` chỉ đọc; `"ab"` (append binary) ghi tiếp vào cuối file nhị phân.',
                      explanationEn: 'See Section 1: `"wb"` and `"w+"` truncate existing content; `"rb"` is read-only; `"ab"` appends to a binary file.'
                    },
                    {
                      id: 'q-prf-3-2',
                      prompt: 'Khi dùng `malloc(5 * sizeof(int))` trong Câu 5 Đề test thử 2, bước nào bắt buộc trước khi kết thúc hàm `main()`?',
                      promptEn: 'When using `malloc(5 * sizeof(int))` in Mock Exam 2 Q5, what is required before `main()` exits?',
                      options: [
                        'Gọi `free(ptr)` để giải phóng bộ nhớ heap',
                        'Gọi `fclose(ptr)`',
                        'Gán `ptr = 0` mà không cần `free()`',
                        'Không cần làm gì vì C có Garbage Collector'
                      ],
                      optionsEn: [
                        'Call `free(ptr)` to release heap memory',
                        'Call `fclose(ptr)`',
                        'Set `ptr = 0` without calling `free()`',
                        'Nothing, because C has a Garbage Collector'
                      ],
                      correctIndex: 0,
                      explanation: 'C không có Garbage Collector; mọi vùng nhớ cấp phát bằng `malloc/calloc` phải được giải phóng bằng `free(ptr)` để tránh rò rỉ bộ nhớ (memory leak).',
                      explanationEn: 'C has no Garbage Collector; dynamically allocated heap memory must be released with `free(ptr)` to prevent memory leaks.'
                    }
                  ]
                },
                {
                  id: 'prf-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 3 PRF192 (Assignment & Đề PE)',
                  titleEn: 'PRF192 Chapter 3 Source Files',
                  files: [
                    {
                      id: 'prf-res-asg1',
                      label: 'Assignment_Option1.docx (Product Binary File CRUD)',
                      labelEn: 'Assignment_Option1.docx (Product Binary File CRUD)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Assignments/Assignment_Option1.docx',
                      ext: 'docx',
                      sizeLabel: '215 KB'
                    },
                    {
                      id: 'prf-res-pe1',
                      label: 'PRF192_Đề test thử 1.docx',
                      labelEn: 'PRF192_Đề test thử 1.docx (Mock Exam 1)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/PRE_PE_PRF192/PRF192_Đề test thử 1.docx',
                      ext: 'docx',
                      sizeLabel: '16 KB'
                    },
                    {
                      id: 'prf-res-pe2',
                      label: 'PRF192_Đề test thử 2.docx',
                      labelEn: 'PRF192_Đề test thử 2.docx (Mock Exam 2)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/PRE_PE_PRF192/PRF192_Đề test thử 2.docx',
                      ext: 'docx',
                      sizeLabel: '18 KB'
                    },
                    {
                      id: 'prf-res-files-slide',
                      label: 'Slide Slot 19-20: Files (PPTX)',
                      labelEn: 'Slide Slot 19-20: Files (PPTX)',
                      relativePath: 'Kỳ 1/(PRF192)-Programming Fundamentals/Slides/Slot_19_20_Files.pptx',
                      ext: 'pptx',
                      sizeLabel: '1770 KB'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 2. CEA201 - Computer Organization and Architecture
    // =========================================================================
    {
      id: 'sub-cea201',
      code: 'CEA201',
      name: 'Tổ chức & Kiến trúc Máy tính (Computer Organization & Architecture)',
      nameEn: 'Computer Organization and Architecture (Tổ chức & Kiến trúc Máy tính)',
      credits: 3,
      accentTag: 'Phần cứng & Hợp ngữ',
      accentTagEn: 'Hardware & Assembly',
      description:
        'Kiến trúc Von Neumann, đánh giá hiệu năng (CPI, Amdahl), hệ thống Bus & Cache Mapping (Direct, Associative, Set-Associative), Bộ nhớ & I/O, Số học IEEE 754, Tập lệnh Pipeline, MARIE Simulator và lập trình hợp ngữ MASM32.',
      descriptionEn:
        'Von Neumann architecture, performance metrics (CPI, Amdahl), System Bus & Cache Mapping (Direct, Associative, Set-Associative), Memory & I/O, IEEE 754 arithmetic, Instruction Sets & Pipeline, MARIE Simulator, and MASM32 Assembly.',
      chapters: [
        {
          id: 'ch-cea-1',
          number: 1,
          title: 'Chương 1: Tiến hóa Máy tính, Hiệu năng, Bus Hệ thống & Bộ nhớ Cache',
          titleEn: 'Chapter 1: Computer Evolution, Performance, System Bus & Cache Memory',
          description:
            'Tổng hợp từ CH01–CH05-COA11e.pptx và CacheSimulator Guide.pdf: Cấu trúc vs Chức năng, định luật Amdahl, nguyên lý cục bộ (Locality) và 3 cơ chế ánh xạ Cache.',
          descriptionEn:
            'From CH01–CH05-COA11e.pptx and CacheSimulator Guide.pdf: Structure vs Function, Amdahl’s Law, Principle of Locality, and 3 Cache Mapping techniques.',
          lessons: [
            {
              id: 'les-cea-1-1',
              code: 'CEA-1.1',
              title: 'Kiến trúc Máy tính, Hiệu năng CPU & Ánh xạ Bộ nhớ Cache (Cache Mapping)',
              titleEn: 'Computer Architecture, CPU Performance & Cache Mapping (Kiến trúc & Cache)',
              summary:
                'Phân biệt Architecture vs Organization (CH01), công thức CPU Time / CPI / Amdahl (CH02), Bus hệ thống (CH03) và bảng so sánh Direct / Associative / Set-Associative Cache (CH04–CH05).',
              summaryEn:
                'Distinguish Architecture vs Organization (CH01), CPU Time / CPI / Amdahl formulas (CH02), System Bus (CH03), and Direct / Associative / Set-Associative Cache comparison (CH04–CH05).',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'cea-1-1-prose',
                  type: 'prose',
                  heading: '1. Structure & Function, Hiệu năng CPU và Nguyên lý Cục bộ (Locality)',
                  headingEn: '1. Structure & Function, CPU Performance & Principle of Locality',
                  body: 'Theo `CH01-COA11e.pptx`, **Computer Architecture** (Kiến trúc) là những thuộc tính nhìn thấy bởi lập trình viên (tập lệnh, số bit biểu diễn dữ liệu, cơ chế I/O), còn **Computer Organization** (Tổ chức) là phần cứng thực thi bên dưới (tín hiệu điều khiển, giao tiếp, công nghệ bộ nhớ). Máy tính có 4 chức năng cơ bản: xử lý dữ liệu, lưu trữ dữ liệu, di chuyển dữ liệu và điều khiển. Trong `CH04-COA11e.pptx`, bộ nhớ phân cấp khai thác **Principle of Locality** gồm **Temporal Locality** (cục bộ thời gian: dữ liệu vừa truy cập có xu hướng dùng lại sớm như biến đếm vòng lặp) và **Spatial Locality** (cục bộ không gian: dữ liệu ở địa chỉ lân cận có xu hướng được truy cập tiếp theo như phần tử mảng).',
                  bodyEn: 'Per `CH01-COA11e.pptx`, **Computer Architecture** covers programmer-visible attributes (instruction set, data bit widths, I/O mechanisms), while **Computer Organization** covers operational hardware units and interconnections. A computer performs 4 core functions: data processing, data storage, data movement, and control. In `CH04-COA11e.pptx`, memory hierarchy leverages the **Principle of Locality**: **Temporal Locality** (recently accessed items are likely reused soon, e.g., loop counters) and **Spatial Locality** (nearby addresses are likely accessed soon, e.g., array elements).'
                },
                {
                  id: 'cea-1-1-callout',
                  type: 'callout',
                  tone: 'info',
                  title: 'Công thức Hiệu năng CPU & Cache Hit/Miss (CH02 & CH04)',
                  titleEn: 'CPU Performance & Cache Hit/Miss Formulas (Công thức Hiệu năng)',
                  items: [
                    'CPU Time = Instruction Count (IC) × CPI × Clock Cycle Time = (IC × CPI) / Clock Rate.',
                    'Định luật Amdahl (Speedup): S = 1 / [(1 - f) + f / k], với f là tỉ lệ phần được tăng tốc và k là hệ số tăng tốc.',
                    'Average Memory Access Time (AMAT) = Hit Time + (Miss Rate × Miss Penalty).'
                  ],
                  itemsEn: [
                    'CPU Time = Instruction Count (IC) × CPI × Clock Cycle Time = (IC × CPI) / Clock Rate.',
                    'Amdahl’s Law (Speedup): S = 1 / [(1 - f) + f / k], where f is the enhanced fraction and k is speedup factor.',
                    'Average Memory Access Time (AMAT) = Hit Time + (Miss Rate × Miss Penalty).'
                  ]
                },
                {
                  id: 'cea-1-1-table',
                  type: 'table',
                  heading: 'So sánh 3 cơ chế Ánh xạ Cache (CH05-COA11e & CacheSimulator Guide)',
                  headingEn: 'Comparison of 3 Cache Mapping Functions (So sánh Ánh xạ Cache)',
                  headers: ['Cơ chế (Mapping)', 'Chia trường Địa chỉ (Address Fields)', 'Ưu điểm (Pros)', 'Nhược điểm (Cons)'],
                  headersEn: ['Mapping Function', 'Address Fields', 'Pros (Ưu điểm)', 'Cons (Nhược điểm)'],
                  rows: [
                    ['Direct Mapping (Ánh xạ trực tiếp)', 'Tag | Line (Index) | Word (Offset)', 'Đơn giản, phần cứng rẻ, tra cứu O(1)', 'Xung đột cao (Thrashing) nếu 2 block cùng ánh xạ vào 1 Line'],
                    ['Fully Associative (Kết hợp đầy đủ)', 'Tag | Word (Offset)', 'Linh hoạt nhất, không xung đột ánh xạ', 'Phải so sánh Tag song song trên mọi Line -> mạch đắt, chậm'],
                    ['k-Way Set-Associative (Tập kết hợp)', 'Tag | Set | Word (Offset)', 'Cân bằng giữa tốc độ và tỉ lệ Hit (thường 2-way, 4-way, 8-way)', 'Cần thuật toán thay thế (LRU, FIFO, Random) trong mỗi Set']
                  ],
                  rowsEn: [
                    ['Direct Mapping', 'Tag | Line (Index) | Word (Offset)', 'Simple hardware, O(1) lookup', 'High conflict misses (thrashing) if blocks map to the same Line'],
                    ['Fully Associative', 'Tag | Word (Offset)', 'Maximum flexibility, zero mapping conflict', 'Parallel Tag comparison across all lines is costly'],
                    ['k-Way Set-Associative', 'Tag | Set | Word (Offset)', 'Best balance of speed and hit rate (2/4/8-way)', 'Requires replacement policy (LRU, FIFO, Random) per Set']
                  ]
                },
                {
                  id: 'cea-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 1 (CEA201)',
                  titleEn: 'Chapter 1 Quick Check (CEA201)',
                  questions: [
                    {
                      id: 'q-cea-1-1',
                      prompt: 'Việc truy cập tuần tự các phần tử `a[0], a[1], a[2]...` của một mảng thể hiện loại cục bộ nào?',
                      promptEn: 'Sequential access to array elements `a[0], a[1], a[2]...` demonstrates which type of locality?',
                      options: [
                        'Spatial Locality (Cục bộ không gian)',
                        'Temporal Locality (Cục bộ thời gian)',
                        'Sequential Thrashing',
                        'Bus Arbitration'
                      ],
                      optionsEn: [
                        'Spatial Locality (Cục bộ không gian)',
                        'Temporal Locality (Cục bộ thời gian)',
                        'Sequential Thrashing',
                        'Bus Arbitration'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: Các phần tử mảng nằm liền kề nhau trong bộ nhớ nên khi `a[0]` được nạp vào Cache Line (block), `a[1], a[2]` nằm sẵn bên cạnh — đó là Spatial Locality.',
                      explanationEn: 'See Section 1: Array elements occupy contiguous memory addresses, so fetching a cache block brings neighbors together — Spatial Locality.'
                    },
                    {
                      id: 'q-cea-1-2',
                      prompt: 'Trong Direct-Mapped Cache, địa chỉ bộ nhớ chính được chia thành 3 trường nào theo thứ tự từ MSB đến LSB?',
                      promptEn: 'In Direct-Mapped Cache, how is a main memory address partitioned from MSB to LSB?',
                      options: [
                        'Tag | Line | Word (Offset)',
                        'Set | Tag | Word',
                        'Word | Line | Tag',
                        'Tag | Word (không có Line)'
                      ],
                      optionsEn: [
                        'Tag | Line | Word (Offset)',
                        'Set | Tag | Word',
                        'Word | Line | Tag',
                        'Tag | Word (no Line field)'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem bảng Ánh xạ Cache: Direct Mapping dùng Line (Index) chọn dòng Cache, Tag để xác nhận đúng block, và Word (Offset) chọn byte trong block.',
                      explanationEn: 'See Cache Mapping table: Direct Mapping uses Line to index the cache line, Tag to verify the block, and Word (Offset) for the byte within the block.'
                    }
                  ]
                },
                {
                  id: 'cea-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 1 CEA201 (Slides & Cache Guide)',
                  titleEn: 'CEA201 Chapter 1 Source Files',
                  files: [
                    {
                      id: 'cea-res-ch01',
                      label: 'CH01-COA11e.pptx (Basic Concepts & Evolution)',
                      labelEn: 'CH01-COA11e.pptx (Basic Concepts & Evolution)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH01-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '25153 KB'
                    },
                    {
                      id: 'cea-res-ch04',
                      label: 'CH04-COA11e.pptx (Memory Hierarchy & Locality)',
                      labelEn: 'CH04-COA11e.pptx (Memory Hierarchy & Locality)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH04-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '2208 KB'
                    },
                    {
                      id: 'cea-res-ch05',
                      label: 'CH05-COA11e.pptx (Cache Memory)',
                      labelEn: 'CH05-COA11e.pptx (Cache Memory)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH05-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '1274 KB'
                    },
                    {
                      id: 'cea-res-cache-guide',
                      label: 'CacheSimulator Guide.pdf',
                      labelEn: 'CacheSimulator Guide.pdf',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/CEA201/CacheSimulator Guide.pdf',
                      ext: 'pdf',
                      sizeLabel: '88 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-cea-2',
          number: 2,
          title: 'Chương 2: Bộ nhớ Trong/Ngoài, Hệ thống I/O, Ngắt & Số học Máy tính',
          titleEn: 'Chapter 2: Internal/External Memory, I/O, Interrupts & Computer Arithmetic',
          description:
            'Từ CH06–CH11-COA11e.pptx: SRAM vs DRAM, RAID, Programmed/Interrupt-Driven I/O vs DMA, biểu diễn bù 2 (Two’s Complement), thuật toán Booth và chuẩn IEEE 754.',
          descriptionEn:
            'From CH06–CH11-COA11e.pptx: SRAM vs DRAM, RAID, Programmed/Interrupt-Driven I/O vs DMA, Two’s Complement, Booth’s algorithm, and IEEE 754 floating-point.',
          lessons: [
            {
              id: 'les-cea-2-1',
              code: 'CEA-2.1',
              title: 'Bộ nhớ SRAM/DRAM, Cơ chế I/O (DMA) & Số học IEEE 754 / Bù 2',
              titleEn: 'SRAM/DRAM Memory, I/O & DMA, and IEEE 754 / Two’s Complement Arithmetic',
              summary:
                'So sánh bộ nhớ bán dẫn SRAM/DRAM (CH06), 3 kỹ thuật truyền I/O (Programmed, Interrupt, DMA — CH08), hệ đếm (CH10) và chuẩn dấu phẩy động IEEE 754 32-bit (CH11).',
              summaryEn:
                'Compare SRAM vs DRAM (CH06), 3 I/O techniques (Programmed, Interrupt, DMA — CH08), number systems (CH10), and IEEE 754 32-bit floating-point (CH11).',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'cea-2-1-prose',
                  type: 'prose',
                  heading: '1. SRAM vs DRAM, Kỹ thuật I/O (DMA) & Biểu diễn Số học',
                  headingEn: '1. SRAM vs DRAM, I/O Techniques (DMA) & Computer Arithmetic',
                  body: 'Trong `CH06-COA11e.pptx`, **SRAM** (Static RAM) dùng mạch Flip-Flop, không cần làm tươi (refresh), rất nhanh và đắt -> dùng làm **Cache**. **DRAM** (Dynamic RAM) lưu bit bằng tụ điện, cần refresh định kỳ nhưng mật độ cao và rẻ -> dùng làm **Main Memory (RAM)**. Ở `CH08-COA11e.pptx`, khi giao tiếp thiết bị ngoại vi: **Programmed I/O** bắt CPU liên tục kiểm tra (polling) gây lãng phí; **Interrupt-Driven I/O** để thiết bị ngắt CPU khi sẵn sàng; còn **DMA (Direct Memory Access)** cho phép bộ điều khiển DMA truyền thẳng khối dữ liệu giữa I/O và RAM mà không qua CPU từng byte. Sang `CH10–CH11`, số nguyên có dấu dùng **Bù 2 (Two’s Complement)** (đảo bit + 1), phép nhân dùng thuật toán **Booth**, và số thực dùng **IEEE 754 Single Precision (32-bit)**: `1 bit Sign | 8 bit Exponent (Bias = 127) | 23 bit Mantissa`.',
                  bodyEn: 'In `CH06-COA11e.pptx`, **SRAM** uses flip-flops, needs no refresh, and is fast/expensive (used for **Cache**); **DRAM** uses capacitors, requires periodic refresh, and is dense/cheaper (used for **Main Memory**). In `CH08-COA11e.pptx`, **Programmed I/O** wastes CPU cycles polling, **Interrupt-Driven I/O** notifies CPU on readiness, and **DMA** transfers data blocks directly between I/O and RAM without per-byte CPU intervention. In `CH10–CH11`, signed integers use **Two’s Complement** (invert bits + 1), multiplication uses **Booth’s algorithm**, and floats use **IEEE 754 32-bit**: `1-bit Sign | 8-bit Exponent (Bias 127) | 23-bit Mantissa`.'
                },
                {
                  id: 'cea-2-1-table',
                  type: 'table',
                  heading: 'Chuẩn số thực IEEE 754 & So sánh SRAM vs DRAM',
                  headingEn: 'IEEE 754 Floating-Point & SRAM vs DRAM Reference',
                  headers: ['Chủ đề (Topic)', 'Cấu trúc / Đặc điểm', 'Thông số / Quy tắc chuẩn', 'Ứng dụng thực tế'],
                  headersEn: ['Topic', 'Structure / Characteristics', 'Standard Spec / Rule', 'Real-world Use'],
                  rows: [
                    ['IEEE 754 Single (32-bit)', '1 Sign + 8 Exponent + 23 Mantissa', '(-1)^S × (1.M) × 2^(E - 127)', 'Kiểu `float` trong C (bias = 127)'],
                    ['IEEE 754 Double (64-bit)', '1 Sign + 11 Exponent + 52 Mantissa', '(-1)^S × (1.M) × 2^(E - 1023)', 'Kiểu `double` trong C (bias = 1023)'],
                    ['SRAM (Static RAM)', '6 transistors / cell (Flip-Flop)', 'Không cần Refresh, tốc độ cực nhanh', 'L1 / L2 / L3 Cache CPU'],
                    ['DRAM (Dynamic RAM)', '1 transistor + 1 tụ điện / cell', 'Cần Refresh liên tục, mật độ cao', 'Thanh RAM hệ thống (DDR4/DDR5)']
                  ],
                  rowsEn: [
                    ['IEEE 754 Single (32-bit)', '1 Sign + 8 Exponent + 23 Mantissa', '(-1)^S × (1.M) × 2^(E - 127)', 'C `float` type (bias = 127)'],
                    ['IEEE 754 Double (64-bit)', '1 Sign + 11 Exponent + 52 Mantissa', '(-1)^S × (1.M) × 2^(E - 1023)', 'C `double` type (bias = 1023)'],
                    ['SRAM (Static RAM)', '6 transistors / cell (Flip-Flop)', 'No refresh needed, ultra-fast', 'CPU L1 / L2 / L3 Cache'],
                    ['DRAM (Dynamic RAM)', '1 transistor + 1 capacitor / cell', 'Periodic refresh required, high density', 'System Main Memory (DDR4/DDR5)']
                  ]
                },
                {
                  id: 'cea-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 2 (CEA201)',
                  titleEn: 'Chapter 2 Quick Check (CEA201)',
                  questions: [
                    {
                      id: 'q-cea-2-1',
                      prompt: 'Cơ chế I/O nào cho phép truyền khối dữ liệu lớn giữa ổ đĩa và RAM mà ít làm gián đoạn CPU nhất?',
                      promptEn: 'Which I/O mechanism transfers large data blocks between disk and RAM with minimal CPU involvement?',
                      options: [
                        'DMA (Direct Memory Access)',
                        'Programmed I/O (Polling)',
                        'Interrupt-Driven I/O từng byte',
                        'Bit-banging'
                      ],
                      optionsEn: [
                        'DMA (Direct Memory Access)',
                        'Programmed I/O (Polling)',
                        'Byte-by-byte Interrupt-Driven I/O',
                        'Bit-banging'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: DMA chỉ cần CPU khởi tạo ban đầu (địa chỉ nguồn, đích, kích thước), sau đó DMA controller tự truyền thẳng dữ liệu và chỉ ngắt CPU khi hoàn tất toàn bộ khối.',
                      explanationEn: 'See Section 1: CPU only initializes DMA (source, destination, count); the DMA controller handles the block transfer and interrupts CPU once finished.'
                    },
                    {
                      id: 'q-cea-2-2',
                      prompt: 'Trong chuẩn IEEE 754 Single Precision (32-bit), giá trị Bias của trường Exponent (8 bit) là bao nhiêu?',
                      promptEn: 'In IEEE 754 Single Precision (32-bit), what is the Exponent bias value?',
                      options: ['127', '128', '1023', '64'],
                      optionsEn: ['127', '128', '1023', '64'],
                      correctIndex: 0,
                      explanation: 'Xem bảng IEEE 754: 8-bit Exponent có giá trị Bias = 2^(8-1) - 1 = 127 (còn 64-bit Double có Bias = 1023).',
                      explanationEn: 'See IEEE 754 table: 8-bit Exponent uses Bias = 2^(8-1) - 1 = 127 (64-bit Double uses 1023).'
                    }
                  ]
                },
                {
                  id: 'cea-2-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 2 CEA201 (Memory, I/O, Arithmetic)',
                  titleEn: 'CEA201 Chapter 2 Source Files',
                  files: [
                    {
                      id: 'cea-res-ch06',
                      label: 'CH06-COA11e.pptx (Internal Memory: SRAM/DRAM)',
                      labelEn: 'CH06-COA11e.pptx (Internal Memory: SRAM/DRAM)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH06-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '2095 KB'
                    },
                    {
                      id: 'cea-res-ch08',
                      label: 'CH08-COA11e.pptx (Input/Output & DMA)',
                      labelEn: 'CH08-COA11e.pptx (Input/Output & DMA)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH08-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '1257 KB'
                    },
                    {
                      id: 'cea-res-ch10',
                      label: 'CH10-COA11e.pptx (Number Systems)',
                      labelEn: 'CH10-COA11e.pptx (Number Systems)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/1_CEA201/CH10-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '446 KB'
                    },
                    {
                      id: 'cea-res-ch11',
                      label: 'CH11-COA11e.pptx (Computer Arithmetic)',
                      labelEn: 'CH11-COA11e.pptx (Computer Arithmetic)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/2_CEA201/CH11-COA11e.pptx',
                      ext: 'pptx',
                      sizeLabel: '1295 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-cea-3',
          number: 3,
          title: 'Chương 3: Tập lệnh CPU, Pipeline, MARIE Simulator & Hợp ngữ MASM32',
          titleEn: 'Chapter 3: Instruction Sets, Pipeline, MARIE Simulator & MASM32 Assembly',
          description:
            'Từ Chapter 13 - Instruction Sets.pdf, Hướng dẫn sử dụng Marie simulator.pdf và các file .asm thực tế (EX01_Hello.asm, EX06_Sum.asm, Loop.asm, Assignment_CEA201_ASSEMBLY.docx).',
          descriptionEn:
            'From Chapter 13 - Instruction Sets.pdf, MARIE Simulator guide, and real .asm programs (EX01_Hello.asm, EX06_Sum.asm, Loop.asm, Assignment_CEA201_ASSEMBLY.docx).',
          lessons: [
            {
              id: 'les-cea-3-1',
              code: 'CEA-3.1',
              title: 'Tập lệnh (Instruction Sets), MARIE Simulator & Lập trình MASM32',
              titleEn: 'Instruction Sets, MARIE Simulator & MASM32 Assembly Programming',
              summary:
                'Chu trình Fetch-Decode-Execute, kiến trúc thanh ghi MARIE (AC, PC, IR, MAR, MBR) và phân tích code hợp ngữ x86 MASM32 thật (`EX06_Sum.asm` & `Loop.asm`).',
              summaryEn:
                'Fetch-Decode-Execute cycle, MARIE registers (AC, PC, IR, MAR, MBR), and real x86 MASM32 assembly (`EX06_Sum.asm` & `Loop.asm`).',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'cea-3-1-prose',
                  type: 'prose',
                  heading: '1. Chu trình Lệnh, Kiến trúc MARIE & Thủ tục trong MASM32',
                  headingEn: '1. Instruction Cycle, MARIE Registers & MASM32 Procedures',
                  body: 'Trong `Chapter 13 - Instruction Sets.pdf`, mỗi lệnh máy gồm **Opcode** (mã lệnh như `ADD`, `SUB`, `LOAD`) và **Operands** (thanh ghi, địa chỉ bộ nhớ, hoặc giá trị tức thời). Máy mô phỏng **MARIE** (`Hướng dấn sử dụng Marie simulator.pdf`) minh họa 5 thanh ghi cốt lõi: **PC** (Program Counter — địa chỉ lệnh kế tiếp), **IR** (Instruction Register — lệnh đang thực thi), **MAR** (Memory Address Register), **MBR** (Memory Buffer Register) và **AC** (Accumulator — thanh ghi tích lũy kết quả). Sang lập trình thực tế **MASM32** (`EX06_Sum.asm`, `Loop.asm`), chương trình khai báo `include \\masm32\\include\\masm32rt.inc`, dùng `PROTO :DWORD, :DWORD` khai báo hàm `sum`, dùng `invoke sum, var1, var2` để truyền tham số và nhận kết quả qua thanh ghi `EAX`, đồng thời dùng `CMP` + `je` / `JMP` để điều khiển vòng lặp.',
                  bodyEn: 'In `Chapter 13 - Instruction Sets.pdf`, machine instructions consist of an **Opcode** (`ADD`, `SUB`, `LOAD`) and **Operands** (registers, memory, or immediates). The **MARIE Simulator** (`Hướng dấn sử dụng Marie simulator.pdf`) demonstrates 5 core registers: **PC** (Program Counter), **IR** (Instruction Register), **MAR** (Memory Address Register), **MBR** (Memory Buffer Register), and **AC** (Accumulator). In **MASM32** (`EX06_Sum.asm`, `Loop.asm`), programs include `masm32rt.inc`, declare `sum PROTO :DWORD, :DWORD`, call procedures via `invoke sum, var1, var2` (returning values in `EAX`), and implement loops with `CMP`, `je`, `DEC`, and `JMP`.'
                },
                {
                  id: 'cea-3-1-code',
                  type: 'code_sandbox',
                  filename: 'EX06_Sum_And_Loop.asm',
                  language: 'c',
                  description: 'Code hợp ngữ MASM32 thực tế từ ASM_Examples/EX06_Sum.asm và Loop.asm',
                  descriptionEn: 'Real MASM32 assembly extracted from ASM_Examples/EX06_Sum.asm and Loop.asm',
                  code: `; Trích từ EX06_Sum.asm & Loop.asm (MASM32)
include \\masm32\\include\\masm32rt.inc

sum PROTO :DWORD, :DWORD

.code
start:
    call main
    exit

main proc
    LOCAL var1:DWORD
    LOCAL var2:DWORD
    LOCAL result:DWORD
    LOCAL COUNT:DWORD

    mov COUNT, 3
  CONTD:
    CMP COUNT, 0
    je STOP
    mov var1, sval(input("Enter number 1 : "))
    mov var2, sval(input("Enter number 2 : "))
    invoke sum, var1, var2
    mov result, eax
    print chr$("Sum of them: ")
    print str$(result)
    print chr$(13, 10)
    DEC COUNT
    JMP CONTD
  STOP:
    ret
main endp

sum proc v1:DWORD, v2:DWORD
    mov eax, v1
    add eax, v2
    ret
sum endp

end start`
                },
                {
                  id: 'cea-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 3 (CEA201)',
                  titleEn: 'Chapter 3 Quick Check (CEA201)',
                  questions: [
                    {
                      id: 'q-cea-3-1',
                      prompt: 'Trong `EX06_Sum.asm`, thủ tục `sum` trả kết quả phép cộng `v1 + v2` về cho `main` qua thanh ghi nào?',
                      promptEn: 'In `EX06_Sum.asm`, which register holds the return value of `sum(v1, v2)` for `main`?',
                      options: ['EAX', 'EBX', 'ESP', 'EIP'],
                      optionsEn: ['EAX', 'EBX', 'ESP', 'EIP'],
                      correctIndex: 0,
                      explanation: 'Xem `EX06_Sum.asm`: `mov eax, v1` rồi `add eax, v2`, sau lệnh `invoke sum, var1, var2`, `main` đọc `mov result, eax`. Theo quy ước stdcall x86, giá trị trả về 32-bit nằm trong `EAX`.',
                      explanationEn: 'See `EX06_Sum.asm`: `sum` computes `v1 + v2` in `EAX`, and `main` reads `mov result, eax` per the x86 stdcall convention.'
                    },
                    {
                      id: 'q-cea-3-2',
                      prompt: 'Trong kiến trúc MARIE, thanh ghi nào giữ địa chỉ của lệnh tiếp theo sẽ được nạp (Fetch)?',
                      promptEn: 'In MARIE architecture, which register holds the address of the next instruction to fetch?',
                      options: [
                        'PC (Program Counter)',
                        'IR (Instruction Register)',
                        'AC (Accumulator)',
                        'MBR (Memory Buffer Register)'
                      ],
                      optionsEn: [
                        'PC (Program Counter)',
                        'IR (Instruction Register)',
                        'AC (Accumulator)',
                        'MBR (Memory Buffer Register)'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: PC (Program Counter) trỏ tới địa chỉ lệnh kế tiếp và tự động tăng sau mỗi bước Fetch.',
                      explanationEn: 'See Section 1: PC (Program Counter) points to the next instruction address and increments on each fetch.'
                    }
                  ]
                },
                {
                  id: 'cea-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 3 CEA201 (Instruction Sets, MARIE & ASM)',
                  titleEn: 'CEA201 Chapter 3 Source Files',
                  files: [
                    {
                      id: 'cea-res-ch13-pdf',
                      label: 'Chapter 13 - Instruction Sets.pdf',
                      labelEn: 'Chapter 13 - Instruction Sets.pdf',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/Chapter 13 - Instruction Sets.pdf',
                      ext: 'pdf',
                      sizeLabel: '1995 KB'
                    },
                    {
                      id: 'cea-res-marie',
                      label: 'Hướng dấn sử dụng Marie simulator.pdf',
                      labelEn: 'MARIE Simulator User Guide (PDF)',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/Hướng dấn sử dụng Marie simulator.pdf',
                      ext: 'pdf',
                      sizeLabel: '680 KB'
                    },
                    {
                      id: 'cea-res-asm-hello',
                      label: 'ASM_Examples/EX01_Hello.asm',
                      labelEn: 'ASM_Examples/EX01_Hello.asm',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/ASM_Examples/EX01_Hello.asm',
                      ext: 'code',
                      sizeLabel: '2 KB'
                    },
                    {
                      id: 'cea-res-asm-sum',
                      label: 'ASM_Examples/EX06_Sum.asm',
                      labelEn: 'ASM_Examples/EX06_Sum.asm',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/ASM_Examples/EX06_Sum.asm',
                      ext: 'code',
                      sizeLabel: '2 KB'
                    },
                    {
                      id: 'cea-res-asm-loop',
                      label: 'ASM_Examples/Loop.asm',
                      labelEn: 'ASM_Examples/Loop.asm',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/ASM_Examples/Loop.asm',
                      ext: 'code',
                      sizeLabel: '2 KB'
                    },
                    {
                      id: 'cea-res-asg-asm',
                      label: 'Assignment_CEA201_ASSEMBLY.docx',
                      labelEn: 'Assignment_CEA201_ASSEMBLY.docx',
                      relativePath: 'Kỳ 1/(CEA201)-Computer Organization and Architecture/67766923ebd6ffe3f1fee9df_Assignment_CEA201_ASSEMBLY.docx',
                      ext: 'docx',
                      sizeLabel: '24 KB'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 3. MAE101 - Mathematics for Engineering
    // =========================================================================
    {
      id: 'sub-mae101',
      code: 'MAE101',
      name: 'Toán cho Kỹ thuật (Mathematics for Engineering)',
      nameEn: 'Mathematics for Engineering (Toán cho Kỹ thuật)',
      credits: 3,
      accentTag: 'Đại số tuyến tính & Giải tích',
      accentTagEn: 'Linear Algebra & Calculus',
      description:
        'Đại số tuyến tính (Hệ phương trình tuyến tính Gauss-Jordan, Ma trận, Định thức, Trị riêng/Vector riêng, Không gian Vector R^n) và Giải tích (Hàm số, Giới hạn, Đạo hàm, Ứng dụng cực trị, Tích phân & Chuỗi).',
      descriptionEn:
        'Linear Algebra (Systems of Linear Equations, Gauss-Jordan, Matrix Algebra, Determinants, Eigenvalues/Eigenvectors, Vector Space R^n) and Calculus (Functions, Limits, Derivatives, Extrema Applications, Integration & Series).',
      chapters: [
        {
          id: 'ch-mae-1',
          number: 1,
          title: 'Chương 1: Hệ Phương trình Tuyến tính (Gauss-Jordan) & Đại số Ma trận',
          titleEn: 'Chapter 1: Systems of Linear Equations (Gauss-Jordan) & Matrix Algebra',
          description:
            'Từ Chapter 1_Systems of Linear Equations.pdf & Chapter 2_Matrix Algebra.pdf: Khử Gauss-Jordan, dạng bậc thang rút gọn (RREF), hạng ma trận và ma trận nghịch đảo.',
          descriptionEn:
            'From Chapter 1_Systems of Linear Equations.pdf & Chapter 2_Matrix Algebra.pdf: Gauss-Jordan elimination, Reduced Row Echelon Form (RREF), rank, and matrix inverse.',
          lessons: [
            {
              id: 'les-mae-1-1',
              code: 'MAE-1.1',
              title: 'Khử Gauss-Jordan, Hạng Ma trận (Rank) & Ma trận Nghịch đảo (A^-1)',
              titleEn: 'Gauss-Jordan Elimination, Matrix Rank & Matrix Inverse (A^-1)',
              summary:
                '3 phép biến đổi sơ cấp trên hàng (Elementary Row Operations), điều kiện có nghiệm (vô nghiệm / duy nhất / vô số nghiệm) qua RREF và cách tìm A^-1 bằng [A | I] -> [I | A^-1].',
              summaryEn:
                '3 Elementary Row Operations, solution consistency (none / unique / infinite) via RREF, and computing A^-1 via [A | I] -> [I | A^-1].',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'mae-1-1-prose',
                  type: 'prose',
                  heading: '1. Khử Gauss-Jordan & Phép toán Ma trận (Chapter 1 & 2)',
                  headingEn: '1. Gauss-Jordan Elimination & Matrix Operations (Chapters 1 & 2)',
                  body: 'Trong `Chapter 1_Systems of Linear Equations.pdf`, hệ phương trình tuyến tính `Ax = b` được viết thành ma trận mở rộng `[A | b]` và đưa về dạng **RREF (Reduced Row Echelon Form)** bằng 3 phép biến đổi sơ cấp hàng: (1) Đổi chỗ 2 hàng, (2) Nhân 1 hàng với hằng số khác 0, (3) Cộng bội của hàng này vào hàng khác. Nếu xuất hiện hàng `[0 0 ... 0 | c]` với `c != 0`, hệ **vô nghiệm (inconsistent)**. Nếu số phần tử dẫn đầu (leading 1s / rank) bằng số ẩn `n`, hệ có **nghiệm duy nhất**. Nếu `rank < n` và không mâu thuẫn, hệ có **vô số nghiệm** (chứa `n - rank` biến tự do). Sang `Chapter 2_Matrix Algebra.pdf`, phép nhân ma trận `AB` chỉ xác định khi số cột của `A` bằng số hàng của `B`, và không có tính giao hoán (`AB != BA`).',
                  bodyEn: 'In `Chapter 1_Systems of Linear Equations.pdf`, a linear system `Ax = b` is represented as `[A | b]` and reduced to **RREF (Reduced Row Echelon Form)** via 3 Elementary Row Operations: (1) swap two rows, (2) multiply a row by a nonzero scalar, (3) add a multiple of one row to another. A row `[0 ... 0 | c]` (`c != 0`) means **inconsistent (no solution)**; `rank = n` means **unique solution**; `rank < n` (consistent) yields **infinitely many solutions** with `n - rank` free parameters. In `Chapter 2_Matrix Algebra.pdf`, matrix multiplication `AB` is non-commutative (`AB != BA`).'
                },
                {
                  id: 'mae-1-1-table',
                  type: 'table',
                  heading: 'Tổng hợp Quy tắc Ma trận & Nghiệm Hệ Tuyến tính',
                  headingEn: 'Matrix Rules & Linear System Consistency Table',
                  headers: ['Khái niệm (Concept)', 'Điều kiện / Công thức', 'Ý nghĩa hình học / Đại số'],
                  headersEn: ['Concept', 'Condition / Formula', 'Algebraic / Geometric Meaning'],
                  rows: [
                    ['Vô nghiệm (Inconsistent)', 'rank(A) < rank([A | b])', 'Xuất hiện hàng [0 ... 0 | c != 0] trong RREF'],
                    ['Nghiệm duy nhất (Unique)', 'rank(A) = rank([A | b]) = n', 'Mỗi cột biến đều có pivot (leading 1)'],
                    ['Vô số nghiệm (Infinite)', 'rank(A) = rank([A | b]) < n', 'Có (n - rank) biến tự do (parameters)'],
                    ['Tìm nghịch đảo A^-1', '[A | I] --(RREF)--> [I | A^-1]', 'Chỉ tồn tại khi A vuông và khả nghịch (det(A) != 0)']
                  ],
                  rowsEn: [
                    ['Inconsistent (No Solution)', 'rank(A) < rank([A | b])', 'Row [0 ... 0 | c != 0] appears in RREF'],
                    ['Unique Solution', 'rank(A) = rank([A | b]) = n', 'Every variable column has a leading 1'],
                    ['Infinitely Many Solutions', 'rank(A) = rank([A | b]) < n', 'Has (n - rank) free parameters'],
                    ['Matrix Inverse A^-1', '[A | I] --(RREF)--> [I | A^-1]', 'Exists iff A is square and invertible (det(A) != 0)']
                  ]
                },
                {
                  id: 'mae-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 1 (MAE101)',
                  titleEn: 'Chapter 1 Quick Check (MAE101)',
                  questions: [
                    {
                      id: 'q-mae-1-1',
                      prompt: 'Một hệ phương trình tuyến tính 3 ẩn có dạng RREF chứa hàng cuối `[0  0  0 | 5]`. Kết luận nào đúng?',
                      promptEn: 'A 3-variable linear system has RREF with last row `[0  0  0 | 5]`. What is the conclusion?',
                      options: [
                        'Hệ vô nghiệm (Inconsistent)',
                        'Hệ có nghiệm duy nhất với z = 5',
                        'Hệ có vô số nghiệm',
                        'Ma trận A khả nghịch'
                      ],
                      optionsEn: [
                        'The system is inconsistent (no solution)',
                        'Unique solution with z = 5',
                        'Infinitely many solutions',
                        'Matrix A is invertible'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem bảng trên: Hàng `[0 0 0 | 5]` tương đương phương trình `0x + 0y + 0z = 5` (vô lý), nên hệ vô nghiệm.',
                      explanationEn: 'See table above: `[0 0 0 | 5]` represents `0 = 5`, a contradiction, so the system has no solution.'
                    },
                    {
                      id: 'q-mae-1-2',
                      prompt: 'Nếu ma trận A kích thước 2x3 và B kích thước 3x4, ma trận tích AB có kích thước nào?',
                      promptEn: 'If matrix A is 2x3 and B is 3x4, what is the size of AB?',
                      options: ['2x4', '3x3', '4x2', 'Không nhân được'],
                      optionsEn: ['2x4', '3x3', '4x2', 'Undefined'],
                      correctIndex: 0,
                      explanation: 'Phép nhân (m x k) * (k x n) cho kết quả kích thước (m x n), tức 2x4.',
                      explanationEn: 'Multiplying (m x k) by (k x n) yields an (m x n) matrix, i.e., 2x4.'
                    }
                  ]
                },
                {
                  id: 'mae-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 1 MAE101 (Linear Systems & Matrix Algebra)',
                  titleEn: 'MAE101 Chapter 1 Source Files',
                  files: [
                    {
                      id: 'mae-res-ch1-lin',
                      label: 'Chapter 1_Systems of Linear Equations.pdf',
                      labelEn: 'Chapter 1_Systems of Linear Equations.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 1_Systems of Linear Equations.pdf',
                      ext: 'pdf',
                      sizeLabel: '536 KB'
                    },
                    {
                      id: 'mae-res-ch2-mat',
                      label: 'Chapter 2_Matrix Algebra.pdf',
                      labelEn: 'Chapter 2_Matrix Algebra.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 2_Matrix Algebra.pdf',
                      ext: 'pdf',
                      sizeLabel: '960 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-mae-2',
          number: 2,
          title: 'Chương 2: Định thức (Determinants), Chéo hóa & Không gian Vector R^n',
          titleEn: 'Chapter 2: Determinants, Diagonalization & Vector Space R^n',
          description:
            'Từ Chapter 3_ Determinants and diagonalization.pdf, Chapter 5_The vector space Rn.pdf và Exercises-Chapter03.docx (câu hỏi Final Exam MAE101 về phép biến đổi tuyến tính).',
          descriptionEn:
            'From Chapter 3_ Determinants and diagonalization.pdf, Chapter 5_The vector space Rn.pdf, and Exercises-Chapter03.docx (MAE101 Final Exam linear transformation questions).',
          lessons: [
            {
              id: 'les-mae-2-1',
              code: 'MAE-2.1',
              title: 'Định thức det(A), Trị riêng/Vector riêng & Không gian Vector R^n',
              titleEn: 'Determinants, Eigenvalues/Eigenvectors & Vector Space R^n',
              summary:
                'Khai triển Cofactor tính det(A), đa thức đặc trưng det(λI - A) = 0 tìm trị riêng (Eigenvalues), điều kiện chéo hóa A = PDP^-1 và cơ sở / số chiều (Basis & Dimension) trong R^n.',
              summaryEn:
                'Cofactor expansion for det(A), characteristic polynomial det(λI - A) = 0 for eigenvalues, diagonalization A = PDP^-1, and Basis & Dimension in R^n.',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'mae-2-1-prose',
                  type: 'prose',
                  heading: '1. Định thức, Chéo hóa Ma trận & Không gian R^n',
                  headingEn: '1. Determinants, Diagonalization & Vector Space R^n',
                  body: 'Theo `Chapter 3_ Determinants and diagonalization.pdf`, ma trận vuông `A` khả nghịch khi và chỉ khi `det(A) != 0`. Để chéo hóa `A` (`A = P D P^-1`), ta giải phương trình đặc trưng `det(λI - A) = 0` tìm các **trị riêng (Eigenvalues)** `λ`, sau đó giải hệ `(λI - A)x = 0` tìm các **vector riêng (Eigenvectors)** độc lập tuyến tính làm cột cho `P`. Sang `Chapter 5_The vector space Rn.pdf`, tập vector `{v1, v2, ..., vk}` là **cơ sở (Basis)** của không gian con `U` nếu nó vừa **sinh ra `U` (Span)** vừa **độc lập tuyến tính (Linearly Independent)**; số vector trong cơ sở chính là **số chiều `dim(U)`**. Định lý Hạng–Số vô hiệu (Rank-Nullity Theorem) khẳng định: `rank(A) + nullity(A) = n` (số cột của A).',
                  bodyEn: 'Per `Chapter 3_ Determinants and diagonalization.pdf`, square matrix `A` is invertible iff `det(A) != 0`. To diagonalize `A` (`A = P D P^-1`), solve `det(λI - A) = 0` for **Eigenvalues** `λ`, then solve `(λI - A)x = 0` for linearly independent **Eigenvectors** forming `P`. In `Chapter 5_The vector space Rn.pdf`, a set `{v1, ..., vk}` is a **Basis** of subspace `U` if it **spans `U`** and is **linearly independent**; `dim(U)` is the basis size. The Rank-Nullity Theorem states `rank(A) + nullity(A) = n` (number of columns).'
                },
                {
                  id: 'mae-2-1-callout',
                  type: 'callout',
                  tone: 'tip',
                  title: 'Mẹo giải nhanh trắc nghiệm Final Exam MAE101 (Det & Eigenvalues)',
                  titleEn: 'MAE101 Final Exam Quick-Solve Tips (Det & Eigenvalues)',
                  items: [
                    'Tổng các trị riêng (λ1 + ... + λn) bằng vết ma trận tr(A) (tổng đường chéo chính).',
                    'Tích các trị riêng (λ1 × ... × λn) bằng det(A). Nếu det(A) = 0 thì chắc chắn λ = 0 là một trị riêng!',
                    'Với ma trận tam giác (trên hoặc dưới), det(A) và các trị riêng chính là các phần tử trên đường chéo chính.'
                  ],
                  itemsEn: [
                    'Sum of eigenvalues equals the trace tr(A) (sum of main diagonal entries).',
                    'Product of eigenvalues equals det(A). If det(A) = 0, then λ = 0 is guaranteed to be an eigenvalue!',
                    'For triangular matrices, det(A) and eigenvalues are simply the main diagonal entries.'
                  ]
                },
                {
                  id: 'mae-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 2 (MAE101)',
                  titleEn: 'Chapter 2 Quick Check (MAE101)',
                  questions: [
                    {
                      id: 'q-mae-2-1',
                      prompt: 'Ma trận A kích thước 4x6 có `rank(A) = 4`. Theo định lý Rank-Nullity, số chiều không gian nghiệm null(A) bằng bao nhiêu?',
                      promptEn: 'A 4x6 matrix A has `rank(A) = 4`. By the Rank-Nullity Theorem, what is `dim(null(A))`?',
                      options: ['2', '4', '6', '0'],
                      optionsEn: ['2', '4', '6', '0'],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: `rank(A) + nullity(A) = n` (số cột = 6) => `nullity(A) = 6 - 4 = 2`.',
                      explanationEn: 'See Section 1: `rank(A) + nullity(A) = n` (columns = 6) => `nullity(A) = 6 - 4 = 2`.'
                    },
                    {
                      id: 'q-mae-2-2',
                      prompt: 'Nếu ma trận vuông A có một hàng toàn số 0, giá trị `det(A)` bằng bao nhiêu?',
                      promptEn: 'If a square matrix A has an entire row of zeros, what is `det(A)`?',
                      options: ['0', '1', '-1', 'Không xác định'],
                      optionsEn: ['0', '1', '-1', 'Undefined'],
                      correctIndex: 0,
                      explanation: 'Khai triển Cofactor theo hàng toàn số 0 luôn cho kết quả `det(A) = 0` (ma trận suy biến, không khả nghịch).',
                      explanationEn: 'Cofactor expansion along a zero row always yields `det(A) = 0` (singular, non-invertible).'
                    }
                  ]
                },
                {
                  id: 'mae-2-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 2 MAE101 (Det, Diagonalization & R^n)',
                  titleEn: 'MAE101 Chapter 2 Source Files',
                  files: [
                    {
                      id: 'mae-res-ch3-det',
                      label: 'Chapter 3_ Determinants and diagonalization.pdf',
                      labelEn: 'Chapter 3_ Determinants and diagonalization.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 3_ Determinants and diagonalization.pdf',
                      ext: 'pdf',
                      sizeLabel: '2773 KB'
                    },
                    {
                      id: 'mae-res-ch5-rn',
                      label: 'Chapter 5_The vector space Rn.pdf',
                      labelEn: 'Chapter 5_The vector space Rn.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 5_The vector space Rn.pdf',
                      ext: 'pdf',
                      sizeLabel: '844 KB'
                    },
                    {
                      id: 'mae-res-ex-ch3',
                      label: 'Exercises-Chapter03.docx (Câu hỏi Final Exam Phép biến đổi tuyến tính)',
                      labelEn: 'Exercises-Chapter03.docx (Final Exam Linear Transformations)',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/bt/Exercises-Chapter03.docx',
                      ext: 'docx',
                      sizeLabel: '984 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-mae-3',
          number: 3,
          title: 'Chương 3: Giới hạn, Đạo hàm, Ứng dụng Cực trị & Tích phân',
          titleEn: 'Chapter 3: Limits, Derivatives, Extrema Applications & Integration',
          description:
            'Từ Chapter 1_Function and graph.ppt, Chapter 2_Limits.ppt, Chapter 3_Derivatives.pdf, Chapter 4_Applications Of Derivatives.pdf và Chapter5_Integration.pdf (James Stewart Essential Calculus).',
          descriptionEn:
            'From Chapter 1_Function and graph.ppt, Chapter 2_Limits.ppt, Chapter 3_Derivatives.pdf, Chapter 4_Applications Of Derivatives.pdf, and Chapter5_Integration.pdf.',
          lessons: [
            {
              id: 'les-mae-3-1',
              code: 'MAE-3.1',
              title: 'Giới hạn (Limits), Đạo hàm, Quy tắc L’Hôpital & Tích phân (Integration)',
              titleEn: 'Limits, Derivatives, L’Hôpital’s Rule & Integration (Giải tích MAE101)',
              summary:
                'Vertical Line Test (Exercises-Chapter01), quy tắc tính đạo hàm (Chain/Product/Quotient & Implicit Differentiation trong Exercises-Chapter02), L’Hôpital (0/0, ∞/∞) và Định lý Cơ bản của Giải tích.',
              summaryEn:
                'Vertical Line Test (Exercises-Chapter01), differentiation rules (Chain/Product/Quotient & Implicit Differentiation in Exercises-Chapter02), L’Hôpital’s Rule, and Fundamental Theorem of Calculus.',
              estimatedMinutes: 35,
              blocks: [
                {
                  id: 'mae-3-1-prose',
                  type: 'prose',
                  heading: '1. Hàm số, Giới hạn, Đạo hàm & Tích phân trong Giải tích MAE101',
                  headingEn: '1. Functions, Limits, Derivatives & Integration in MAE101 Calculus',
                  body: 'Trong `Exercises-Chapter01.docx`, đường cong là đồ thị của hàm số `y = f(x)` khi thỏa mãn **Vertical Line Test** (mọi đường thẳng đứng cắt đồ thị tại tối đa 1 điểm). Ở `Chapter 2_Limits.ppt`, hàm liên tục tại `a` khi `lim_{x->a} f(x) = f(a)`. Sang `Chapter 3_Derivatives.pdf` và `Exercises-Chapter02.docx`, ta dùng **Product Rule**, **Quotient Rule**, **Chain Rule** và **Implicit Differentiation** (lấy đạo hàm 2 vế theo `x` khi `y` ẩn). Ở `Chapter 4_Applications Of Derivatives.pdf`, dạng vô định `0/0` hoặc `∞/∞` được khử bằng **L’Hôpital’s Rule** (`lim f/g = lim f\'/g\'`), còn cực trị tìm tại điểm tới hạn `f\'(c) = 0` hoặc `f\'(c)` không tồn tại. Cuối cùng, `Chapter5_Integration.pdf` kết nối đạo hàm và tích phân qua **Fundamental Theorem of Calculus**: `∫_a^b f(x)dx = F(b) - F(a)`.',
                  bodyEn: 'In `Exercises-Chapter01.docx`, a curve is a function `y = f(x)` iff it passes the **Vertical Line Test** (any vertical line intersects it at most once). In `Chapter 2_Limits.ppt`, continuity at `a` requires `lim_{x->a} f(x) = f(a)`. In `Chapter 3_Derivatives.pdf` and `Exercises-Chapter02.docx`, key tools are **Product/Quotient/Chain Rules** and **Implicit Differentiation**. In `Chapter 4_Applications Of Derivatives.pdf`, **L’Hôpital’s Rule** resolves `0/0` and `∞/∞` limits, and extrema occur at critical numbers (`f\'(c) = 0` or DNE). Finally, `Chapter5_Integration.pdf` establishes `∫_a^b f(x)dx = F(b) - F(a)`.'
                },
                {
                  id: 'mae-3-1-table',
                  type: 'table',
                  heading: 'Bảng Công thức Giải tích cốt lõi (MAE101)',
                  headingEn: 'Core Calculus Formulas Table (MAE101)',
                  headers: ['Quy tắc / Định lý', 'Công thức chuẩn', 'Điều kiện / Lưu ý'],
                  headersEn: ['Rule / Theorem', 'Formula', 'Condition / Note'],
                  rows: [
                    ['Chain Rule', 'd/dx [f(g(x))] = f\'(g(x)) · g\'(x)', 'Đạo hàm hàm hợp: nhân thêm đạo hàm biểu thức bên trong'],
                    ['L’Hôpital’s Rule', 'lim f(x)/g(x) = lim f\'(x)/g\'(x)', 'Chỉ áp dụng khi giới hạn có dạng vô định 0/0 hoặc ∞/∞'],
                    ['Linear Approximation', 'L(x) = f(a) + f\'(a)(x - a)', 'Xấp xỉ tuyến tính giá trị hàm quanh điểm x = a'],
                    ['Integration by Parts', '∫ u dv = uv - ∫ v du', 'Ưu tiên chọn u theo thứ tự LIATE (Log, Inv trig, Alg, Trig, Exp)']
                  ],
                  rowsEn: [
                    ['Chain Rule', 'd/dx [f(g(x))] = f\'(g(x)) · g\'(x)', 'Multiply by the derivative of the inner function'],
                    ['L’Hôpital’s Rule', 'lim f(x)/g(x) = lim f\'(x)/g\'(x)', 'Valid ONLY for 0/0 or ∞/∞ indeterminate forms'],
                    ['Linear Approximation', 'L(x) = f(a) + f\'(a)(x - a)', 'Tangent-line approximation near x = a'],
                    ['Integration by Parts', '∫ u dv = uv - ∫ v du', 'Choose u using LIATE priority (Log, Inv trig, Alg, Trig, Exp)']
                  ]
                },
                {
                  id: 'mae-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 3 (MAE101)',
                  titleEn: 'Chapter 3 Quick Check (MAE101)',
                  questions: [
                    {
                      id: 'q-mae-3-1',
                      prompt: 'Áp dụng quy tắc L’Hôpital để tính `lim_{x -> 0} (sin(3x) / x)`, kết quả là bao nhiêu?',
                      promptEn: 'Using L’Hôpital’s Rule, what is `lim_{x -> 0} (sin(3x) / x)`?',
                      options: ['3', '1', '0', '1/3'],
                      optionsEn: ['3', '1', '0', '1/3'],
                      correctIndex: 0,
                      explanation: 'Thay x=0 được dạng 0/0. Lấy đạo hàm tử và mẫu: `lim_{x->0} (3cos(3x) / 1) = 3 * cos(0) = 3`.',
                      explanationEn: 'Substituting x=0 gives 0/0. Differentiating numerator and denominator gives `lim_{x->0} (3cos(3x) / 1) = 3`.'
                    },
                    {
                      id: 'q-mae-3-2',
                      prompt: 'Theo Exercises-Chapter01.docx, phép thử nào kiểm tra một đường cong có phải đồ thị hàm số y = f(x) hay không?',
                      promptEn: 'Per Exercises-Chapter01.docx, which test determines whether a curve is the graph of a function y = f(x)?',
                      options: [
                        'Vertical Line Test (Phép thử đường thẳng đứng)',
                        'Horizontal Line Test',
                        'Ratio Test',
                        'First Derivative Test'
                      ],
                      optionsEn: [
                        'Vertical Line Test',
                        'Horizontal Line Test',
                        'Ratio Test',
                        'First Derivative Test'
                      ],
                      correctIndex: 0,
                      explanation: 'Vertical Line Test kiểm tra mỗi giá trị x chỉ tương ứng tối đa một giá trị y (còn Horizontal Line Test kiểm tra tính 1-1 / hàm ngược).',
                      explanationEn: 'The Vertical Line Test checks that each x maps to at most one y (Horizontal Line Test checks one-to-one invertibility).'
                    }
                  ]
                },
                {
                  id: 'mae-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 3 MAE101 (Calculus Slides & Exercises)',
                  titleEn: 'MAE101 Chapter 3 Source Files',
                  files: [
                    {
                      id: 'mae-res-c1-fn',
                      label: 'Chapter 1_Function and graph.ppt',
                      labelEn: 'Chapter 1_Function and graph.ppt',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 1_Function and graph.ppt',
                      ext: 'pptx',
                      sizeLabel: '2446 KB'
                    },
                    {
                      id: 'mae-res-c2-lim',
                      label: 'Chapter 2_Limits.ppt',
                      labelEn: 'Chapter 2_Limits.ppt',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 2_Limits.ppt',
                      ext: 'pptx',
                      sizeLabel: '3220 KB'
                    },
                    {
                      id: 'mae-res-c3-der',
                      label: 'Chapter 3_Derivatives.pdf',
                      labelEn: 'Chapter 3_Derivatives.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 3_Derivatives.pdf',
                      ext: 'pdf',
                      sizeLabel: '909 KB'
                    },
                    {
                      id: 'mae-res-c4-app',
                      label: 'Chapter 4_Applications Of Derivatives.pdf',
                      labelEn: 'Chapter 4_Applications Of Derivatives.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter 4_Applications Of Derivatives.pdf',
                      ext: 'pdf',
                      sizeLabel: '3394 KB'
                    },
                    {
                      id: 'mae-res-c5-int',
                      label: 'Chapter5_Integration.pdf',
                      labelEn: 'Chapter5_Integration.pdf',
                      relativePath: 'Kỳ 1/(MAE101)-Mathematics for Engineering/slide/Chapter5_Integration.pdf',
                      ext: 'pdf',
                      sizeLabel: '989 KB'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 4. CSI106 - Introduction to Computer Science
    // =========================================================================
    {
      id: 'sub-csi106',
      code: 'CSI106',
      name: 'Nhập môn Khoa học Máy tính (Introduction to Computer Science)',
      nameEn: 'Introduction to Computer Science (Nhập môn Khoa học Máy tính)',
      credits: 3,
      accentTag: 'Toàn cảnh CS',
      accentTagEn: 'CS Overview',
      description:
        'Mô hình Turing & Von Neumann, Hệ đếm & Biểu diễn dữ liệu (Two’s Complement, Bitwise), Mạng máy tính, Hệ điều hành, Thuật toán, Cấu trúc dữ liệu, Cơ sở dữ liệu, Kỹ thuật phần mềm và Đạo đức/Bảo mật.',
      descriptionEn:
        'Turing & Von Neumann models, Numbering Systems & Data Storage (Two’s Complement, Bitwise), Computer Networks, Operating Systems, Algorithms, Data Structures, Databases, Software Engineering, and Security/Ethics.',
      chapters: [
        {
          id: 'ch-csi-1',
          number: 1,
          title: 'Chương 1: Mô hình Máy tính, Hệ đếm, Bù 2 & Biểu diễn Dữ liệu',
          titleEn: 'Chapter 1: Computer Models, Numbering Systems, Two’s Complement & Data Storage',
          description:
            'Từ CSI_01.pptx – CSI_03.pptx: Mô hình Turing & Von Neumann, chuyển đổi hệ Binary/Octal/Hex, biểu diễn số nguyên bù 2 và lưu trữ văn bản/âm thanh/hình ảnh.',
          descriptionEn:
            'From CSI_01.pptx – CSI_03.pptx: Turing & Von Neumann models, Binary/Octal/Hex conversions, Two’s Complement integers, and text/audio/image storage.',
          lessons: [
            {
              id: 'les-csi-1-1',
              code: 'CSI-1.1',
              title: 'Mô hình Von Neumann, Hệ đếm (Bin/Hex) & Biểu diễn Bù 2 (Two’s Complement)',
              titleEn: 'Von Neumann Model, Numbering Systems (Bin/Hex) & Two’s Complement',
              summary:
                '3 subsystem của mô hình Von Neumann (CSI_01), bảng chuyển đổi Dec/Bin/Oct/Hex (CSI_02) và cách máy tính lưu số âm bằng Bù 2, ảnh Bitmap/Vector, mã hóa UTF-8 (CSI_03).',
              summaryEn:
                'Von Neumann subsystems (CSI_01), Dec/Bin/Oct/Hex conversion table (CSI_02), and storing negative integers via Two’s Complement, Bitmap/Vector images, and UTF-8 (CSI_03).',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'csi-1-1-prose',
                  type: 'prose',
                  heading: '1. Mô hình Turing / Von Neumann & Biểu diễn Dữ liệu Nhị phân',
                  headingEn: '1. Turing / Von Neumann Models & Binary Data Representation',
                  body: 'Theo `CSI_01.pptx`, **Mô hình Von Neumann** định nghĩa 4 hệ thống con: Memory (lưu cả dữ liệu lẫn chương trình — khái niệm *Stored Program*), ALU (tính toán số học/logic), Control Unit (điều phối lệnh) và I/O. Sang `CSI_02.pptx`, mọi dữ liệu đều chuyển sang nhị phân (cơ số 2) hoặc hệ thập lục phân Hex (cơ số 16, mỗi ký tự Hex = 4 bit). Trong `CSI_03.pptx`, số nguyên có dấu 8-bit biểu diễn từ `-128` đến `+127` theo chuẩn **Two’s Complement (Bù 2)**: để lấy số đối của một số nhị phân, ta đảo tất cả bit (`0 <-> 1`) rồi cộng `1`. Văn bản dùng bảng mã ASCII (7-bit) hoặc Unicode/UTF-8; hình ảnh dùng **Raster/Bitmap** (lưới pixel) hoặc **Vector** (phương trình toán học, phóng to không vỡ).',
                  bodyEn: 'Per `CSI_01.pptx`, the **Von Neumann Model** defines 4 subsystems: Memory (storing both data and programs — *Stored Program*), ALU, Control Unit, and I/O. In `CSI_02.pptx`, values convert between Decimal, Binary (base 2), Octal (base 8), and Hexadecimal (base 16, 1 Hex digit = 4 bits). In `CSI_03.pptx`, 8-bit signed integers span `-128` to `+127` using **Two’s Complement** (invert all bits + 1). Text uses ASCII/UTF-8, while images use **Bitmap/Raster** (pixel grid) or **Vector** (mathematical shapes).'
                },
                {
                  id: 'csi-1-1-table',
                  type: 'table',
                  heading: 'Bảng chuyển đổi nhanh Hệ đếm & Bù 2 (CSI_02 & CSI_03)',
                  headingEn: 'Quick Conversion & Two’s Complement Table (CSI_02 & CSI_03)',
                  headers: ['Thập phân (Dec)', 'Nhị phân 8-bit (Bin)', 'Thập lục phân (Hex)', 'Ghi chú (Bù 2 / Quy tắc)'],
                  headersEn: ['Decimal', '8-bit Binary', 'Hexadecimal', 'Note (Two’s Complement / Rule)'],
                  rows: [
                    ['0', '0000 0000', '0x00', 'Chỉ có duy nhất 1 biểu diễn cho số 0 trong Bù 2'],
                    ['15', '0000 1111', '0x0F', '4 bit 1111 = F trong hệ Hex'],
                    ['-1', '1111 1111', '0xFF', 'Đảo 0000 0001 -> 1111 1110 + 1 = 1111 1111'],
                    ['-128', '1000 0000', '0x80', 'Giá trị âm nhỏ nhất của số nguyên có dấu 8-bit'],
                    ['127', '0111 1111', '0x7F', 'Giá trị dương lớn nhất của số nguyên có dấu 8-bit']
                  ],
                  rowsEn: [
                    ['0', '0000 0000', '0x00', 'Unique representation of zero in Two’s Complement'],
                    ['15', '0000 1111', '0x0F', '4-bit 1111 = F in Hexadecimal'],
                    ['-1', '1111 1111', '0xFF', 'Invert 0000 0001 -> 1111 1110 + 1 = 1111 1111'],
                    ['-128', '1000 0000', '0x80', 'Minimum 8-bit signed integer'],
                    ['127', '0111 1111', '0x7F', 'Maximum 8-bit signed integer']
                  ]
                },
                {
                  id: 'csi-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 1 (CSI106)',
                  titleEn: 'Chapter 1 Quick Check (CSI106)',
                  questions: [
                    {
                      id: 'q-csi-1-1',
                      prompt: 'Số `-5` biểu diễn dưới dạng số nguyên có dấu 8-bit theo chuẩn Bù 2 (Two’s Complement) là chuỗi bit nào?',
                      promptEn: 'How is `-5` represented as an 8-bit Two’s Complement signed integer?',
                      options: ['1111 1011', '1000 0101', '1111 1010', '0000 0101'],
                      optionsEn: ['1111 1011', '1000 0101', '1111 1010', '0000 0101'],
                      correctIndex: 0,
                      explanation: '+5 = `0000 0101`. Đảo bit thành `1111 1010`, cộng thêm 1 được `1111 1011`.',
                      explanationEn: '+5 = `0000 0101`. Invert bits to `1111 1010`, then add 1 to get `1111 1011`.'
                    },
                    {
                      id: 'q-csi-1-2',
                      prompt: 'Đặc trưng cốt lõi của mô hình Von Neumann (CSI_01.pptx) là gì?',
                      promptEn: 'What is the defining feature of the Von Neumann model (CSI_01.pptx)?',
                      options: [
                        'Chương trình và dữ liệu cùng được lưu trữ trong bộ nhớ (Stored-Program Concept)',
                        'Chương trình chỉ được nối dây cứng bằng bảng cắm',
                        'Mỗi CPU chỉ có thanh ghi mà không có RAM',
                        'Không sử dụng hệ nhị phân'
                      ],
                      optionsEn: [
                        'Both programs and data are stored in the same memory (Stored-Program Concept)',
                        'Programs are only hardwired via patch panels',
                        'CPUs have registers but no RAM',
                        'Binary is not used'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: Khái niệm Stored-Program của Von Neumann cho phép lưu lệnh và dữ liệu trong cùng bộ nhớ chính.',
                      explanationEn: 'See Section 1: Von Neumann’s Stored-Program concept stores both instructions and data in main memory.'
                    }
                  ]
                },
                {
                  id: 'csi-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 1 CSI106 (Slides 01–03)',
                  titleEn: 'CSI106 Chapter 1 Source Files',
                  files: [
                    {
                      id: 'csi-res-01',
                      label: 'CSI_01.pptx (Computer Organization)',
                      labelEn: 'CSI_01.pptx (Computer Organization)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_01.pptx',
                      ext: 'pptx',
                      sizeLabel: '5168 KB'
                    },
                    {
                      id: 'csi-res-02',
                      label: 'CSI_02.pptx (Numbering Systems)',
                      labelEn: 'CSI_02.pptx (Numbering Systems)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_02.pptx',
                      ext: 'pptx',
                      sizeLabel: '1202 KB'
                    },
                    {
                      id: 'csi-res-03',
                      label: 'CSI_03.pptx (Data Storage)',
                      labelEn: 'CSI_03.pptx (Data Storage)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_03.pptx',
                      ext: 'pptx',
                      sizeLabel: '1967 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-csi-2',
          number: 2,
          title: 'Chương 2: Mạng Máy tính, Hệ điều hành, Thuật toán & Lập trình',
          titleEn: 'Chapter 2: Computer Networks, Operating Systems, Algorithms & Programming',
          description:
            'Từ CSI_04.pptx – CSI_07.pptx và bộ tài liệu Memory Management in OS: Mô hình TCP/IP 5 tầng, 4 thành phần quản lý của OS (Memory, Process, File, Device), và thuật toán sắp xếp/tìm kiếm cơ bản.',
          descriptionEn:
            'From CSI_04.pptx – CSI_07.pptx and OS Memory Management docs: 5-layer TCP/IP model, 4 OS managers (Memory, Process, File, Device), and fundamental search/sort algorithms.',
          lessons: [
            {
              id: 'les-csi-2-1',
              code: 'CSI-2.1',
              title: 'Hệ điều hành (OS & Memory Manager), Mạng TCP/IP & Thuật toán cơ sở',
              titleEn: 'Operating Systems (Memory Manager), TCP/IP Networks & Core Algorithms',
              summary:
                'Tổng hợp kiến trúc OS (`CSI_05.pptx` & `Memory Management in OS.pdf`), mô hình TCP/IP (`CSI_04.pptx`) và 3 cấu trúc thuật toán (Sequence, Decision, Repetition — `CSI_06.pptx`).',
              summaryEn:
                'Covers OS architecture (`CSI_05.pptx` & `Memory Management in OS.pdf`), TCP/IP layers (`CSI_04.pptx`), and algorithm constructs (Sequence, Decision, Repetition — `CSI_06.pptx`).',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'csi-2-1-prose',
                  type: 'prose',
                  heading: '1. Hệ điều hành (OS), Mạng TCP/IP & Thuật toán cơ bản',
                  headingEn: '1. Operating Systems, TCP/IP Networking & Core Algorithms',
                  body: 'Trong `CSI_05.pptx` và tài liệu `Memory Management in OS.pdf`, **Operating System (Hệ điều hành)** khởi động qua tiến trình **Bootstrapping** và quản lý phần cứng thông qua 4 bộ quản lý chính: **Memory Manager** (cấp phát RAM, phân trang Paging, bộ nhớ ảo Virtual Memory), **Process Manager** (điều phối tiến trình trạng thái Hold -> Ready -> Running -> Waiting -> Terminated), **Device Manager** và **File Manager**. Trong `CSI_04.pptx`, mô hình **TCP/IP** gồm 5 tầng: Physical, Data Link, Network (IP), Transport (TCP/UDP) và Application (HTTP, DNS, SMTP). Ở `CSI_06.pptx`, mọi thuật toán đều xây dựng từ 3 cấu trúc cơ bản: Sequence (tuần tự), Decision (rẽ nhánh) và Repetition (lặp), với các bài toán nền tảng như Bubble/Selection/Insertion Sort và Sequential/Binary Search.',
                  bodyEn: 'In `CSI_05.pptx` and `Memory Management in OS.pdf`, the **Operating System** boots via **Bootstrapping** and coordinates hardware through 4 managers: **Memory Manager** (RAM allocation, Paging, Virtual Memory), **Process Manager** (Hold -> Ready -> Running -> Waiting -> Terminated), **Device Manager**, and **File Manager**. In `CSI_04.pptx`, the 5-layer **TCP/IP** suite spans Physical, Data Link, Network (IP), Transport (TCP/UDP), and Application (HTTP, DNS). In `CSI_06.pptx`, all algorithms compose Sequence, Decision, and Repetition constructs, including classic Sort and Search algorithms.'
                },
                {
                  id: 'csi-2-1-table',
                  type: 'table',
                  heading: '4 Bộ quản lý Hệ điều hành & 5 Tầng TCP/IP (CSI_04 & CSI_05)',
                  headingEn: '4 OS Managers & 5 TCP/IP Layers (CSI_04 & CSI_05)',
                  headers: ['Thành phần / Tầng', 'Chức năng chính', 'Ví dụ / Giao thức tiêu biểu'],
                  headersEn: ['Component / Layer', 'Primary Function', 'Representative Example / Protocol'],
                  rows: [
                    ['OS: Memory Manager', 'Cấp phát & thu hồi RAM, quản lý bộ nhớ ảo (Paging)', 'Monoprogramming vs Multiprogramming (Paging/Demand Paging)'],
                    ['OS: Process Manager', 'Lập lịch CPU (Scheduling) & chuyển trạng thái tiến trình', 'Ready <-> Running, xử lý Deadlock / Starvation'],
                    ['TCP/IP: Application & Transport', 'Giao diện ứng dụng & truyền tin cậy / không kết nối', 'HTTP, DNS, SMTP (App) | TCP, UDP (Transport)'],
                    ['TCP/IP: Network & Data Link', 'Định tuyến gói tin (IP) & đóng khung trên liên kết vật lý', 'IPv4/IPv6, Router (Network) | MAC, Switch (Data Link)']
                  ],
                  rowsEn: [
                    ['OS: Memory Manager', 'Allocate/reclaim RAM, manage virtual memory', 'Monoprogramming vs Multiprogramming (Paging)'],
                    ['OS: Process Manager', 'CPU scheduling & process state transitions', 'Ready <-> Running, Deadlock / Starvation handling'],
                    ['TCP/IP: Application & Transport', 'User protocols & reliable/unreliable delivery', 'HTTP, DNS, SMTP (App) | TCP, UDP (Transport)'],
                    ['TCP/IP: Network & Data Link', 'Packet routing (IP) & framing on physical links', 'IPv4/IPv6, Router (Network) | MAC, Switch (Data Link)']
                  ]
                },
                {
                  id: 'csi-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 2 (CSI106)',
                  titleEn: 'Chapter 2 Quick Check (CSI106)',
                  questions: [
                    {
                      id: 'q-csi-2-1',
                      prompt: 'Trong `CSI_06.pptx`, thuật toán tìm kiếm nhị phân (Binary Search) yêu cầu điều kiện gì ở mảng đầu vào?',
                      promptEn: 'In `CSI_06.pptx`, what precondition does Binary Search require on the input list?',
                      options: [
                        'Danh sách phải được sắp xếp (Sorted) trước',
                        'Danh sách phải có số lượng phần tử chẵn',
                        'Các phần tử phải là số nguyên dương',
                        'Không cần điều kiện gì'
                      ],
                      optionsEn: [
                        'The list must already be sorted',
                        'The list must have an even number of elements',
                        'All elements must be positive integers',
                        'No precondition is required'
                      ],
                      correctIndex: 0,
                      explanation: 'Binary Search chia đôi không gian tìm kiếm dựa vào so sánh phần tử giữa, nên danh sách bắt buộc phải được sắp xếp tăng hoặc giảm dần.',
                      explanationEn: 'Binary Search halves the search space by comparing against the midpoint, which only works on sorted lists.'
                    },
                    {
                      id: 'q-csi-2-2',
                      prompt: 'Kỹ thuật nào cho phép Hệ điều hành chạy chương trình lớn hơn dung lượng RAM vật lý bằng cách chia bộ nhớ thành các trang (pages)?',
                      promptEn: 'Which technique lets an OS run programs larger than physical RAM by dividing memory into pages?',
                      options: [
                        'Virtual Memory & Paging (Bộ nhớ ảo & Phân trang)',
                        'Programmed I/O',
                        'Static Partitioning',
                        'Bootstrapping'
                      ],
                      optionsEn: [
                        'Virtual Memory & Paging',
                        'Programmed I/O',
                        'Static Partitioning',
                        'Bootstrapping'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1 và `Memory Management in OS.pdf`: Demand Paging / Virtual Memory chỉ nạp các trang cần thiết vào RAM và hoán đổi phần còn lại trên đĩa.',
                      explanationEn: 'See Section 1 & `Memory Management in OS.pdf`: Demand Paging / Virtual Memory loads only active pages into RAM.'
                    }
                  ]
                },
                {
                  id: 'csi-2-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 2 CSI106 (Networks, OS & Algorithms)',
                  titleEn: 'CSI106 Chapter 2 Source Files',
                  files: [
                    {
                      id: 'csi-res-04',
                      label: 'CSI_04.pptx (Computer Networks & Internet)',
                      labelEn: 'CSI_04.pptx (Computer Networks & Internet)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_04.pptx',
                      ext: 'pptx',
                      sizeLabel: '3579 KB'
                    },
                    {
                      id: 'csi-res-05',
                      label: 'CSI_05.pptx (Operating System)',
                      labelEn: 'CSI_05.pptx (Operating System)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_05.pptx',
                      ext: 'pptx',
                      sizeLabel: '2452 KB'
                    },
                    {
                      id: 'csi-res-mm',
                      label: 'Memory Management in OS.pdf',
                      labelEn: 'Memory Management in OS.pdf',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/bt/Memory Management in OS.pdf',
                      ext: 'pdf',
                      sizeLabel: '1208 KB'
                    },
                    {
                      id: 'csi-res-06',
                      label: 'CSI_06.pptx (Algorithms)',
                      labelEn: 'CSI_06.pptx (Algorithms)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_06.pptx',
                      ext: 'pptx',
                      sizeLabel: '1425 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-csi-3',
          number: 3,
          title: 'Chương 3: Cấu trúc Dữ liệu, Cơ sở Dữ liệu, Kỹ thuật Phần mềm & Bảo mật',
          titleEn: 'Chapter 3: Data Structures, Databases, Software Engineering & Security',
          description:
            'Từ CSI_08.pptx – CSI_12.pptx: Vòng đời phần mềm (SDLC), Array vs Linked List / Stack / Queue, Cơ sở dữ liệu quan hệ (RDBMS/SQL) và An toàn thông tin (CIA Triad).',
          descriptionEn:
            'From CSI_08.pptx – CSI_12.pptx: Software Development Lifecycle (SDLC), Array vs Linked List / Stack / Queue, Relational Databases (RDBMS/SQL), and Security (CIA Triad).',
          lessons: [
            {
              id: 'les-csi-3-1',
              code: 'CSI-3.1',
              title: 'Cấu trúc Dữ liệu (Array/List/Stack/Queue), CSDL & Bảo mật (CIA Triad)',
              titleEn: 'Data Structures, Relational Databases, SDLC & Security (CIA Triad)',
              summary:
                'Tổng hợp `CSI_08` (Waterfall vs Incremental SDLC), `CSI_09` (Array, Record, Linked List, Stack LIFO, Queue FIFO), `CSI_10–11` (File & Relational DB) và `CSI_12` (CIA Triad & Ethics).',
              summaryEn:
                'Covers `CSI_08` (SDLC), `CSI_09` (Array, Record, Linked List, Stack LIFO, Queue FIFO), `CSI_10–11` (Files & Relational DBs), and `CSI_12` (CIA Triad & Ethics).',
              estimatedMinutes: 30,
              blocks: [
                {
                  id: 'csi-3-1-prose',
                  type: 'prose',
                  heading: '1. Cấu trúc dữ liệu, Cơ sở dữ liệu, SDLC & An toàn thông tin',
                  headingEn: '1. Data Structures, Databases, SDLC & Information Security',
                  body: 'Trong `CSI_09.pptx`, dữ liệu được tổ chức từ **Array** (truy cập ngẫu nhiên O(1) qua chỉ số nhưng kích thước cố định) đến **Linked List** (nút liên kết con trỏ, chèn/xóa linh hoạt O(1) tại đầu), **Stack** (LIFO — vào sau ra trước) và **Queue** (FIFO — vào trước ra trước). Sang `CSI_11.pptx`, **Database Management System (DBMS)** dùng mô hình quan hệ (Relational Model) lưu dữ liệu thành bảng (Relations/Tuples/Attributes) và truy vấn bằng SQL (`SELECT`, `PROJECT`, `JOIN`). Ở `CSI_08.pptx`, quy trình phần mềm (SDLC) gồm 4 pha cốt lõi: Analysis, Design, Implementation, Testing (theo mô hình Waterfall hoặc Incremental). Cuối cùng, `CSI_12.pptx` đặt ra bộ 3 mục tiêu bảo mật **CIA Triad**: **Confidentiality** (Bảo mật), **Integrity** (Toàn vẹn) và **Availability** (Sẵn sàng).',
                  bodyEn: 'In `CSI_09.pptx`, structures range from **Array** (O(1) random access, fixed size) to **Linked List** (pointer-linked nodes, flexible insertion/deletion), **Stack** (LIFO), and **Queue** (FIFO). In `CSI_11.pptx`, **Relational DBMS** stores data in tables (Relations/Tuples/Attributes) queried via relational operations (`SELECT`, `PROJECT`, `JOIN`). In `CSI_08.pptx`, the SDLC spans Analysis, Design, Implementation, and Testing (Waterfall or Incremental). Finally, `CSI_12.pptx` defines the **CIA Triad**: **Confidentiality**, **Integrity**, and **Availability**.'
                },
                {
                  id: 'csi-3-1-table',
                  type: 'table',
                  heading: 'So sánh Cấu trúc Dữ liệu (CSI_09) & CIA Triad (CSI_12)',
                  headingEn: 'Data Structures (CSI_09) & CIA Triad (CSI_12) Summary',
                  headers: ['Khái niệm', 'Nguyên tắc / Đặc điểm', 'Ví dụ ứng dụng thực tế'],
                  headersEn: ['Concept', 'Principle / Characteristic', 'Real-world Application'],
                  rows: [
                    ['Stack (Ngăn xếp)', 'LIFO (Last In, First Out) — push / pop', 'Lưu Call Stack khi gọi hàm đệ quy, nút Undo/Redo'],
                    ['Queue (Hàng đợi)', 'FIFO (First In, First Out) — enqueue / dequeue', 'Hàng đợi in ấn, hàng đợi tiến trình trong OS'],
                    ['Confidentiality (CIA)', 'Chỉ người có quyền mới được đọc dữ liệu', 'Mã hóa (Encryption), xác thực mật khẩu / 2FA'],
                    ['Integrity & Availability', 'Dữ liệu không bị sửa trái phép & hệ thống luôn sẵn sàng', 'Hash (SHA-256) kiểm tra toàn vẹn; sao lưu & chống DDoS']
                  ],
                  rowsEn: [
                    ['Stack', 'LIFO (Last In, First Out) — push / pop', 'Function Call Stack, Undo/Redo history'],
                    ['Queue', 'FIFO (First In, First Out) — enqueue / dequeue', 'Print spooler, OS ready process queue'],
                    ['Confidentiality (CIA)', 'Only authorized users can read data', 'Encryption, password / 2FA authentication'],
                    ['Integrity & Availability', 'Data remains unaltered & services stay reachable', 'Cryptographic hashing (SHA-256); backups & DDoS mitigation']
                  ]
                },
                {
                  id: 'csi-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 3 (CSI106)',
                  titleEn: 'Chapter 3 Quick Check (CSI106)',
                  questions: [
                    {
                      id: 'q-csi-3-1',
                      prompt: 'Cấu trúc dữ liệu nào hoạt động theo nguyên tắc LIFO (Last In, First Out)?',
                      promptEn: 'Which data structure operates on the LIFO (Last In, First Out) principle?',
                      options: ['Stack', 'Queue', 'Linked List', 'Hash Table'],
                      optionsEn: ['Stack', 'Queue', 'Linked List', 'Hash Table'],
                      correctIndex: 0,
                      explanation: 'Xem bảng trên: Stack hoạt động theo LIFO (phần tử đưa vào sau cùng sẽ được lấy ra đầu tiên), còn Queue là FIFO.',
                      explanationEn: 'See table above: Stack follows LIFO, whereas Queue follows FIFO.'
                    },
                    {
                      id: 'q-csi-3-2',
                      prompt: 'Trong bộ ba bảo mật CIA Triad (`CSI_12.pptx`), chữ "I" đại diện cho yếu tố nào?',
                      promptEn: 'In the CIA Security Triad (`CSI_12.pptx`), what does "I" stand for?',
                      options: [
                        'Integrity (Tính toàn vẹn dữ liệu)',
                        'Internet',
                        'Identity',
                        'Isolation'
                      ],
                      optionsEn: [
                        'Integrity (Data Integrity)',
                        'Internet',
                        'Identity',
                        'Isolation'
                      ],
                      correctIndex: 0,
                      explanation: 'CIA Triad gồm Confidentiality (Bảo mật), Integrity (Toàn vẹn) và Availability (Sẵn sàng).',
                      explanationEn: 'The CIA Triad stands for Confidentiality, Integrity, and Availability.'
                    }
                  ]
                },
                {
                  id: 'csi-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 3 CSI106 (Slides 08–12)',
                  titleEn: 'CSI106 Chapter 3 Source Files',
                  files: [
                    {
                      id: 'csi-res-08',
                      label: 'CSI_08.pptx (Software Engineering)',
                      labelEn: 'CSI_08.pptx (Software Engineering)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_08.pptx',
                      ext: 'pptx',
                      sizeLabel: '1929 KB'
                    },
                    {
                      id: 'csi-res-09',
                      label: 'CSI_09.pptx (Data Structures)',
                      labelEn: 'CSI_09.pptx (Data Structures)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_09.pptx',
                      ext: 'pptx',
                      sizeLabel: '1634 KB'
                    },
                    {
                      id: 'csi-res-11',
                      label: 'CSI_11.pptx (Databases)',
                      labelEn: 'CSI_11.pptx (Databases)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_11.pptx',
                      ext: 'pptx',
                      sizeLabel: '4579 KB'
                    },
                    {
                      id: 'csi-res-12',
                      label: 'CSI_12.pptx (Security and Ethical Issues)',
                      labelEn: 'CSI_12.pptx (Security and Ethical Issues)',
                      relativePath: 'Kỳ 1/(CSI106)-Introduction to Computer Science/1_CSI106/SLIDE/CSI_12.pptx',
                      ext: 'pptx',
                      sizeLabel: '2442 KB'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // 5. SSA101 - Academic & Study Skills
    // =========================================================================
    {
      id: 'sub-ssa101',
      code: 'SSA101',
      name: 'Kỹ năng Học thuật Đại học (Academic & Study Skills)',
      nameEn: 'Academic & Study Skills (Kỹ năng Học thuật Đại học)',
      credits: 3,
      accentTag: 'Kỹ năng mềm & AI',
      accentTagEn: 'Soft Skills & AI',
      description:
        'Thích nghi môi trường Đại học FPT, kỹ thuật ghi nhớ & làm bài thi, Quản lý thời gian (Ma trận Eisenhower & Pomodoro), Giao tiếp & Dự án nhóm (SSA101 Đề cương Dự án Nhóm), và Học giả thời đại AI có đạo đức.',
      descriptionEn:
        'Adapting to FPT University, memory & test-taking strategies, Time Management (Eisenhower Matrix & Pomodoro), Communication & Group Projects, and Ethical AI-Powered Scholarship.',
      chapters: [
        {
          id: 'ch-ssa-1',
          number: 1,
          title: 'Chương 1: Thích nghi Đại học, Phương pháp Ghi nhớ & Quản lý Thời gian',
          titleEn: 'Chapter 1: Exploring College, Memory Strategies & Time Management',
          description:
            'Từ slide 1–12 (Exploring College, Studying/Memory/Test-taking, Time Management Skills): Ma trận Eisenhower 4 góc phần tư, Pomodoro 25/5 và Active Recall.',
          descriptionEn:
            'From slides 1–12 (Exploring College, Studying/Memory/Test-taking, Time Management Skills): 4-quadrant Eisenhower Matrix, Pomodoro 25/5, and Active Recall.',
          lessons: [
            {
              id: 'les-ssa-1-1',
              code: 'SSA-1.1',
              title: 'Quản lý Thời gian (Eisenhower / Pomodoro) & Kỹ thuật Ghi nhớ Đại học',
              titleEn: 'Time Management (Eisenhower / Pomodoro) & College Memory Techniques',
              summary:
                'Phân loại công việc theo Ma trận Eisenhower (Urgent vs Important), chu kỳ tập trung Pomodoro, ghi chú Cornell và chiến lược ôn thi Active Recall + Spaced Repetition.',
              summaryEn:
                'Task prioritization via the Eisenhower Matrix (Urgent vs Important), Pomodoro focus cycles, Cornell Note-Taking, and Active Recall + Spaced Repetition.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'ssa-1-1-prose',
                  type: 'prose',
                  heading: '1. Chuyển đổi tư duy THPT -> Đại học & Ma trận Eisenhower',
                  headingEn: '1. High School to University Transition & Eisenhower Matrix',
                  body: 'Theo bộ slide `1–3. Exploring College.pptx` và `7–12. Time Management Skills.pptx`, học đại học đòi hỏi tính tự chủ (self-directed learning) cao hơn gấp nhiều lần so với phổ thông. **Ma trận Eisenhower** giúp sắp xếp thứ tự ưu tiên dựa trên 2 trục *Khẩn cấp (Urgent)* và *Quan trọng (Important)*: Ô 1 (Khẩn cấp & Quan trọng -> Làm ngay), Ô 2 (Không khẩn cấp nhưng Quan trọng như tự học sớm, đọc tài liệu -> Lên lịch thực hiện — đây là ô quyết định thành tích cao), Ô 3 (Khẩn cấp nhưng ít quan trọng -> Ủy quyền/giảm thiểu) và Ô 4 (Không khẩn cấp, không quan trọng -> Loại bỏ). Kết hợp với kỹ thuật **Pomodoro** (25 phút tập trung sâu + 5 phút nghỉ) và **Active Recall** (`4–6. Studying, memory and Test taking.pptx`), sinh viên tránh được tình trạng "nước đến chân mới nhảy" (cramming).',
                  bodyEn: 'Per `1–3. Exploring College.pptx` and `7–12. Time Management Skills.pptx`, university study demands strong self-directed learning. The **Eisenhower Matrix** prioritizes tasks along *Urgent* and *Important*: Q1 (Do Now), Q2 (Schedule — important long-term study/projects, the quadrant of high achievers), Q3 (Delegate/Minimize), and Q4 (Eliminate). Pairing this with **Pomodoro** (25m focus / 5m break) and **Active Recall** (`4–6. Studying, memory and Test taking.pptx`) prevents last-minute cramming.'
                },
                {
                  id: 'ssa-1-1-checklist',
                  type: 'checklist',
                  title: 'Checklist Thói quen Học tập Hiệu quả mỗi tuần (SSA101)',
                  titleEn: 'Weekly Effective Study Habits Checklist (SSA101)',
                  items: [
                    {
                      id: 'ssa-chk-1',
                      text: 'Lập lịch tuần ưu tiên Ô 2 (Quan trọng, chưa khẩn cấp) trước khi deadline dồn về Ô 1',
                      textEn: 'Schedule Quadrant 2 tasks (Important, Not Urgent) weekly before deadlines pile into Q1',
                      hint: 'Dành 15 phút tối Chủ nhật chốt lịch ôn PRF192/MAE101.',
                      hintEn: 'Spend 15 minutes Sunday evening blocking study slots.'
                    },
                    {
                      id: 'ssa-chk-2',
                      text: 'Học theo phiên Pomodoro 25 phút tắt thông báo điện thoại, nghỉ 5 phút giữa phiên',
                      textEn: 'Run 25-minute Pomodoro sessions with phone notifications off, 5-minute breaks',
                      hint: 'Sau 4 Pomodoro, nghỉ dài 15–30 phút.',
                      hintEn: 'Take a 15–30 minute break after 4 Pomodoros.'
                    },
                    {
                      id: 'ssa-chk-3',
                      text: 'Dùng Active Recall (tự kiểm tra không nhìn vở) và ghi chú Cornell sau mỗi buổi học',
                      textEn: 'Practice Active Recall (closed-book self-testing) and Cornell notes after class',
                      hint: 'Tóm tắt 3 ý chính ở đáy trang ghi chú.',
                      hintEn: 'Summarize 3 key takeaways at the bottom of your notes.'
                    }
                  ]
                },
                {
                  id: 'ssa-1-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 1 (SSA101)',
                  titleEn: 'Chapter 1 Quick Check (SSA101)',
                  questions: [
                    {
                      id: 'q-ssa-1-1',
                      prompt: 'Việc ôn tập bài giảng hàng tuần trước khi kỳ thi diễn ra 1 tháng thuộc góc phần tư nào trong Ma trận Eisenhower?',
                      promptEn: 'Reviewing lecture notes weekly one month before exams belongs to which Eisenhower Matrix quadrant?',
                      options: [
                        'Ô 2: Quan trọng nhưng Không khẩn cấp (Important, Not Urgent -> Schedule)',
                        'Ô 1: Quan trọng và Khẩn cấp',
                        'Ô 3: Không quan trọng nhưng Khẩn cấp',
                        'Ô 4: Không quan trọng và Không khẩn cấp'
                      ],
                      optionsEn: [
                        'Quadrant 2: Important, Not Urgent (Schedule)',
                        'Quadrant 1: Important and Urgent',
                        'Quadrant 3: Not Important, Urgent',
                        'Quadrant 4: Not Important, Not Urgent'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: Ô 2 là các hoạt động mang lại giá trị dài hạn (học chủ động, rèn kỹ năng) khi chưa bị áp lực deadline.',
                      explanationEn: 'See Section 1: Quadrant 2 covers high-value proactive learning before deadline pressure hits.'
                    }
                  ]
                },
                {
                  id: 'ssa-1-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 1 SSA101 (Slides 1–12)',
                  titleEn: 'SSA101 Chapter 1 Source Files',
                  files: [
                    {
                      id: 'ssa-res-01',
                      label: '1. Exploring College (tiết 1).pptx',
                      labelEn: '1. Exploring College (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/1. Exploring College (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '3032 KB'
                    },
                    {
                      id: 'ssa-res-04',
                      label: '4. Studying, memory and Test taking (tiết 1).pptx',
                      labelEn: '4. Studying, memory and Test taking (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/4. Studying, memory and Test taking (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '2015 KB'
                    },
                    {
                      id: 'ssa-res-07',
                      label: '7. Time Management Skills (tiết 1).pptx',
                      labelEn: '7. Time Management Skills (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/7. Time Management Skills (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '4646 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-ssa-2',
          number: 2,
          title: 'Chương 2: Giao tiếp, Làm việc Nhóm & Đề cương Dự án (Group Project)',
          titleEn: 'Chapter 2: Communication Skills, Teamwork & Group Project Proposal',
          description:
            'Từ slide 13–18 (Academic Development Group Project, Communication skills) và tài liệu thực tế SSA101 De cuong Du an Nhom.docx + _AI-Powered Scholar_ (Học giả thời đại số).docx.',
          descriptionEn:
            'From slides 13–18 (Academic Development Group Project, Communication skills), SSA101 De cuong Du an Nhom.docx, and _AI-Powered Scholar_ (Học giả thời đại số).docx.',
          lessons: [
            {
              id: 'les-ssa-2-1',
              code: 'SSA-2.1',
              title: 'Kỹ năng Giao tiếp, Quản trị Dự án Nhóm (Gantt) & Khảo sát Thực tế',
              titleEn: 'Communication Skills, Group Project Gantt Planning & Survey Execution',
              summary:
                'Phân tích cấu trúc đề cương dự án nhóm thực tế (`Gen Z Học tập với AI như thế nào` trong `SSA101 De cuong Du an Nhom.docx`), sơ đồ Gantt 6 tuần 3 ban trong `_AI-Powered Scholar_` và kỹ năng lắng nghe chủ động (Active Listening).',
              summaryEn:
                'Analyze the real group project proposal (`How Gen Z Studies with AI` in `SSA101 De cuong Du an Nhom.docx`), the 6-week 3-team Gantt plan in `_AI-Powered Scholar_`, and Active Listening.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'ssa-2-1-prose',
                  type: 'prose',
                  heading: '1. Tổ chức Dự án Nhóm & Giao tiếp Học thuật (Slides 13–18)',
                  headingEn: '1. Group Project Structure & Academic Communication (Slides 13–18)',
                  body: 'Trong `SSA101 De cuong Du an Nhom.docx`, một dự án nhóm chuẩn tại ĐH FPT gồm: Thông tin dự án (Tên đề tài: *"Gen Z Học tập với AI như thế nào"*, đối tượng: sinh viên năm nhất ĐH FPT, thời gian: Tuần 4–10), Danh sách thành viên & phân công vai trò (Nhóm trưởng + Thành viên), Mục đích nghiên cứu và Sản phẩm bàn giao (Khảo sát + Phân tích dữ liệu + Báo cáo cuối kỳ + Thuyết trình). Trong `_AI-Powered Scholar_ (Học giả thời đại số).docx`, dự án được điều phối qua **Sơ đồ Gantt 3 giai đoạn (Tuần 1–6)** với 3 ban: **Ban Nội dung**, **Ban Kỹ thuật** và **Ban Truyền thông & Khảo sát**. Về giao tiếp (`16–18. Communication skills.pptx`), cần kết hợp **Active Listening** (lắng nghe chủ động, phản hồi xác nhận) và góp ý xây dựng (Constructive Feedback) thay vì công kích cá nhân.',
                  bodyEn: 'In `SSA101 De cuong Du an Nhom.docx`, a standard FPTU group project defines Project Info (e.g., *"How Gen Z Studies with AI"*, target: FPTU freshmen, Weeks 4–10), Team Roster & Roles (Leader + Members), Research Purpose, and Deliverables (Survey + Data Analysis + Final Report + Presentation). In `_AI-Powered Scholar_.docx`, execution follows a **3-phase Gantt chart (Weeks 1–6)** across 3 teams: **Content**, **Technical**, and **Media & Survey**. For communication (`16–18. Communication skills.pptx`), apply **Active Listening** and Constructive Feedback.'
                },
                {
                  id: 'ssa-2-1-table',
                  type: 'table',
                  heading: 'Cấu trúc Gantt 3 Giai đoạn Dự án "Học giả thời đại số" (SSA101)',
                  headingEn: '3-Phase Gantt Plan for "AI-Powered Scholar" Project (SSA101)',
                  headers: ['Giai đoạn (Phase)', 'Thời gian', 'Hạng mục công việc trọng tâm'],
                  headersEn: ['Phase', 'Timeline', 'Core Deliverables'],
                  rows: [
                    ['Giai đoạn 1: Preparation & Scripting', 'Tuần 1–2', 'Họp Kick-off & Chốt mục tiêu, Thu thập dữ liệu (Google Form), Viết kịch bản 3 tập, Mời khách mời'],
                    ['Giai đoạn 2: Production', 'Tuần 3–4', 'Thu âm/Ghi hình, Hậu kỳ file dài (CapCut/Audacity), Cắt dựng video ngắn (< 1 phút)'],
                    ['Giai đoạn 3: Release & Report', 'Tuần 5–6', 'Phát sóng (Spotify, TikTok, FB), Truyền thông, Thu thập phản hồi & Viết Report tổng kết']
                  ],
                  rowsEn: [
                    ['Phase 1: Preparation & Scripting', 'Weeks 1–2', 'Kick-off & goals, Google Form survey, 3-episode scripting, guest outreach'],
                    ['Phase 2: Production', 'Weeks 3–4', 'Recording, long-form post-production (CapCut/Audacity), short-form clips (< 1 min)'],
                    ['Phase 3: Release & Report', 'Weeks 5–6', 'Publish (Spotify, TikTok, FB), outreach, collect feedback & write final report']
                  ]
                },
                {
                  id: 'ssa-2-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 2 (SSA101)',
                  titleEn: 'Chapter 2 Quick Check (SSA101)',
                  questions: [
                    {
                      id: 'q-ssa-2-1',
                      prompt: 'Trong đề cương dự án nhóm SSA101 (`_AI-Powered Scholar_`), công cụ nào được dùng để lập kế hoạch tiến độ theo từng tuần và từng hạng mục?',
                      promptEn: 'In the SSA101 group project (`_AI-Powered Scholar_`), which tool tracks weekly milestones across phases?',
                      options: [
                        'Sơ đồ Gantt (Gantt Chart)',
                        'Biểu đồ tròn (Pie Chart)',
                        'Ma trận RREF',
                        'Định luật Amdahl'
                      ],
                      optionsEn: [
                        'Gantt Chart',
                        'Pie Chart',
                        'RREF Matrix',
                        'Amdahl’s Law'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem bảng trên và file `_AI-Powered Scholar_`: Sơ đồ Gantt chia rõ 3 giai đoạn (Tuần 1–6) giúp các ban Nội dung, Kỹ thuật, Truyền thông đồng bộ tiến độ.',
                      explanationEn: 'See table above & `_AI-Powered Scholar_`: The Gantt chart maps 3 phases across Weeks 1–6 so all sub-teams stay aligned.'
                    }
                  ]
                },
                {
                  id: 'ssa-2-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 2 SSA101 (Group Project & Communication)',
                  titleEn: 'SSA101 Chapter 2 Source Files',
                  files: [
                    {
                      id: 'ssa-res-13',
                      label: '13. Academic Development Group Project (tiết 1).pptx',
                      labelEn: '13. Academic Development Group Project (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/13. Academic Development Group Project (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '1938 KB'
                    },
                    {
                      id: 'ssa-res-16',
                      label: '16. Communication skills (tiết 1).pptx',
                      labelEn: '16. Communication skills (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/16. Communication skills (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '2844 KB'
                    },
                    {
                      id: 'ssa-res-decuong',
                      label: 'SSA101 De cuong Du an Nhom.docx',
                      labelEn: 'SSA101 Group Project Proposal (DOCX)',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/homework/SSA101 De cuong Du an Nhom.docx',
                      ext: 'docx',
                      sizeLabel: '12 KB'
                    },
                    {
                      id: 'ssa-res-scholar',
                      label: '_AI-Powered Scholar_ (Học giả thời đại số).docx',
                      labelEn: '_AI-Powered Scholar_ (DOCX)',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/homework/_AI-Powered Scholar_ (Học giả thời đại số).docx',
                      ext: 'docx',
                      sizeLabel: '1318 KB'
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'ch-ssa-3',
          number: 3,
          title: 'Chương 3: Đạo đức AI trong Học thuật & Tư duy Số (Digital Age)',
          titleEn: 'Chapter 3: AI Ethics in Higher Education & Thinking Skills for the Digital Age',
          description:
            'Từ slide 22–39 (Information Literacy, AI & Ethics Introduction, How to Use AI to Help Not Cheat, Thinking Skills for the Digital Age): Dùng AI hỗ trợ học tập có trách nhiệm và liêm chính học thuật.',
          descriptionEn:
            'From slides 22–39 (Information Literacy, AI & Ethics Introduction, How to Use AI to Help, Thinking Skills for the Digital Age): Responsible AI use and academic integrity.',
          lessons: [
            {
              id: 'les-ssa-3-1',
              code: 'SSA-3.1',
              title: 'Liêm chính Học thuật, Đạo đức AI & Tư duy Phản biện Thời đại Số',
              titleEn: 'Academic Integrity, AI Ethics & Critical Thinking in the Digital Age',
              summary:
                'Phân biệt dùng AI hỗ trợ (brainstorm, giải thích khái niệm, phản biện) với gian lận học thuật (copy-paste bài làm, bịa nguồn trích dẫn) và kiểm chứng thông tin (Information Literacy).',
              summaryEn:
                'Distinguish ethical AI assistance (brainstorming, concept explanation, critique) from academic dishonesty (copy-pasting submissions, fabricated citations) and Information Literacy.',
              estimatedMinutes: 25,
              blocks: [
                {
                  id: 'ssa-3-1-prose',
                  type: 'prose',
                  heading: '1. Sử dụng AI để Hỗ trợ Học tập, Không làm thay (Help, Not Replace)',
                  headingEn: '1. Using AI to Help Learn, Not Replace Thinking',
                  body: 'Bộ slide `25–32. AI & Ethics` và `37–39. Thinking Skills for the Digital Age.pptx` nhấn mạnh 3 nguyên tắc vàng khi học tập cùng AI: (1) **Minh bạch (Transparency)**: ghi nhận/trích dẫn rõ phần có sử dụng công cụ AI theo quy định giảng viên; (2) **Kiểm chứng (Verification / Information Literacy)**: AI có thể ảo giác (*hallucination*) tạo ra số liệu hoặc tài liệu tham khảo giả, nên mọi thông tin phải đối chiếu với nguồn học thuật uy tín (giáo trình, bài báo khoa học); (3) **Tư duy phản biện (Critical Thinking)**: dùng AI như gia sư đặt câu hỏi phản biện hoặc gợi ý dàn ý, tuyệt đối không sao chép nguyên văn nộp bài (đạo văn / vi phạm liêm chính học thuật).',
                  bodyEn: 'Slides `25–32. AI & Ethics` and `37–39. Thinking Skills for the Digital Age.pptx` emphasize 3 golden rules: (1) **Transparency**: disclose AI assistance per course policy; (2) **Verification (Information Literacy)**: AI can hallucinate facts or citations, so always cross-check with primary academic sources; (3) **Critical Thinking**: use AI as a tutor for brainstorming and feedback—never submit unverified copy-pasted AI output as your own work.'
                },
                {
                  id: 'ssa-3-1-comp',
                  type: 'comparison',
                  heading: 'Dùng AI Sai cách vs Đúng cách trong Học tập Đại học',
                  headingEn: 'Misusing AI vs Ethical AI Use in University Study',
                  leftTitle: 'Sai: Giao phó hoàn toàn & Không kiểm chứng',
                  leftTitleEn: 'Wrong: Blind Delegation & Zero Verification',
                  leftVariant: 'wrong',
                  leftPoints: [
                    'Copy nguyên văn bài viết hoặc code của AI nộp thẳng cho giảng viên.',
                    'Tin tuyệt đối vào trích dẫn / số liệu AI đưa ra mà không kiểm tra nguồn gốc.',
                    'Không hiểu bản chất thuật toán hoặc lập luận trong bài nộp của chính mình.'
                  ],
                  leftPointsEn: [
                    'Copy-pasting AI essays or code directly into graded submissions.',
                    'Trusting AI citations and statistics blindly without checking primary sources.',
                    'Unable to explain or defend the logic in your own submitted work.'
                  ],
                  rightTitle: 'Đúng: Học giả Thời đại AI (AI-Powered Scholar)',
                  rightTitleEn: 'Right: AI-Powered Scholar',
                  rightVariant: 'right',
                  rightPoints: [
                    'Dùng AI giải thích khái niệm khó, gợi ý test case biên hoặc phản biện lập luận.',
                    'Tự viết bài/code, đối chiếu nguồn tài liệu gốc và trích dẫn minh bạch khi được phép.',
                    'Làm chủ tư duy phản biện và chịu trách nhiệm cuối cùng về chất lượng học thuật.'
                  ],
                  rightPointsEn: [
                    'Use AI to clarify tough concepts, suggest edge cases, or critique your draft.',
                    'Write your own code/essays, verify against primary sources, and cite transparently.',
                    'Retain ownership of critical thinking and academic accountability.'
                  ]
                },
                {
                  id: 'ssa-3-1-quiz',
                  type: 'quiz',
                  title: 'Kiểm tra nhanh Chương 3 (SSA101)',
                  titleEn: 'Chapter 3 Quick Check (SSA101)',
                  questions: [
                    {
                      id: 'q-ssa-3-1',
                      prompt: 'Hiện tượng AI tự tạo ra tên sách, tác giả hoặc số liệu thống kê không có thật gọi là gì?',
                      promptEn: 'What is it called when AI invents nonexistent books, authors, or statistics?',
                      options: [
                        'Hallucination (Ảo giác AI)',
                        'Active Recall',
                        'Pomodoro',
                        'Bootstrapping'
                      ],
                      optionsEn: [
                        'Hallucination (AI Hallucination)',
                        'Active Recall',
                        'Pomodoro',
                        'Bootstrapping'
                      ],
                      correctIndex: 0,
                      explanation: 'Xem mục 1: AI có thể gặp hiện tượng Hallucination, vì vậy kỹ năng Information Literacy (kiểm chứng nguồn gốc) là bắt buộc.',
                      explanationEn: 'See Section 1: AI can hallucinate references and facts, making Information Literacy verification essential.'
                    }
                  ]
                },
                {
                  id: 'ssa-3-1-res',
                  type: 'resources',
                  title: 'Tài liệu gốc Chương 3 SSA101 (AI Ethics & Digital Thinking)',
                  titleEn: 'SSA101 Chapter 3 Source Files',
                  files: [
                    {
                      id: 'ssa-res-22',
                      label: '22. Information Literacy (tiết 1).pptx',
                      labelEn: '22. Information Literacy (Session 1).pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/22. Information Literacy (tiết 1).pptx',
                      ext: 'pptx',
                      sizeLabel: '2066 KB'
                    },
                    {
                      id: 'ssa-res-25',
                      label: '25. Session II. AI & Ethics Introduction.pptx',
                      labelEn: '25. Session II. AI & Ethics Introduction.pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/25. Session II. AI & Ethics Introduction.pptx',
                      ext: 'pptx',
                      sizeLabel: '1948 KB'
                    },
                    {
                      id: 'ssa-res-31',
                      label: '31. How to Use AI to Help, Not.pptx',
                      labelEn: '31. How to Use AI to Help, Not.pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/31. How to Use AI to Help, Not.pptx',
                      ext: 'pptx',
                      sizeLabel: '2160 KB'
                    },
                    {
                      id: 'ssa-res-37',
                      label: '37. Session III.Thinking Skills for the Digital Age.pptx',
                      labelEn: '37. Session III.Thinking Skills for the Digital Age.pptx',
                      relativePath: 'Kỳ 1/(SSA101)-Kỹ năng học thuật/slide/37. Session III.Thinking Skills for the Digital Age.pptx',
                      ext: 'pptx',
                      sizeLabel: '2006 KB'
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
