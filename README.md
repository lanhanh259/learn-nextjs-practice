# learn-nextjs-practice

Code thực hành của khoá Next.js trên trang học. Mỗi bài một thư mục.

| Thư mục | Bài |
|---|---|
| `01-component-jsx/` | Component và JSX |
| `02-props/` | Props |
| `03-state-event/` | State và sự kiện |

## Lấy code

```bash
git clone https://github.com/lanhanh259/learn-nextjs-practice.git
```

Khi có bài mới, gõ trong thư mục `learn-nextjs-practice`:

```bash
git pull
```

## Chạy một bài

Cần Node.js 22.18 trở lên.

```bash
cd 01-component-jsx   # bài 2: cd 02-props, bài 3: cd 03-state-event
npm install
npm run dev
npm test
```

`npm run dev` mở trang ở http://localhost:5173 (nhấn `Ctrl+C` để dừng). `npm test` chạy bộ chấm. Muốn chạy riêng một file test thì thêm một phần tên file, ví dụ `npm test ProductCard`.
