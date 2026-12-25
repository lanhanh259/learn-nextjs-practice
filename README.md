# learn-nextjs-practice

Code thực hành của khoá Next.js trên trang học. Mỗi bài một thư mục.

Số thư mục có thể khác số bài. Cứ vào đúng thư mục ghi trong đề.

| Thư mục | Bài |
|---|---|
| `00-practice-repo/` | 1. Lấy và chấm một bài thực hành |
| `01-component-jsx/` | 2. Component và JSX |
| `01b-jsx-values/` | 3. Đưa giá trị vào JSX |
| `01c-component-files/` | 4. Tách component ra file |
| `02-props/` | 5. Props |
| `02b-props-reuse/` | 6. Một component, nhiều thẻ |
| `03-props-type/` | 7. Khai kiểu props |
| `04-onclick-event/` | 8. Sự kiện click |
| `05-state-event/` | 9. State |

## Lấy code

```bash
git clone https://github.com/lanhanh259/learn-nextjs-practice.git
```

Khi có bài mới, gõ trong thư mục `learn-nextjs-practice`:

```bash
git pull
```

## Chạy một bài

Cần Node.js `v24.15.0` trở lên trong dòng 24, hoặc `v26`.

```bash
cd 00-practice-repo   # bài khác: đổi tên thư mục theo bảng trên
npm install
npm run dev
npm test
```

`npm run dev` mở trang ở http://localhost:5173 (nhấn `Ctrl+C` để dừng). `npm test` chạy bộ chấm. Lúc mới tải về, bộ chấm báo đỏ vì bài chưa làm.
