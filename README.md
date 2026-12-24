# CSE122 - 2551271116

Tổng hợp bài tập thực hành môn **CSE122 — Phát triển ứng dụng Web cơ bản** của **Nguyen Minh Anh**.

## Giới thiệu

Repository lưu trữ toàn bộ bài tập HTML5, CSS3 và JavaScript thuần. Mỗi bài nằm trong một thư mục riêng (`exNN/`) với cấu trúc chuẩn: `index.html`, `css/style.css`, `js/script.js` (nếu có) và `images/` (nếu có).

## Cài đặt & Chạy thử

```bash
git clone https://github.com/meenahn4527-jpg/cse122-2551271116.git
cd cse122-2551271116
```

Mở trực tiếp file `exNN/index.html` bằng trình duyệt hoặc chạy server nội bộ:

```bash
# Cách 1: Dùng npx serve
npx serve .

# Cách 2: Dùng Python
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000/ex17/` (thay số bài tương ứng).

## Cấu trúc thư mục

```text
cse122-2551271116/
├── ex01/ .. ex15/    # Các bài thực hành trước
├── ex16/             # Ứng dụng quản lý việc cần làm (To-do List)
├── ex17/             # Form Validation bằng JavaScript
├── ex18/             # Bài viết "Bông điên điển" & danh sách ẩm thực 2 cột
├── ex19/             # Trang địa danh "Mũi Né – Huyền bí và quyến rũ"
├── ex20/             # Phòng thí nghiệm hiệu ứng ảnh (CSS3 & SVG Filter)
├── ex21/             # Bố cục cổng thông tin 4 vùng (CSS Grid Areas)
├── ex22/             # Chuyển đổi giao diện Sáng / Tối (CSS Variables & JS)
├── ex23/             # Thư viện ảnh nghệ thuật (Hover Zoom)
├── ex24/             # Bảng giá dịch vụ 3 gói (Pricing Table, CSS thuần)
├── ex25/             # Trang du lịch Navbar & Grid (Bootstrap 6)
├── ex26/             # Form đăng ký CLB Lập trình Web (Bootstrap 6 + JS)
├── ex27/             # Card, Dialog & Accordion danh lam thắng cảnh (Bootstrap 6)
├── ex28/             # Carousel & Tabs/Pills điểm đến (Bootstrap 6)
├── ex29/             # Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)
├── ex30/             # Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)
├── .gitignore
├── package.json
└── README.md
```

## Mô tả bài 16 – 24

| Thư mục | Tên bài | Công nghệ chính |
| :--- | :--- | :--- |
| `ex16/` | Ứng dụng quản lý việc cần làm (To-do List) | HTML5, CSS3, JavaScript (DOM manipulation, counter, dark mode) |
| `ex17/` | Kiểm tra dữ liệu biểu mẫu (Form Validation) | HTML5, CSS3, JavaScript (`input` & `submit` events, regex email, ARIA) |
| `ex18/` | Bài viết “Bông điên điển” & Ẩm thực miền Nam | HTML5 semantic, CSS Grid 2 cột, `::first-letter`, `columns: 2` |
| `ex19/` | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | HTML5 semantic, CSS Grid 2 cột, `text-shadow`, dashed border |
| `ex20/` | Phòng thí nghiệm hiệu ứng ảnh | HTML5, CSS3 `filter` & `transform`, SVG `<filter id="song">`, JS |
| `ex21/` | Bố cục cổng thông tin 4 vùng | HTML5 semantic, `grid-template-areas`, SVG assets, Responsive |
| `ex22/` | Chuyển đổi giao diện Sáng / Tối | CSS Custom Properties (`:root`, `body.toi`), JS, `localStorage` |
| `ex23/` | Thư viện ảnh nghệ thuật Hover Zoom | HTML5 `<figure>`, CSS Grid 3 cột, `transform: scale(1.12)`, overlay |
| `ex24/` | Bảng giá khoá học 3 gói (Pricing Table) | HTML5, CSS Grid + Flexbox (`flex: 1`), gói Pro nổi bật (`Bootstrap 6`) |
| `ex25/` | Trang du lịch CSE.TLU Travel | Bootstrap 6 (`navbar`, `drawer`, `md:col-4`), CSS3 |
| `ex26/` | Form đăng ký CLB Lập trình Web | Bootstrap 6 (`data-bs-validate`, `form-control`, `radio`, `check`), JS |
| `ex27/` | Danh lam thắng cảnh (Card, Dialog & Accordion) | Bootstrap 6 (`dialog`, native `<details>` accordion), JS module |
| `ex28/` | Khám phá điểm đến (Carousel & Tabs) | Bootstrap 6 (`carousel-overlay`, `nav-pills`, `tab-pane`) |
| `ex29/` | Bảng kết quả học tập & Phân trang | Bootstrap 6 (`table-responsive`, `badge`, `pagination`), JS module |
| `ex30/` | Bảng điều khiển quản trị Admin Dashboard | Bootstrap 6 (`bg-inverse`, `md:col-3`, `progress`, `list-group`) |

## Điểm cải thiện chất lượng

- Sử dụng **tên file tiếng Anh viết thường** (`sesbania-flower.jpg`, `mui-ne-beach.jpg`, `rose.gif`, ...) để đồng nhất và tránh lỗi đặt tên.
- Đầy đủ `<meta name="viewport">`, `<meta name="description">`, thẻ semantic (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`).
- Thêm `defer` cho tất cả thẻ `<script src="js/script.js" defer>`.
- Khai báo `width`, `height` và `aspect-ratio` cho `<img>` để hạn chế dịch chuyển bố cục (CLS).
- Sử dụng biến CSS (`:root`), `@media` responsive và hỗ trợ chế độ tối (`prefers-color-scheme: dark`).

## Tác giả

**Nguyen Minh Anh** — MSSV: `2551271116`
