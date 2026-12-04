# Portfolio React · Nguyễn Trọng Phát

Website một trang bằng React, Vite, JavaScript và Tailwind CSS. Nội dung tiếng Anh gồm hồ sơ, kỹ năng, dự án AI, dữ liệu, ESP32, web và thông tin liên hệ.

- [Mở website trên Vercel](https://phat-portfolio-react.vercel.app/)
- [Xem mã nguồn bản Next.js](https://github.com/phatnguyen196-solverboiz/phat-portfolio-nextjs)

![Trang chủ portfolio React](docs/preview.webp)

## Xem tính năng

| Mở trên Vercel | Kết quả |
| --- | --- |
| [Tìm Clause Atlas trong nhóm Web](https://phat-portfolio-react.vercel.app/?tag=web&q=clause+atlas#projects) | Mục **Projects** giữ từ khóa và bộ lọc trên URL để tải lại hoặc chia sẻ. |
| [Mở thẳng chi tiết Clause Atlas](https://phat-portfolio-react.vercel.app/?project=clause-atlas#projects) | Mở hộp chi tiết. Dùng **Copy link** để chia sẻ và phím Esc để đóng. |
| [Mở Lab](https://phat-portfolio-react.vercel.app/#lab) | Chỉnh thông số con lắc và xem đồ thị góc theo thời gian. |
| [Xem hồ sơ và tải CV](https://phat-portfolio-react.vercel.app/#about) | Chọn **Download AI Engineer CV** để tải PDF. |
| [Xem liên hệ](https://phat-portfolio-react.vercel.app/#contact) | Xem các kênh liên hệ trực tiếp. |

Dùng **Ctrl+K** hoặc **⌘K** để tìm nhanh trang, dự án và thao tác như tải CV hoặc đổi theme. Bấm **Save** trên một dự án rồi chọn **Saved** để xem danh sách đã lưu. Trình duyệt ghi lại các dự án đã lưu và lựa chọn giao diện sáng/tối.

## Chạy và build

Yêu cầu Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Mở địa chỉ Vite in trong terminal. Chạy `npm run lint` để kiểm tra mã nguồn, `npm run build` để tạo `dist/`, rồi `npm run preview` để xem bản build.

Để triển khai, import repo vào Vercel với preset **Vite**. Lệnh build và thư mục đầu ra đã có trong `vercel.json`. Mục GitHub dùng API công khai.

## Cấu trúc mã nguồn

| Vị trí | Nội dung |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | Bố cục, bộ lọc và điều hướng tới chi tiết dự án qua URL. |
| [`src/components/`](src/components/) | Thẻ dự án, hộp chi tiết, command palette, Lab và mục liên hệ. |
| [`src/hooks/`](src/hooks/) | `useRepos` tải và lưu tạm dữ liệu GitHub. `useSavedProjects` lưu danh sách dự án giữa các tab. |
| [`src/data/content.js`](src/data/content.js) · [`public/`](public/) | Dữ liệu hồ sơ và dự án, ảnh minh họa và CV. |
