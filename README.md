# learn-nextjs-practice

Code thực hành của khoá Next.js trên trang học. Mỗi bài một thư mục.

Tên thư mục là id của bài, bảng dưới xếp theo thứ tự học. Cứ vào đúng thư mục ghi trong đề.

| Thư mục | Bài |
|---|---|
| `practice-repo/` | K1. Lấy và chấm một bài thực hành |
| `component-jsx/` | K2. Component và JSX |
| `jsx-values/` | K3. Đưa giá trị vào JSX |
| `component-files/` | K4. Tách component ra file |
| `props/` | K6. Props |
| `props-reuse/` | K7. Một component, nhiều thẻ |
| `props-type/` | K8. Khai kiểu props |
| `onclick-event/` | K22. Sự kiện click |
| `state-event/` | K23. State |

## Lấy code

```bash
git clone https://github.com/lanhanh259/learn-nextjs-practice.git
```

Khi có bài mới, gõ trong thư mục `learn-nextjs-practice`:

```bash
git pull
```

Đã tải repo từ trước ngày 25/12/2026: tên thư mục khi đó có số ở đầu, ví dụ `02-props`, nay là `props`. `git pull` báo `would be overwritten by merge` thì cất code đang viết rồi tải lại:

```bash
git stash
git pull
git stash pop
```

Code bạn đã sửa nằm ở thư mục tên mới. File bạn tự tạo, ví dụ `CustomerCard.tsx`, vẫn ở thư mục tên cũ: kéo nó sang `src/` của thư mục tên mới. Thư mục tên cũ chỉ còn `node_modules` thì xoá được.

## Chạy một bài

Cần Node.js `v24.15.0` trở lên trong dòng 24, hoặc `v26`.

```bash
cd practice-repo   # bài khác: đổi tên thư mục theo bảng trên
npm install
npm run dev
npm test
```

`npm run dev` mở trang ở http://localhost:5173 (nhấn `Ctrl+C` để dừng). `npm test` chạy bộ chấm. Lúc mới tải về, bộ chấm báo đỏ vì bài chưa làm.
