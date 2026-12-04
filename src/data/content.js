export const profile = {
  name: 'Nguyễn Trọng Phát',
  headline: 'Vật lý Tin học · Phát triển web',
  intro: 'Mình làm những dự án nhỏ ở giao điểm giữa web, dữ liệu và điện tử. Đây là nơi mình ghi lại các bài toán đã tìm hiểu và những gì rút ra khi làm chúng.',
  bio: 'Mình học Vật lý Tin học và quan tâm đến cách phần mềm kết nối với thiết bị đo. Mình thích theo dõi một bài toán từ dữ liệu đầu vào, qua bước xử lý, đến lúc người dùng có thể đọc và sử dụng kết quả trên web.',
  username: 'phatnguyen196-solverboiz',
  githubUrl: 'https://github.com/phatnguyen196-solverboiz',
  linkedinUrl: 'https://www.linkedin.com/in/phatnguyen196-solverboiz',
};

export const skills = [
  { title: 'Phát triển web', description: 'Giao diện responsive, component React và các trang nội dung với Next.js.', tags: ['web', 'css'] },
  { title: 'Phân tích dữ liệu', description: 'Xử lý dữ liệu đo và dùng biểu đồ để quan sát xu hướng.', tags: ['python', 'data'] },
  { title: 'Điện tử & mô phỏng', description: 'Tìm hiểu cảm biến, lập trình nhúng và mô hình hóa các hiện tượng vật lý.', tags: ['data', 'python'] },
];

export const tagLabels = {
  web: 'Web',
  css: 'CSS',
  python: 'Python',
  data: 'Dữ liệu',
};

export const projects = [
  {
    slug: 'portfolio',
    title: 'Portfolio cá nhân',
    description: 'Một website giới thiệu bản thân và ghi lại quá trình thực hiện các dự án.',
    category: 'Phát triển web',
    tags: ['web', 'css'],
    image: '/images/web.webp',
    imageAlt: 'Minh họa bố cục một trang portfolio màu tím',
    featured: true,
    sections: [
      { title: 'Bài toán', body: 'Tập hợp phần giới thiệu, kỹ năng và dự án ở một địa chỉ để người xem dễ tìm thông tin và liên hệ.' },
      { title: 'Cách mình thực hiện', body: 'Từ bản HTML, CSS và JavaScript ban đầu, mình tách giao diện thành các component React, sau đó tổ chức lại nội dung theo từng đường dẫn với Next.js.' },
      { title: 'Điều mình rút ra', body: 'Cùng một danh mục dự án có thể được trình bày bằng state trong trình duyệt hoặc bằng trang được dựng sẵn. Đường dẫn riêng giúp người xem chia sẻ từng bài dễ hơn.' },
    ],
    link: { label: 'Xem portfolio trước đây trên GitHub', url: 'https://github.com/phatnguyen196-solverboiz/Portfolio' },
  },
  {
    slug: 'dashboard-nhiet-do',
    title: 'Dashboard nhiệt độ',
    description: 'Trực quan hóa giá trị từ cảm biến nhiệt độ theo thời gian.',
    category: 'Dữ liệu cảm biến',
    tags: ['web', 'data'],
    image: '/images/data.webp',
    imageAlt: 'Minh họa biểu đồ nhiệt độ theo thời gian',
    featured: true,
    sections: [
      { title: 'Bài toán', body: 'Một dãy số đo nhiệt độ khó đọc khi cần biết nhiệt độ thay đổi ở thời điểm nào. Biểu đồ đường giúp thấy xu hướng đó nhanh hơn.' },
      { title: 'Hướng xử lý', body: 'Mỗi điểm cần có thời gian đo và giá trị kèm đơn vị. Sắp xếp theo thời gian trước khi vẽ giúp biểu đồ phản ánh đúng thứ tự quan sát.' },
      { title: 'Điều cần lưu ý', body: 'Khoảng thiếu dữ liệu cần được thể hiện rõ. Nối qua khoảng trống có thể khiến người xem hiểu đó là các giá trị đã được đo.' },
    ],
  },
  {
    slug: 'do-pho-quang-hoc',
    title: 'Đo phổ quang học',
    description: 'Phân tích dữ liệu đo và quan sát cường độ theo bước sóng.',
    category: 'Vật lý thực nghiệm',
    tags: ['python', 'data'],
    image: '/images/spectrum.webp',
    imageAlt: 'Minh họa các dải màu của phổ quang học',
    featured: true,
    sections: [
      { title: 'Bài toán', body: 'Biểu diễn phép đo dưới dạng đường phổ để quan sát các vùng cường độ cao và so sánh giữa những lần đo.' },
      { title: 'Hướng xử lý', body: 'Dùng Python để chuẩn bị dữ liệu, kiểm tra các cột bước sóng và cường độ, rồi vẽ đường phổ trên hệ trục có nhãn đơn vị.' },
      { title: 'Điều cần lưu ý', body: 'Thang đo, cách hiệu chuẩn và điều kiện lấy mẫu ảnh hưởng đến việc so sánh. Các thông tin này cần đi kèm với biểu đồ.' },
    ],
  },
  {
    slug: 'mo-phong-con-lac',
    title: 'Mô phỏng con lắc',
    description: 'Khảo sát chuyển động tuần hoàn bằng một mô hình vật lý đơn giản.',
    category: 'Mô phỏng vật lý',
    tags: ['python'],
    image: '/images/pendulum.webp',
    imageAlt: 'Minh họa quỹ đạo của con lắc đơn',
    featured: false,
    sections: [
      { title: 'Bài toán', body: 'Dùng mô hình con lắc đơn để tìm hiểu góc lệch biến thiên theo thời gian và mối liên hệ giữa chiều dài dây với chu kỳ.' },
      { title: 'Hướng xử lý', body: 'Xác định thông số ban đầu, tính góc lệch theo thời gian và biểu diễn kết quả thành đồ thị để dễ so sánh.' },
      { title: 'Điều cần lưu ý', body: 'Giả thiết góc nhỏ có phạm vi sử dụng riêng. Khi đọc kết quả cần biết mô hình đang dùng giả thiết nào.' },
    ],
  },
];
