# Gomiennam

Website xe riêng miền Nam, hỗ trợ tiếng Việt và tiếng Anh.

## Chạy trên máy

Có thể nhấp đúp `Gomiennam.html` để mở website trực tiếp trong trình duyệt. File này chứa sẵn mã, ảnh và font. `index.html` cũng tự chuyển đến file độc lập khi mở trực tiếp.

```powershell
npm.cmd install
npm.cmd run dev
```

Mở địa chỉ được Vite hiển thị trong terminal. Để tạo bản triển khai tĩnh và cập nhật `Gomiennam.html`, chạy `npm.cmd run build`. Thư mục kết quả là `dist/`. Có thể kiểm tra bản dựng bằng `npm.cmd run preview`.

## Đặt chuyến

Khách chọn điểm đón, điểm đến và ngày đi, hoặc chọn nút trên thẻ tuyến. Trên thiết bị hỗ trợ chia sẻ nội dung, khách có thể chọn Zalo và người nhận trong bảng chia sẻ. Nút sao chép và mở Zalo dẫn tới 0706392702 để khách dán nội dung vào cuộc trò chuyện. Trình duyệt không thể tự dán vào khung chat của Zalo. Nút gọi sử dụng cùng số điện thoại. Website hiện chưa có máy chủ lưu đơn hay xác nhận đặt xe tự động.

Tuyến Sài Gòn đến Cần Thơ (Ninh Kiều) có giá 1.400.000 VND cho xe 4 chỗ. Danh sách tuyến nổi bật và nội dung Anh/Việt nằm trong `src/main.jsx`.

## Bảng giá

Giá tuyến và tour bằng USD/VND được lưu trong `src/pricing.js`, đối chiếu với [Mui Ne Transfers](https://muinetransfers.com/). Trang hiển thị cả tên tiếng Việt và tiếng Anh. Khách có thể chọn tuyến, loại xe và chiều đi khi tạo yêu cầu đặt xe.

## Hình ảnh

Logo SVG được thiết kế riêng tại `public/logo.svg`. Ảnh phong cảnh từ Pexels, được lưu cục bộ để website có thể hiển thị mà không cần tải ảnh từ bên thứ ba.

- Ảnh đầu trang [Saigon River and Landmark 81 Skyline](https://www.pexels.com/photo/saigon-river-and-landmark-81-skyline-31744430/) của Nguyen Duc Toan
- [Chợ nổi Cần Thơ](https://www.pexels.com/photo/people-sitting-and-standing-on-boats-with-different-goods-on-display-near-houses-2134829/) của Quang Nguyen Vinh
- [Vũng Tàu](https://www.pexels.com/photo/vung-tau-city-skyline-in-vietnam-18738830/) của Long Nguyễn
- [Đà Lạt](https://www.pexels.com/photo/scenic-sunset-at-da-lat-lake-with-silhouette-32331840/) của Nguyên Đoàn
- [Mũi Né](https://www.pexels.com/photo/majestic-red-sand-dunes-in-mui-ne-vietnam-37331388/) của Margo Evardson
- [Nha Trang](https://www.pexels.com/photo/panoramic-view-of-a-coastal-city-from-above-14036282/) của Quang Nguyen Vinh

Điều khoản sử dụng ảnh tại [Pexels](https://www.pexels.com/license/).
