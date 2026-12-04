# Nguyễn Trọng Phát · Portfolio React

Portfolio một trang dùng React, Vite và Tailwind CSS. Nội dung tiếng Việt gồm giới thiệu, kỹ năng, dự án, các repo GitHub công khai và liên hệ.

## Chạy trên máy

Cần Node.js 24 và npm.

```sh
npm ci
npm run dev
```

`npm run lint` kiểm tra mã nguồn. `npm run build` ghi bản production vào `dist/`. Dùng `npm run preview` để xem bản đã build.

## Deploy trên Vercel

1. Đẩy nội dung thư mục repo này lên một GitHub repo riêng.
2. Trong Vercel, chọn **Add New → Project**, rồi import repo đó.
3. Chọn **Vite**. Giữ **Root Directory** là thư mục gốc của repo. Cấu hình có sẵn dùng `npm run build` và thư mục `dist`. Chọn **Deploy**.

Có thể chạy `npx vercel --prod` trong thư mục repo nếu đã dùng Vercel CLI. Phần GitHub dùng dữ liệu công khai, không cần token hay biến môi trường.

## Cập nhật nội dung

Sửa `src/data/content.js` để đổi tên hiển thị, giới thiệu, kỹ năng, dự án hoặc cập nhật các liên kết liên hệ muốn công khai. Đặt ảnh vào `public/images/` và cập nhật `image`, `imageAlt` trong dữ liệu. Mỗi dự án cần một `slug` duy nhất, các `tags` và phần nội dung `sections`.

## Các quyết định triển khai

- `App` giữ tag và từ khóa tiếng Việt đang dùng. `ProjectList` và `ProjectCard` nhận dữ liệu qua props. Tham số `?tag=web&q=dashboard#projects` cho phép chia sẻ kết quả và nút Back khôi phục bộ lọc từ URL.
- `ProjectDialog` dùng hộp thoại HTML gốc. Có thể đóng bằng `Esc` hoặc nút Đóng, rồi focus quay lại nút đã mở hộp thoại.
- `useRepos` lấy dữ liệu GitHub công khai và phân biệt đang tải, lỗi, rỗng và có dữ liệu. Khi GitHub giới hạn lượt gọi, phần dự án do Phát tự chọn vẫn hiển thị.
- Trạng thái sáng/tối lưu trên trình duyệt. CSS sẽ hiển thị theme đã lưu trước khi React được tải xong.

## Kiểm tra sau khi deploy

1. Mở trang trên điện thoại. Tìm phần giới thiệu, dự án và liên hệ từ điều hướng.
2. Chọn **Web**, tìm `nhiet do` và kiểm tra chỉ còn Dashboard nhiệt độ. Sao chép link đã lọc vào tab khác và thử Back. Tìm một từ không khớp rồi bấm **Xóa bộ lọc**.
3. Dùng phím Tab tới nút xem chi tiết, nhấn Enter rồi Esc. Kiểm tra focus quay về nút mở.
4. Chuyển sang theme tối rồi tải lại. Kiểm tra mục GitHub khi có dữ liệu và khi kết nối bị gián đoạn.
