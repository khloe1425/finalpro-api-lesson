# Pagination & Search API – API Learning Center

Trang bài học tĩnh (HTML/CSS/JS) phân tích API **phân trang & tìm kiếm vị trí** của dự án CyberSoft Airbnb, từ Request đến Response và cách áp dụng vào nghiệp vụ thực tế.

```
GET /api/vi-tri/phan-trang-tim-kiem?pageIndex=1&pageSize=10&keyword=
```

## Nội dung bài học

- **Tổng quan API**: endpoint, method, tham số
- **Nghiệp vụ sử dụng API trong hệ thống Airbnb**
  1. Hiển thị danh sách địa điểm có giới hạn số lượng
  2. Ô tìm kiếm địa điểm
  3. Phân trang cho trang kết quả tìm kiếm
  4. Trang quản trị vị trí (Admin)
- **Phân tích Input**: `pageIndex`, `pageSize`, `keyword`
- **Thử thay đổi Input**: tạo URL request trực tiếp trên trang và copy nhanh
- **Phân tích Output**: cấu trúc dữ liệu trả về
- **Quy trình xử lý API** và minh họa luồng hoạt động tổng thể

## Tính năng giao diện

- Menu điều hướng nhanh, tự đánh dấu mục đang xem khi cuộn trang (hỗ trợ mobile)
- Bộ tạo URL request tương tác, có nút **Copy URL**
- Khối code có tô màu cú pháp JavaScript và nút **Copy**
- Ảnh minh họa phóng to dạng lightbox khi click

## Cấu trúc thư mục

```
.
├── index.html   # Nội dung bài học
├── style.css    # Giao diện tùy chỉnh
├── app.js       # Điều hướng, bộ tạo URL, copy code, lightbox, tô màu code
└── images/      # Ảnh chụp Swagger và minh họa từng nghiệp vụ
```

## Công nghệ

- HTML5, CSS3, JavaScript thuần (không cần build)
- [Bootstrap](https://getbootstrap.com/) qua CDN

## Chạy dự án

Mở trực tiếp `index.html` bằng trình duyệt, hoặc dùng một server tĩnh, ví dụ:

```bash
npx serve .
# hoặc
python3 -m http.server 8000
```

Có thể dùng extension **Live Server** trong VS Code.

## Tham khảo

- Demo Airbnb: https://demo5.cybersoft.edu.vn/
