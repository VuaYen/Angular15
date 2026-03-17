# Hướng Dẫn Xây Dựng Trang Web Phim - Angular 15

> Dành cho học sinh tiểu học muốn học lập trình web từ đầu.
> Chúng ta sẽ xây dựng một trang web xem phim giống Netflix!

---

## Mục Lục

1. [Lộ Trình Học Tập](#-lộ-trình-học-tập)
2. [Chuẩn Bị Công Cụ](#-bước-1-chuẩn-bị-công-cụ)
3. [Tạo Dự Án Angular](#-bước-2-tạo-dự-án-angular)
4. [Cấu Trúc Thư Mục](#-bước-3-hiểu-cấu-trúc-thư-mục)
5. [Thiết Lập Màu Sắc](#-bước-4-thiết-lập-màu-sắc-và-font-chữ)
6. [Tạo Header và Footer](#-bước-5-tạo-header-và-footer)
7. [Tạo Dữ Liệu Phim](#-bước-6-tạo-dữ-liệu-phim-local)
8. [Tạo Service Lấy Dữ Liệu](#-bước-7-tạo-service-lấy-dữ-liệu)
9. [Trang Home - Slider Phim](#-bước-8-trang-home---slider-phim)
10. [Trang Movies - Danh Sách Phim](#-bước-9-trang-movies---danh-sách-phim)
11. [Trang TV Shows](#-bước-10-trang-tv-shows)
12. [Trang Genres - Thể Loại](#-bước-11-trang-genres---thể-loại)
13. [Trang Chi Tiết Phim](#-bước-12-trang-chi-tiết-phim)
14. [Routing - Điều Hướng](#-bước-13-routing---điều-hướng-trang)
15. [Đăng Ký Module](#-bước-14-đăng-ký-tất-cả-vào-appmodule)
16. [Chạy Thử](#-bước-15-chạy-thử-trang-web)
17. [Giải Thích Từ Khóa](#-từ-điển-lập-trình)

---

## 🗺 Lộ Trình Học Tập

```
Tuần 1: Chuẩn bị + Hiểu cấu trúc
  ├── Cài đặt công cụ (Node.js, VS Code, Angular CLI)
  ├── Tạo dự án Angular
  └── Hiểu cấu trúc thư mục

Tuần 2: Giao diện cơ bản
  ├── Thiết lập màu sắc (SCSS variables)
  ├── Tạo Header (thanh menu)
  └── Tạo Footer (chân trang)

Tuần 3: Dữ liệu và Service
  ├── Tạo file JSON chứa dữ liệu phim
  ├── Tạo Service để đọc dữ liệu
  └── Hiểu cách Angular lấy dữ liệu

Tuần 4: Trang Home + Slider
  ├── Tạo Slider component
  ├── Thêm animation (hiệu ứng chuyển ảnh)
  └── Hiển thị phim trên Home

Tuần 5: Trang Movies + TV Shows
  ├── Hiển thị danh sách phim dạng lưới (grid)
  ├── Thêm tìm kiếm (search)
  ├── Thêm lọc theo thể loại (filter)
  └── Thêm phân trang (pagination)

Tuần 6: Trang Genres + Chi Tiết
  ├── Trang thể loại phim
  ├── Trang chi tiết từng phim
  └── Kết nối tất cả bằng Routing
```

---

## 📦 Bước 1: Chuẩn Bị Công Cụ

### Cần cài đặt:

| Công cụ | Giải thích | Link tải |
|---------|-----------|----------|
| **Node.js** | Máy chạy JavaScript (giống "động cơ" cho trang web) | nodejs.org |
| **VS Code** | Phần mềm viết code (giống "vở viết bài") | code.visualstudio.com |
| **Angular CLI** | Công cụ tạo dự án Angular (giống "bộ dụng cụ") | Cài bằng lệnh bên dưới |

### Mở Terminal (cửa sổ lệnh) và gõ:

```bash
# Kiểm tra Node.js đã cài chưa
node -v

# Cài Angular CLI (công cụ tạo dự án)
npm install -g @angular/cli@15
```

> 📝 **Ghi chú cho bé:** Terminal là cửa sổ đen đen, nơi mình gõ lệnh để máy tính làm theo. Giống như nói chuyện với máy tính bằng chữ vậy!

---

## 🏗 Bước 2: Tạo Dự Án Angular

```bash
# Tạo dự án mới tên "movies-app"
ng new movies-app --style=scss --routing=true

# Vào thư mục dự án
cd movies-app

# Cài thêm thư viện PrimeFlex (hỗ trợ giao diện)
npm install primeflex
```

> 📝 **Giải thích:**
> - `--style=scss` : Dùng SCSS để viết CSS (SCSS giống CSS nhưng mạnh hơn, có thể dùng biến)
> - `--routing=true` : Tạo sẵn hệ thống chuyển trang (giống mục lục sách)

---

## 📁 Bước 3: Hiểu Cấu Trúc Thư Mục

```
movies-app/
├── src/
│   ├── app/
│   │   ├── components/          👈 Các khối giao diện dùng lại được
│   │   │   └── slider/          👈 Thanh trượt ảnh phim
│   │   ├── pages/               👈 Các trang web
│   │   │   ├── home/            👈 Trang chủ
│   │   │   ├── movies/          👈 Trang danh sách phim
│   │   │   ├── tvshows/         👈 Trang phim truyền hình
│   │   │   ├── genres/          👈 Trang thể loại
│   │   │   └── detail/          👈 Trang chi tiết phim
│   │   ├── shared/              👈 Phần dùng chung cho mọi trang
│   │   │   ├── header/          👈 Thanh menu trên cùng
│   │   │   └── footer/          👈 Chân trang
│   │   ├── services/            👈 Nơi lấy dữ liệu
│   │   │   └── movies.service.ts
│   │   ├── models/              👈 Mô tả dữ liệu phim
│   │   │   └── movie.ts
│   │   ├── app.module.ts        👈 "Sổ đăng ký" của ứng dụng
│   │   ├── app-routing.module.ts 👈 "Bản đồ" các trang
│   │   ├── app.component.ts     👈 Component gốc
│   │   ├── app.component.html   👈 Khung chính của trang web
│   │   └── app.component.scss
│   ├── assets/                  👈 Hình ảnh và dữ liệu
│   │   ├── data/
│   │   │   ├── movies.json      👈 Dữ liệu phim
│   │   │   ├── tvshows.json     👈 Dữ liệu phim truyền hình
│   │   │   └── genres.json      👈 Dữ liệu thể loại
│   │   └── images/
│   │       ├── logo.png         👈 Logo trang web
│   │       ├── backdrops/       👈 Ảnh nền lớn (19 ảnh)
│   │       └── posters/         👈 Ảnh poster phim (19 ảnh)
│   ├── styles/
│   │   ├── _colors.scss         👈 Bảng màu
│   │   └── _init-css.scss       👈 CSS chuẩn hóa (normalize)
│   ├── styles.scss              👈 CSS chung cho toàn trang
│   └── index.html               👈 File HTML gốc
└── angular.json                 👈 Cấu hình dự án
```

> 📝 **Ví dụ dễ hiểu:** Hãy tưởng tượng trang web như một ngôi nhà:
> - `index.html` = Nền nhà
> - `app.component` = Khung nhà (có header ở trên, footer ở dưới)
> - `pages/` = Các phòng (phòng khách = Home, phòng phim = Movies...)
> - `components/` = Đồ nội thất (slider = TV lớn trong phòng khách)
> - `services/` = Người giao hàng (đi lấy dữ liệu phim về)
> - `assets/` = Kho chứa đồ (ảnh, dữ liệu)

---

## 🎨 Bước 4: Thiết Lập Màu Sắc Và Font Chữ

### 4.1. Tạo file màu sắc

📄 **File:** `src/styles/_colors.scss`

```scss
// Bảng màu cho trang web (giống Netflix - tối màu)
$bgColor: #141414;         // Màu nền chính (đen đậm)
$bgColorLight: #212121;    // Màu nền nhạt hơn (cho thẻ phim, menu)
$white: #fff;              // Màu trắng (cho chữ)
$lightGray: #999;          // Màu xám nhạt (cho chữ phụ)
$primaryColor: #ffd54f;    // Màu vàng gold (cho nút bấm, điểm nhấn)
```

> 📝 **Giải thích biến SCSS:**
> ```scss
> // Biến giống như "hộp đựng màu" - đặt tên 1 lần, dùng nhiều lần
> $primaryColor: #ffd54f;   // Tạo hộp tên "primaryColor" chứa màu vàng
>
> .button {
>   color: $primaryColor;   // Lấy màu từ hộp ra dùng
> }
> ```
> Nếu muốn đổi màu, chỉ cần sửa 1 chỗ thôi!

### 4.2. File CSS chính

📄 **File:** `src/styles.scss`

```scss
@import './styles/init-css';    // CSS chuẩn hóa (làm các trình duyệt hiển thị giống nhau)
@import './styles/colors';       // Nhập bảng màu vừa tạo

// Nhập font chữ Roboto từ Google
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@100;300;400;500;700;900&display=swap');

// Nhập bộ icon Material Icons từ Google
@import url('https://fonts.googleapis.com/icon?family=Material+Icons');

// Nhập thư viện PrimeFlex (hỗ trợ margin, padding...)
@import '~primeflex/primeflex.css';

// CSS cho toàn bộ trang web
body {
  font-family: 'Roboto', sans-serif;    // Font chữ
  font-size: 14px;                       // Cỡ chữ
  color: $white;                         // Màu chữ = trắng
  background-color: $bgColor;           // Nền = đen đậm
}

// Tất cả link không có gạch chân, màu trắng
a {
  text-decoration: none;
  color: $white;
}

// Class để hiển thị icon (ngôi sao, tim...)
.app-icon {
  font-family: 'Material Icons';
  font-weight: normal;
  font-style: normal;
  font-size: 24px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  word-wrap: normal;
  direction: ltr;
}

.container {
  margin: 0.5rem;
  padding: 0.5rem;
}
```

> 📝 **Cách dùng icon:**
> ```html
> <!-- Viết tên icon bên trong thẻ có class "app-icon" -->
> <span class="app-icon">star</span>      <!-- ⭐ ngôi sao -->
> <span class="app-icon">favorite</span>  <!-- ❤️ trái tim -->
> <span class="app-icon">search</span>    <!-- 🔍 kính lúp -->
> ```

### 4.3. File HTML gốc

📄 **File:** `src/index.html`

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>MoviesApp</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

> 📝 **`<app-root>`** là gì? Đó là "gốc cây" của ứng dụng Angular. Mọi thứ sẽ được hiển thị bên trong thẻ này.

---

## 🧭 Bước 5: Tạo Header Và Footer

### 5.1. Khung chính (App Component)

📄 **File:** `src/app/app.component.html`

```html
<app-header></app-header>
<router-outlet></router-outlet>
<app-footer></app-footer>
```

> 📝 **Giải thích:**
> ```
> ┌──────────────────────────────┐
> │        <app-header>          │  👈 Menu trên cùng (luôn hiển thị)
> ├──────────────────────────────┤
> │                              │
> │     <router-outlet>          │  👈 Nội dung thay đổi theo trang
> │     (Home / Movies / ...)    │     (giống khung hình trên TV)
> │                              │
> ├──────────────────────────────┤
> │        <app-footer>          │  👈 Chân trang (luôn hiển thị)
> └──────────────────────────────┘
> ```

### 5.2. Tạo Header

Mở Terminal và tạo component:

```bash
ng generate component shared/header
```

📄 **File:** `src/app/shared/header/header.component.html`

```html
<header>
  <nav class="navbar">
    <!-- Logo -->
    <a href="" class="navbar-logo">
      <img src="assets/images/logo.png" alt="" />
    </a>

    <!-- Các link menu -->
    <ul class="navbar-links">
      <li><a routerLink="/">Home</a></li>
      <li><a routerLink="/movies">Movies</a></li>
      <li><a routerLink="/tvshows">TV Shows</a></li>
      <li><a routerLink="/genres">Genres</a></li>
    </ul>
  </nav>
</header>
```

> 📝 **`routerLink` là gì?**
> Giống như nút bấm trên điều khiển TV — bấm "Movies" thì chuyển sang kênh phim!
> ```html
> <a routerLink="/movies">Movies</a>
> <!-- Khi bấm vào → trang web chuyển sang /movies -->
> ```

📄 **File:** `src/app/shared/header/header.component.scss`

```scss
@import '../../../styles/colors';

header {
  .navbar {
    display: flex;                      // Xếp ngang
    align-items: center;               // Căn giữa dọc
    justify-content: space-between;    // Logo trái, menu phải
    padding: 0.5rem 1rem;
    height: 65px;
    background-color: $bgColorLight;   // Nền tối
    margin: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1); // Viền dưới mờ

    &-logo {           // .navbar-logo
      display: block;
      img {
        width: 60px;
      }
    }

    &-links {          // .navbar-links
      display: block;
      padding: 0;
      margin: 0;
      list-style: none;   // Bỏ dấu chấm đầu dòng
      li {
        display: inline;     // Xếp ngang
        margin-right: 15px;
      }
    }
  }
}
```

> 📝 **`display: flex` là gì?**
> Hãy tưởng tượng một sợi dây thun — khi dùng `flex`, các thứ bên trong sẽ xếp hàng trên sợi dây đó:
> ```
> display: flex;    →  [Logo] ─────────── [Home] [Movies] [TV Shows]
> ```

### 5.3. Tạo Footer

```bash
ng generate component shared/footer
```

📄 **File:** `src/app/shared/footer/footer.component.ts`

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  date: Date = new Date();    // Lấy ngày hiện tại → để hiển thị năm
}
```

📄 **File:** `src/app/shared/footer/footer.component.html`

```html
<footer class="footer">
  <span>&copy; {{ date | date: 'yyyy' }} NgMovies All rights reserved.</span>
</footer>
```

> 📝 **`{{ date | date: 'yyyy' }}` là gì?**
> - `{{ }}` = Hiển thị dữ liệu từ TypeScript lên HTML (gọi là **interpolation**)
> - `| date: 'yyyy'` = **Pipe** — biến đổi dữ liệu (lấy chỉ phần năm)
> - Kết quả: `© 2026 NgMovies All rights reserved.`

📄 **File:** `src/app/shared/footer/footer.component.scss`

```scss
@import '../../../styles/colors';

.footer {
  display: flex;
  justify-content: center;   // Căn giữa
  align-items: center;
  height: 65px;
  background-color: $bgColorLight;
}
```

---

## 💾 Bước 6: Tạo Dữ Liệu Phim Local

Thay vì lấy dữ liệu từ internet, chúng ta lưu sẵn trong dự án.

### 6.1. Dữ liệu thể loại

📄 **File:** `src/assets/data/genres.json`

```json
[
  { "id": 28, "name": "Action" },
  { "id": 12, "name": "Adventure" },
  { "id": 16, "name": "Animation" },
  { "id": 35, "name": "Comedy" },
  { "id": 80, "name": "Crime" },
  { "id": 18, "name": "Drama" },
  { "id": 14, "name": "Fantasy" },
  { "id": 27, "name": "Horror" },
  { "id": 9648, "name": "Mystery" },
  { "id": 10749, "name": "Romance" },
  { "id": 878, "name": "Sci-Fi" },
  { "id": 53, "name": "Thriller" },
  { "id": 10751, "name": "Family" }
]
```

### 6.2. Dữ liệu phim

📄 **File:** `src/assets/data/movies.json`

```json
{
  "results": [
    {
      "id": 1290821,
      "title": "Shelter",
      "original_title": "Shelter",
      "original_language": "en",
      "overview": "A man living in self-imposed exile...",
      "backdrop_path": "u6YE4rlEWOiYoqhPJuNvt5GHxgu.jpg",
      "poster_path": "buPFnHZ3xQy6vZEHxbHgL1Pc6CR.jpg",
      "genre_ids": [28, 80, 53],
      "vote_average": 6.6,
      "vote_count": 307,
      "release_date": "2026-01-28",
      "popularity": 298.5,
      "adult": false,
      "video": false
    }
  ]
}
```

> 📝 **JSON là gì?**
> JSON giống một "phiếu thông tin" của phim:
> ```
> ┌─────────────────────────────────────┐
> │ 🎬 Phiếu Thông Tin Phim            │
> │                                     │
> │ Tên phim: Shelter                   │  ← "title"
> │ Mô tả: A man living in...          │  ← "overview"
> │ Điểm: 6.6/10                       │  ← "vote_average"
> │ Thể loại: Action, Crime, Thriller  │  ← "genre_ids"
> │ Ảnh poster: buPFnH...jpg           │  ← "poster_path"
> │ Ảnh nền: u6YE4r...jpg              │  ← "backdrop_path"
> └─────────────────────────────────────┘
> ```

### 6.3. Dữ liệu TV Shows

📄 **File:** `src/assets/data/tvshows.json`

Cấu trúc giống `movies.json` nhưng chứa dữ liệu phim truyền hình.

### 6.4. Hình ảnh

Đặt hình ảnh vào:
- `src/assets/images/logo.png` — Logo trang web
- `src/assets/images/backdrops/` — Ảnh nền lớn (dùng cho slider và trang chi tiết)
- `src/assets/images/posters/` — Ảnh poster phim (dùng cho thẻ phim)

> ⚠️ **Quan trọng:** Tên file ảnh phải khớp với `backdrop_path` và `poster_path` trong JSON!

---

## 🔧 Bước 7: Tạo Service Lấy Dữ Liệu

### 7.1. Tạo Model (mô tả phim)

📄 **File:** `src/app/models/movie.ts`

```typescript
// Interface = "bản thiết kế" mô tả một bộ phim có những gì
export interface Movie {
  adult: boolean;              // Phim người lớn?
  backdrop_path: string;       // Tên file ảnh nền
  genre_ids: number[];         // Danh sách mã thể loại
  id: number;                  // Mã phim (số duy nhất)
  original_language: string;   // Ngôn ngữ gốc
  original_title: string;      // Tên gốc
  overview: string;            // Mô tả phim
  popularity: number;          // Độ phổ biến
  poster_path: string;         // Tên file ảnh poster
  release_date: string;        // Ngày phát hành
  title: string;               // Tên phim
  video: boolean;              // Có video?
  vote_average: number;        // Điểm trung bình
  vote_count: number;          // Số lượt bình chọn
}
```

> 📝 **Interface giống như phiếu đăng ký:**
> Khi điền phiếu, bắt buộc phải có: Họ tên, Tuổi, Địa chỉ...
> Interface bắt buộc dữ liệu phim phải có: title, id, overview...

### 7.2. Tạo Service

```bash
ng generate service services/movies
```

📄 **File:** `src/app/services/movies.service.ts`

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'    // Dùng được ở mọi nơi trong ứng dụng
})
export class MoviesService {

  constructor(private http: HttpClient) {}

  // Lấy danh sách phim
  getMovies() {
    return this.http.get('assets/data/movies.json');
  }

  // Lấy danh sách phim truyền hình
  getTvShows() {
    return this.http.get('assets/data/tvshows.json');
  }

  // Lấy danh sách thể loại
  getGenres() {
    return this.http.get('assets/data/genres.json');
  }
}
```

> 📝 **Service giống người giao hàng:**
> ```
> Component (Nhà bạn)          Service (Shipper)         JSON (Cửa hàng)
>      🏠          ──"Lấy phim đi"──►    🚴    ──────►     📦
>      🏠          ◄──"Đây, phim đây"──  🚴    ◄──────     📦
> ```
> Component nhờ Service đi lấy dữ liệu, rồi Service mang về cho Component hiển thị.

---

## 🎞 Bước 8: Trang Home - Slider Phim

### 8.1. Tạo Slider Component

```bash
ng generate component components/slider
```

📄 **File:** `src/app/components/slider/slider.component.ts`

```typescript
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  selector: 'slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.scss'],
  // Animation: hiệu ứng mờ dần khi chuyển slide
  animations: [
    trigger('slideFade', [
      state('void', style({ opacity: 0 })),        // Bắt đầu: mờ
      transition('void <=> *', [animate('1s')])     // Chuyển: 1 giây
    ])
  ]
})
export class SliderComponent implements OnInit {
  @Input() items: Movie[] = [];    // Nhận danh sách phim từ bên ngoài
  currentSlideIndex: number = 0;   // Slide đang hiển thị

  ngOnInit(): void {
    // Tự chuyển slide mỗi 5 giây
    setInterval(() => {
      this.currentSlideIndex = ++this.currentSlideIndex % this.items.length;
    }, 5000);
  }
}
```

> 📝 **@Input() là gì?**
> Giống ổ cắm điện — cho phép bên ngoài "cắm" dữ liệu vào:
> ```html
> <!-- Bên ngoài "cắm" danh sách phim vào slider -->
> <slider [items]="movies"></slider>
> ```

> 📝 **Animation giải thích:**
> ```
> Slide 1 (đang hiện)  ──[mờ dần 1 giây]──►  Biến mất
> Slide 2 (ẩn)         ──[hiện dần 1 giây]──►  Hiện lên
> ```

📄 **File:** `src/app/components/slider/slider.component.html`

```html
<div class="slider">
  <!-- Lặp qua danh sách phim -->
  <ng-container *ngFor="let item of items; let i = index">

    <!-- Chỉ hiện slide đang được chọn -->
    <div class="slide" *ngIf="i == currentSlideIndex" @slideFade>

      <!-- Ảnh nền -->
      <div class="slide-bg">
        <img
          class="slide-bg-image"
          [src]="'assets/images/backdrops/' + item.backdrop_path"
          alt=""
        />
      </div>

      <!-- Thông tin phim -->
      <div class="slide-pane">
        <h2 class="name">{{ item.title }} - {{ i }}</h2>
        <div class="meta">
          <div class="info">
            <span class="rating">
              <span class="app-icon">star</span>
              <span class="rating-value">{{ item.vote_average }}</span>
              <span>/10</span>
            </span>
            <span>{{ item.vote_count }}</span>
            <span>{{ item.release_date | date : 'yyyy' }}</span>
          </div>
        </div>
        <div class="desc mt-6">
          {{ item.overview }}
        </div>
      </div>
    </div>

  </ng-container>
</div>
```

> 📝 **`*ngFor` là gì?**
> Giống máy photocopy — lặp lại 1 mẫu cho mỗi phim:
> ```
> *ngFor="let item of items"
>
> items = [Phim A, Phim B, Phim C]
>         ↓         ↓         ↓
>     [Thẻ A]   [Thẻ B]   [Thẻ C]    ← Tạo 3 thẻ giống nhau
> ```

> 📝 **`*ngIf` là gì?**
> Giống công tắc đèn — bật/tắt hiển thị:
> ```
> *ngIf="i == currentSlideIndex"
>
> currentSlideIndex = 1
> Slide 0: TẮT ❌
> Slide 1: BẬT ✅  ← Chỉ slide này hiện
> Slide 2: TẮT ❌
> ```

📄 **File:** `src/app/components/slider/slider.component.scss`

```scss
@import '../../../styles/colors';

.slider {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 35rem;              // Chiều cao slider
  position: relative;

  .slide {
    position: absolute;       // Các slide chồng lên nhau
    width: 100%;
    display: flex;
    height: 35rem;

    &-bg {
      position: relative;
      display: flex;
      flex: 1 1 auto;

      // Lớp phủ gradient (tối dần từ trái sang phải)
      &:after {
        position: absolute;
        top: 0; right: 0; bottom: 0; left: 0;
        display: block;
        content: '';
        background-image: linear-gradient(
          90deg,
          rgba(0, 0, 0, 1) 0%,        // Bên trái: đen hoàn toàn
          rgba(0, 0, 0, 1) 11%,
          rgba(255, 255, 255, 0) 100%  // Bên phải: trong suốt
        );
      }

      &-image {
        height: 100%;
        width: 100%;
        object-fit: cover;    // Ảnh phủ kín không méo
      }
    }

    &-pane {
      position: absolute;     // Nổi trên ảnh
      width: 45%;
      top: 5rem;
      left: 5rem;

      .name { font-size: 2.8rem; }

      .meta {
        font-size: 1.4rem;
        color: $lightGray;

        .info {
          display: flex;
          > span {
            &:not(:last-child):after {
              content: '|';          // Dấu ngăn cách
              margin-right: 9px;
              margin-left: 9px;
            }
          }

          .rating {
            display: flex;
            align-items: center;
            .app-icon { margin-right: 5px; color: #d4af37; }
            &-value { color: $white; }
          }
        }
      }

      .desc {
        font-size: 1.2rem;
        line-height: 1.6;
      }
    }
  }
}
```

> 📝 **`position: absolute` + `position: relative` giống gì?**
> ```
> relative = Cái khung ảnh (đặt trên tường)
>   absolute = Tấm ảnh (đặt BÊN TRONG khung, ở vị trí bất kỳ)
> ```

### 8.2. Trang Home

```bash
ng generate component pages/home
```

📄 **File:** `src/app/pages/home/home.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  movies: any = [];    // Mảng chứa danh sách phim

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    // Khi trang mở → lấy danh sách phim
    this.moviesService.getMovies().subscribe((response: any) => {
      this.movies = response.results;
    });
  }
}
```

> 📝 **`.subscribe()` là gì?**
> Giống đặt hàng online:
> ```
> 1. Bạn đặt hàng    →  moviesService.getMovies()
> 2. Chờ giao hàng    →  .subscribe(...)
> 3. Hàng đến         →  (response) => { this.movies = response.results }
> ```

📄 **File:** `src/app/pages/home/home.component.html`

```html
<slider [items]="movies"></slider>
```

> Đơn giản vậy thôi! Truyền danh sách phim vào slider.

---

## 🎬 Bước 9: Trang Movies - Danh Sách Phim

```bash
ng generate component pages/movies
```

📄 **File:** `src/app/pages/movies/movies.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.scss']
})
export class MoviesComponent implements OnInit {
  movies: any[] = [];           // Tất cả phim
  filteredMovies: any[] = [];   // Phim sau khi lọc
  pagedMovies: any[] = [];      // Phim của trang hiện tại
  genres: any[] = [];           // Danh sách thể loại
  genreId: number | null = null;
  pageTitle = 'Movies';
  searchText = '';                        // Từ khóa tìm kiếm
  selectedGenreId: number | null = null;  // Thể loại đang chọn
  currentPage = 1;                        // Trang hiện tại
  pageSize = 8;                           // 8 phim mỗi trang
  totalPages = 1;                         // Tổng số trang

  constructor(
    private moviesService: MoviesService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Lấy danh sách thể loại
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
    });

    // Kiểm tra URL có chứa genreId không (VD: /movies/genres/28)
    this.route.params.subscribe(params => {
      this.genreId = params['genreId'] ? +params['genreId'] : null;
      this.selectedGenreId = this.genreId;
      this.loadMovies();
    });
  }

  // Lấy danh sách phim
  loadMovies(): void {
    this.moviesService.getMovies().subscribe((response: any) => {
      this.movies = response.results;
      if (this.genreId) {
        const genre = this.genres.find(g => g.id === this.genreId);
        this.pageTitle = genre ? genre.name + ' Movies' : 'Movies';
      } else {
        this.pageTitle = 'Movies';
      }
      this.applyFilters();
    });
  }

  // Lọc phim theo từ khóa và thể loại
  applyFilters(): void {
    let result = this.movies;

    // Lọc theo tên phim
    if (this.searchText.trim()) {
      const query = this.searchText.toLowerCase();
      result = result.filter(m => m.title.toLowerCase().includes(query));
    }

    // Lọc theo thể loại
    const activeGenre = this.selectedGenreId || this.genreId;
    if (activeGenre) {
      result = result.filter(m => m.genre_ids.includes(activeGenre));
    }

    this.filteredMovies = result;
    this.currentPage = 1;     // Reset về trang 1
    this.updatePage();
  }

  // Cập nhật phim theo trang
  updatePage(): void {
    this.totalPages = Math.ceil(this.filteredMovies.length / this.pageSize) || 1;
    const start = (this.currentPage - 1) * this.pageSize;
    this.pagedMovies = this.filteredMovies.slice(start, start + this.pageSize);
  }

  // Chuyển trang
  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePage();
    }
  }

  // Khi đổi thể loại
  onGenreChange(): void {
    this.genreId = null;
    this.pageTitle = 'Movies';
    if (this.selectedGenreId) {
      const genre = this.genres.find(g => g.id === this.selectedGenreId);
      if (genre) this.pageTitle = genre.name + ' Movies';
    }
    this.applyFilters();
  }

  // Chuyển mã thể loại thành tên
  getGenreNames(genreIds: number[]): string {
    return genreIds
      .map(id => {
        const genre = this.genres.find(g => g.id === id);
        return genre ? genre.name : '';
      })
      .filter(n => n)
      .join(', ');
  }

  // Tạo mảng số trang [1, 2, 3...]
  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }
}
```

> 📝 **Phân trang hoạt động thế nào?**
> ```
> Có 19 phim, mỗi trang 8 phim:
>
> Trang 1: phim 1-8     [1] [2] [3]    ← 3 trang
> Trang 2: phim 9-16
> Trang 3: phim 17-19
>
> Công thức:
>   totalPages = Math.ceil(19 / 8) = 3
>   start = (currentPage - 1) * 8
>   Trang 1: start = 0  → slice(0, 8)   → phim 1-8
>   Trang 2: start = 8  → slice(8, 16)  → phim 9-16
>   Trang 3: start = 16 → slice(16, 24) → phim 17-19
> ```

📄 **File:** `src/app/pages/movies/movies.component.html`

```html
<div class="container">
  <h1 class="page-title">{{ pageTitle }}</h1>

  <!-- Thanh công cụ: Tìm kiếm + Lọc thể loại -->
  <div class="toolbar">
    <input
      type="text"
      class="search-input"
      placeholder="Search movies..."
      [(ngModel)]="searchText"
      (ngModelChange)="applyFilters()"
    />
    <select class="genre-select" [(ngModel)]="selectedGenreId" (ngModelChange)="onGenreChange()">
      <option [ngValue]="null">All Genres</option>
      <option *ngFor="let genre of genres" [ngValue]="genre.id">{{ genre.name }}</option>
    </select>
  </div>

  <!-- Lưới phim -->
  <div class="movies-grid">
    <a class="movie-card" *ngFor="let movie of pagedMovies" [routerLink]="['/movie', movie.id]">
      <div class="movie-card-poster">
        <img [src]="'assets/images/posters/' + movie.poster_path" [alt]="movie.title" />
        <div class="movie-card-rating">
          <span class="app-icon">star</span>
          <span>{{ movie.vote_average | number:'1.1-1' }}</span>
        </div>
      </div>
      <div class="movie-card-info">
        <h3 class="movie-card-title">{{ movie.title }}</h3>
        <p class="movie-card-genre">{{ getGenreNames(movie.genre_ids) }}</p>
        <p class="movie-card-date">{{ movie.release_date | date:'mediumDate' }}</p>
      </div>
    </a>
  </div>

  <!-- Không tìm thấy -->
  <div class="no-results" *ngIf="filteredMovies.length === 0">No movies found.</div>

  <!-- Phân trang -->
  <div class="pagination" *ngIf="totalPages > 1">
    <button class="page-btn" (click)="goToPage(currentPage - 1)" [disabled]="currentPage === 1">
      Prev
    </button>
    <button
      class="page-btn"
      *ngFor="let p of pages"
      [class.active]="p === currentPage"
      (click)="goToPage(p)"
    >
      {{ p }}
    </button>
    <button class="page-btn" (click)="goToPage(currentPage + 1)" [disabled]="currentPage === totalPages">
      Next
    </button>
  </div>
</div>
```

> 📝 **`[(ngModel)]` là gì?**
> Giống dây kết nối 2 chiều giữa ô input và biến:
> ```
> Gõ "Spider" vào ô input → searchText = "Spider"
> searchText = "Spider"   → Ô input hiện "Spider"
>
> [(ngModel)]="searchText"  ← Dây kết nối 2 chiều
> ```

📄 **File:** `src/app/pages/movies/movies.component.scss`

```scss
@import '../../../styles/colors';

.container { padding: 2rem 3rem; }
.page-title { font-size: 2rem; margin-bottom: 1.5rem; }

// Thanh tìm kiếm + lọc
.toolbar {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;        // Xuống dòng nếu hẹp
}

.search-input {
  flex: 1;
  min-width: 200px;
  padding: 0.6rem 1rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background-color: $bgColorLight;
  color: $white;
  font-size: 0.95rem;
  outline: none;
  &::placeholder { color: $lightGray; }
  &:focus { border-color: $primaryColor; }
}

.genre-select {
  padding: 0.6rem 1rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background-color: $bgColorLight;
  color: $white;
  font-size: 0.95rem;
  outline: none;
  cursor: pointer;
  &:focus { border-color: $primaryColor; }
}

// Lưới phim tự động điều chỉnh
.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.5rem;
}

// Thẻ phim
.movie-card {
  background-color: $bgColorLight;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
  &:hover { transform: scale(1.03); }   // Phóng to nhẹ khi rê chuột

  &-poster {
    position: relative;
    img { width: 100%; height: 270px; object-fit: cover; display: block; }
  }

  &-rating {
    position: absolute;
    top: 8px; right: 8px;
    background: rgba(0, 0, 0, 0.75);
    padding: 4px 8px;
    border-radius: 4px;
    display: flex; align-items: center; gap: 4px;
    font-size: 0.85rem;
    .app-icon { font-size: 16px; color: #d4af37; }
  }

  &-info { padding: 0.75rem; }

  &-title {
    font-size: 1rem; margin: 0 0 0.3rem;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }

  &-genre, &-date {
    font-size: 0.8rem; color: $lightGray; margin: 0;
  }
  &-genre {
    margin-bottom: 0.2rem;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
}

.no-results { text-align: center; color: $lightGray; font-size: 1.1rem; padding: 3rem 0; }

// Nút phân trang
.pagination { display: flex; justify-content: center; gap: 0.5rem; margin-top: 2rem; }

.page-btn {
  padding: 0.5rem 0.9rem;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background-color: $bgColorLight;
  color: $white;
  cursor: pointer;
  font-size: 0.9rem;
  &:hover:not(:disabled) { border-color: $primaryColor; }
  &.active { background-color: $primaryColor; color: #000; border-color: $primaryColor; }
  &:disabled { opacity: 0.4; cursor: default; }
}
```

> 📝 **CSS Grid giải thích:**
> ```
> grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
>
> Nghĩa là: Tự động xếp các thẻ phim thành hàng.
> Mỗi thẻ rộng TỐI THIỂU 180px, TỐI ĐA bằng nhau.
>
> Màn hình rộng:  [Phim1] [Phim2] [Phim3] [Phim4] [Phim5]
> Màn hình hẹp:   [Phim1] [Phim2] [Phim3]
>                  [Phim4] [Phim5]
> ```

---

## 📺 Bước 10: Trang TV Shows

```bash
ng generate component pages/tvshows
```

Trang này **gần giống hệt** trang Movies, chỉ khác:
- Gọi `getTvShows()` thay vì `getMovies()`
- Link đến `/tvshow/:id` thay vì `/movie/:id`
- Tiêu đề "TV Shows"

> 📝 **Mẹo:** Copy code từ trang Movies, rồi đổi tên biến `movies` → `tvshows`, `filteredMovies` → `filteredShows`, `pagedMovies` → `pagedShows`.

---

## 🏷 Bước 11: Trang Genres - Thể Loại

```bash
ng generate component pages/genres
```

📄 **File:** `src/app/pages/genres/genres.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { MoviesService } from '../../services/movies.service';

@Component({
  selector: 'app-genres',
  templateUrl: './genres.component.html',
  styleUrls: ['./genres.component.scss']
})
export class GenresComponent implements OnInit {
  genres: any[] = [];
  filteredGenres: any[] = [];
  moviesByGenre: { [key: number]: number } = {};  // Đếm phim theo thể loại
  searchText = '';

  constructor(private moviesService: MoviesService) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
      this.filteredGenres = genres;
    });

    // Đếm số phim cho mỗi thể loại
    this.moviesService.getMovies().subscribe((response: any) => {
      const movies = response.results;
      for (const movie of movies) {
        for (const genreId of movie.genre_ids) {
          this.moviesByGenre[genreId] = (this.moviesByGenre[genreId] || 0) + 1;
        }
      }
    });
  }

  applyFilter(): void {
    if (this.searchText.trim()) {
      const query = this.searchText.toLowerCase();
      this.filteredGenres = this.genres.filter(g => g.name.toLowerCase().includes(query));
    } else {
      this.filteredGenres = this.genres;
    }
  }

  getCount(genreId: number): number {
    return this.moviesByGenre[genreId] || 0;
  }
}
```

📄 **File:** `src/app/pages/genres/genres.component.html`

```html
<div class="container">
  <h1 class="page-title">Genres</h1>

  <div class="toolbar">
    <input type="text" class="search-input" placeholder="Search genres..."
      [(ngModel)]="searchText" (ngModelChange)="applyFilter()" />
  </div>

  <div class="genres-grid">
    <!-- Mỗi thẻ thể loại → bấm vào → đi tới trang phim lọc theo thể loại -->
    <a class="genre-card" *ngFor="let genre of filteredGenres"
       [routerLink]="['/movies/genres', genre.id]">
      <h3 class="genre-card-name">{{ genre.name }}</h3>
      <p class="genre-card-count">{{ getCount(genre.id) }} movies</p>
    </a>
  </div>

  <div class="no-results" *ngIf="filteredGenres.length === 0">No genres found.</div>
</div>
```

---

## 📋 Bước 12: Trang Chi Tiết Phim

```bash
ng generate component pages/detail
```

📄 **File:** `src/app/pages/detail/detail.component.ts`

```typescript
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MoviesService } from '../../services/movies.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit {
  item: any = null;        // Phim đang xem
  genres: any[] = [];
  type = 'movie';          // 'movie' hoặc 'tvshow'

  constructor(
    private route: ActivatedRoute,
    private moviesService: MoviesService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.moviesService.getGenres().subscribe((genres: any) => {
      this.genres = genres;
    });

    this.route.params.subscribe(params => {
      const id = +params['id'];    // Lấy id từ URL (VD: /movie/123 → id = 123)
      this.type = this.route.snapshot.data['type'] || 'movie';

      // Tùy loại → lấy từ movies hoặc tvshows
      if (this.type === 'tvshow') {
        this.moviesService.getTvShows().subscribe((response: any) => {
          this.item = response.results.find((m: any) => m.id === id);
        });
      } else {
        this.moviesService.getMovies().subscribe((response: any) => {
          this.item = response.results.find((m: any) => m.id === id);
        });
      }
    });
  }

  // Trả về mảng tên thể loại
  getGenreNames(genreIds: number[]): string[] {
    return genreIds
      .map(id => {
        const genre = this.genres.find(g => g.id === id);
        return genre ? genre.name : '';
      })
      .filter(n => n);
  }

  // Quay lại trang trước
  goBack(): void {
    this.location.back();
  }
}
```

> 📝 **`this.route.params` là gì?**
> Đọc thông tin từ URL:
> ```
> URL: /movie/123
> params['id'] = '123'        ← Lấy ra số 123
> +params['id'] = 123         ← Dấu + chuyển chữ "123" thành số 123
> ```

> 📝 **`.find()` là gì?**
> Tìm 1 phim có id trùng khớp trong danh sách:
> ```
> [Phim id=1, Phim id=2, Phim id=123]
>                              ↑
> .find(m => m.id === 123)  →  Tìm thấy!
> ```

📄 **File:** `src/app/pages/detail/detail.component.html`

```html
<div class="detail" *ngIf="item">
  <!-- Ảnh nền lớn -->
  <div class="detail-backdrop">
    <img [src]="'assets/images/backdrops/' + item.backdrop_path" [alt]="item.title" />
    <div class="detail-backdrop-overlay"></div>
  </div>

  <div class="detail-content">
    <button class="back-btn" (click)="goBack()">Back</button>

    <div class="detail-layout">
      <!-- Poster bên trái -->
      <div class="detail-poster">
        <img [src]="'assets/images/posters/' + item.poster_path" [alt]="item.title" />
      </div>

      <!-- Thông tin bên phải -->
      <div class="detail-info">
        <h1 class="detail-title">{{ item.title }}</h1>

        <!-- Điểm đánh giá, ngày phát hành -->
        <div class="detail-meta">
          <span class="detail-rating">
            <span class="star">star</span>
            {{ item.vote_average | number:'1.1-1' }}
          </span>
          <span class="detail-votes">{{ item.vote_count }} votes</span>
          <span class="detail-date">{{ item.release_date | date:'mediumDate' }}</span>
          <span class="detail-type">{{ type === 'tvshow' ? 'TV Show' : 'Movie' }}</span>
        </div>

        <!-- Thể loại dạng nhãn -->
        <div class="detail-genres">
          <span class="genre-tag" *ngFor="let name of getGenreNames(item.genre_ids)">
            {{ name }}
          </span>
        </div>

        <!-- Mô tả phim -->
        <div class="detail-section">
          <h3>Overview</h3>
          <p class="detail-overview">{{ item.overview }}</p>
        </div>

        <!-- Thông tin chi tiết -->
        <div class="detail-section">
          <h3>Details</h3>
          <div class="detail-grid">
            <div class="detail-field">
              <span class="label">Original Title</span>
              <span class="value">{{ item.original_title }}</span>
            </div>
            <div class="detail-field">
              <span class="label">Language</span>
              <span class="value">{{ item.original_language | uppercase }}</span>
            </div>
            <div class="detail-field">
              <span class="label">Popularity</span>
              <span class="value">{{ item.popularity | number:'1.1-1' }}</span>
            </div>
            <div class="detail-field">
              <span class="label">Release Date</span>
              <span class="value">{{ item.release_date | date:'longDate' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## 🗺 Bước 13: Routing - Điều Hướng Trang

📄 **File:** `src/app/app-routing.module.ts`

```typescript
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MoviesComponent } from './pages/movies/movies.component';
import { TvshowsComponent } from './pages/tvshows/tvshows.component';
import { GenresComponent } from './pages/genres/genres.component';
import { DetailComponent } from './pages/detail/detail.component';

// "Bản đồ" các trang web
const routes: Routes = [
  { path: '',                       component: HomeComponent },       // Trang chủ
  { path: 'movies',                 component: MoviesComponent },     // Danh sách phim
  { path: 'movies/genres/:genreId', component: MoviesComponent },     // Phim theo thể loại
  { path: 'movie/:id',              component: DetailComponent,       // Chi tiết phim
                                     data: { type: 'movie' } },
  { path: 'tvshows',                component: TvshowsComponent },    // Phim truyền hình
  { path: 'tvshow/:id',             component: DetailComponent,       // Chi tiết TV show
                                     data: { type: 'tvshow' } },
  { path: 'genres',                 component: GenresComponent },     // Thể loại
  { path: '**',                     redirectTo: '' }                  // Không tìm thấy → về Home
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
```

> 📝 **Routing giống bản đồ:**
> ```
> URL bạn gõ          →  Trang hiển thị
> ─────────────────────────────────────
> /                    →  🏠 Home (Slider)
> /movies              →  🎬 Danh sách phim
> /movies/genres/28    →  🎬 Phim thể loại Action
> /movie/123           →  📋 Chi tiết phim #123
> /tvshows             →  📺 Phim truyền hình
> /tvshow/90001        →  📋 Chi tiết TV show #90001
> /genres              →  🏷 Danh sách thể loại
> /xyz (sai)           →  🏠 Quay về Home
> ```

> 📝 **`:id` và `:genreId` là gì?**
> Đó là **tham số** — phần thay đổi trong URL:
> ```
> /movie/:id
> /movie/123    ← :id = 123
> /movie/456    ← :id = 456
> ```

---

## 📝 Bước 14: Đăng Ký Tất Cả Vào AppModule

📄 **File:** `src/app/app.module.ts`

```typescript
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { MoviesComponent } from './pages/movies/movies.component';
import { TvshowsComponent } from './pages/tvshows/tvshows.component';
import { GenresComponent } from './pages/genres/genres.component';
import { DetailComponent } from './pages/detail/detail.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { SliderComponent } from './components/slider/slider.component';

@NgModule({
  // Đăng ký tất cả component (giống danh sách học sinh trong lớp)
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    MoviesComponent,
    TvshowsComponent,
    GenresComponent,
    DetailComponent,
    SliderComponent
  ],
  // Đăng ký tất cả module cần dùng (giống sách giáo khoa)
  imports: [
    BrowserModule,            // Chạy trên trình duyệt
    BrowserAnimationsModule,  // Hiệu ứng animation (cho Slider)
    AppRoutingModule,         // Hệ thống chuyển trang
    HttpClientModule,         // Đọc file JSON
    FormsModule               // Ô tìm kiếm [(ngModel)]
  ],
  providers: [],
  bootstrap: [AppComponent]   // Component khởi động đầu tiên
})
export class AppModule {}
```

> ⚠️ **Quan trọng:** Mỗi component tạo mới PHẢI được thêm vào `declarations`. Nếu quên → Angular sẽ báo lỗi!

> 📝 **Ví dụ dễ hiểu:**
> ```
> AppModule giống "Sổ đăng ký lớp học":
>
> declarations = Danh sách học sinh (các component)
>   - HeaderComponent  (Bạn Header)
>   - FooterComponent  (Bạn Footer)
>   - HomeComponent    (Bạn Home)
>   - ...
>
> imports = Sách giáo khoa (các module)
>   - BrowserModule         (Sách Trình duyệt)
>   - FormsModule           (Sách Biểu mẫu)
>   - HttpClientModule      (Sách Mạng)
>   - BrowserAnimationsModule (Sách Hoạt hình)
> ```

---

## 🚀 Bước 15: Chạy Thử Trang Web

```bash
# Chạy server phát triển
ng serve

# Hoặc chạy trên cổng cụ thể
ng serve --port 4200
```

Mở trình duyệt và vào: **http://localhost:4200**

```
┌───────────────────────────────────────────────┐
│  [Logo]    Home  Movies  TV Shows  Genres     │  ← Header
├───────────────────────────────────────────────┤
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │  Ảnh nền phim lớn (Slider)              │  │  ← Trang Home
│  │  🌟 Shelter - 6.6/10                   │  │
│  │  A man living in self-imposed exile...  │  │
│  └─────────────────────────────────────────┘  │
│                                               │
├───────────────────────────────────────────────┤
│  © 2026 NgMovies All rights reserved.         │  ← Footer
└───────────────────────────────────────────────┘
```

### Kiểm tra các trang:

| URL | Kết quả mong đợi |
|-----|-------------------|
| `http://localhost:4200` | Trang Home với Slider |
| `http://localhost:4200/movies` | Lưới phim + tìm kiếm + lọc + phân trang |
| `http://localhost:4200/tvshows` | Lưới TV shows |
| `http://localhost:4200/genres` | Danh sách thể loại |
| `http://localhost:4200/movie/1290821` | Chi tiết phim Shelter |
| `http://localhost:4200/tvshow/90001` | Chi tiết TV show Dark Horizons |

---

## 📖 Từ Điển Lập Trình

| Từ | Giải thích | Ví dụ thực tế |
|----|-----------|---------------|
| **Component** | Khối giao diện (có HTML + CSS + TypeScript) | Header, Footer, Slider là các component |
| **Module** | Gói chứa nhiều component và tính năng | AppModule chứa tất cả component |
| **Service** | Nơi xử lý dữ liệu (đi lấy, đi gửi) | MoviesService đi lấy danh sách phim |
| **Route** | Đường dẫn tới một trang | `/movies` → trang danh sách phim |
| **Template** | File HTML của component | `home.component.html` |
| **Directive** | Lệnh đặc biệt trong HTML | `*ngFor` (lặp), `*ngIf` (ẩn/hiện) |
| **Pipe** | Biến đổi dữ liệu hiển thị | `date:'yyyy'` (hiện năm), `number:'1.1-1'` (1 số thập phân) |
| **Binding** | Kết nối dữ liệu TypeScript ↔ HTML | `{{ title }}`, `[src]="url"`, `(click)="doSomething()"` |
| **Interface** | Mô tả cấu trúc dữ liệu | Interface Movie mô tả phim cần có title, id... |
| **Observable** | Dữ liệu đến sau (bất đồng bộ) | `http.get()` trả về Observable, dùng `.subscribe()` để nhận |
| **JSON** | Định dạng lưu dữ liệu (giống bảng) | `{ "title": "Spider-Man", "rating": 8.5 }` |
| **SCSS** | CSS nâng cao (có biến, lồng nhau) | `$primaryColor: #ffd54f;` |
| **TypeScript** | JavaScript nâng cao (có kiểu dữ liệu) | `movies: any[] = [];` |

---

## 💡 Mẹo Và Ghi Chú Quan Trọng

### Lỗi thường gặp và cách sửa:

| Lỗi | Nguyên nhân | Cách sửa |
|-----|-------------|----------|
| `'app-xxx' is not a known element` | Quên đăng ký component | Thêm vào `declarations` trong `app.module.ts` |
| `Can't bind to 'ngModel'` | Quên import FormsModule | Thêm `FormsModule` vào `imports` trong `app.module.ts` |
| `No provider for HttpClient` | Quên import HttpClientModule | Thêm `HttpClientModule` vào `imports` |
| Ảnh không hiện | Sai đường dẫn hoặc tên file | Kiểm tra file có trong `src/assets/images/` không |
| Trang trắng khi chuyển route | Quên thêm route | Kiểm tra `app-routing.module.ts` |
| Animation không chạy | Quên BrowserAnimationsModule | Thêm vào `imports` |

### Thứ tự học gợi ý:

```
1. HTML + CSS cơ bản (2 tuần)
   ↓
2. TypeScript cơ bản (1 tuần)
   ↓
3. Angular cơ bản: Component, Template, Directive (2 tuần)
   ↓
4. Angular nâng cao: Service, Routing, Pipe (2 tuần)
   ↓
5. Xây dựng project này! (2 tuần)
```

---

> 🎉 **Chúc mừng!** Nếu bạn đã đọc đến đây và code theo từng bước, bạn đã xây dựng được một trang web xem phim hoàn chỉnh! Hãy thử thay đổi màu sắc, thêm phim mới, hoặc tạo thêm tính năng nhé!
