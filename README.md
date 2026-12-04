# Nguyễn Trọng Phát · Portfolio React

Portfolio một trang dùng React, Vite và Tailwind CSS. Nội dung tiếng Việt gồm giới thiệu, kỹ năng, dự án, các repo GitHub công khai và liên hệ. Bản App Router có repo và cấu hình Vercel riêng tại [phat-portfolio-nextjs](https://github.com/phatnguyen196-solverboiz/phat-portfolio-nextjs).

## Chạy trên máy

Cần Node.js 24 và npm.

```sh
npm ci
npm run dev
```

`npm run lint` kiểm tra mã nguồn. `npm run build` ghi bản production vào `dist/`. Dùng `npm run preview` để xem bản đã build.

## Deploy trên Vercel

1. Trong Vercel, chọn **Add New → Project**, rồi import [phat-portfolio-react](https://github.com/phatnguyen196-solverboiz/phat-portfolio-react).
2. Chọn **Vite**. Giữ **Root Directory** là thư mục gốc của repo. Cấu hình có sẵn dùng `npm run build` và thư mục `dist`. Chọn **Deploy**.

Có thể chạy `npx vercel --prod` trong thư mục repo nếu đã dùng Vercel CLI. Phần GitHub dùng dữ liệu công khai, không cần token hay biến môi trường.

## Cập nhật nội dung

Sửa `src/data/content.js` để đổi tên hiển thị, giới thiệu, kỹ năng, dự án hoặc cập nhật các liên kết liên hệ muốn công khai. Đặt ảnh vào `public/images/` và cập nhật `image`, `imageAlt` trong dữ liệu. Mỗi dự án cần một `slug` duy nhất, các `tags` và phần nội dung `sections`.

## Các quyết định triển khai

- `App` giữ tag và từ khóa tiếng Việt đang dùng. `ProjectList` và `ProjectCard` nhận dữ liệu qua props. Tham số `?tag=web&q=dashboard#projects` cho phép chia sẻ kết quả và nút Back khôi phục bộ lọc từ URL.
- `ProjectDialog` mở trực tiếp từ `?project=portfolio#projects`. Nút **Sao chép liên kết** chia sẻ đúng dự án. Khi đóng bằng `Esc` hoặc nút **Đóng**, bộ lọc được giữ và focus quay lại vị trí phù hợp.
- **Lưu** và **Đã lưu** dùng `localStorage`, đồng bộ giữa các tab mở cùng địa chỉ. Giữ `slug` ổn định để các link đã chia sẻ và lựa chọn đã lưu tiếp tục hoạt động sau khi cập nhật nội dung.
- `useRepos` dùng lại kết quả trong 15 phút. Kết quả cũ được hiển thị trong lúc tải lại hoặc khi GitHub lỗi, tối đa 24 giờ. Request có timeout và chỉ tự thử lại với lỗi tạm thời.
- Trạng thái sáng/tối lưu trên trình duyệt. CSS sẽ hiển thị theme đã lưu trước khi React được tải xong.

## Kiểm tra sau khi deploy

1. Mở trang trên điện thoại. Tìm phần giới thiệu, dự án và liên hệ từ điều hướng.
2. Chọn **Web**, tìm `nhiet do` và kiểm tra chỉ còn Dashboard nhiệt độ. Sao chép link đã lọc vào tab khác và thử Back. Tìm một từ không khớp rồi bấm **Xóa bộ lọc**.
3. Mở một dự án, sao chép liên kết rồi mở ở tab khác để kiểm tra đúng hộp chi tiết. Dùng `Esc` để đóng và kiểm tra focus.
4. Lưu một dự án, bật **Đã lưu** rồi tải lại để kiểm tra danh sách vẫn được lưu. Thử bỏ lưu từ tab khác.
5. Chuyển sang theme tối rồi tải lại. Kiểm tra mục GitHub khi có dữ liệu và khi kết nối bị gián đoạn.
