# Nhìn như thật: 100 prompt trong một file

Game của bạn chạy được mà hình còn xấu? Thả file này vào Claude, gõ ba chữ **nhìn như thật**. Claude tự coi game thiếu gì, chọn prompt hợp, làm hết, rồi tự soi lại.

Mình thử trên 3 game xấu, mỗi game thả file một lần. Đây là kết quả thật.

Kéo thanh trắng qua lại để so. Hai ảnh chụp cùng lúc trong game.

```compare
/kol/series/nhu-that/dua-xe-goc.webp
/kol/series/nhu-that/dua-xe-sau.webp
Đua xe Sài Gòn
```

```compare
/kol/series/nhu-that/chung-cu-goc.webp
/kol/series/nhu-that/chung-cu-sau.webp
Kinh dị: chung cư nửa đêm
```

```compare
/kol/series/nhu-that/cho-noi-goc.webp
/kol/series/nhu-that/cho-noi-sau.webp
Chèo ghe đi chợ nổi
```

## Trong file có gì

- **Quy trình 6 bước cho Claude:** coi game, bắt bệnh, chọn prompt, làm, tự soi ít nhất ba vòng, rồi giao.
- **100 prompt tiếng Việt:** ánh sáng, vật liệu, mặt đất, đồ vật, nước, nhân vật, xe, khói, ống kính, chuyển động, phố Việt Nam, nhẹ máy, soi lỗi.
- **Bảng chọn theo thể loại:** đua xe, kinh dị, sông nước, bắn súng, nấu ăn, thế giới mở.

Bạn không cần đọc hết, cũng không cần thuộc từ nào.

## Lấy file và hướng dẫn

```gate-page nhu-that file và hướng dẫn
1. Một nguồn sáng chính. Chọn một nguồn sáng mạnh nhất cho cảnh: mặt trời thấp 10 tới 25 độ, trăng, hoặc một ngọn đèn. Nó mạnh hơn phần sáng còn lại ít nhất 4 lần. Bỏ hết đèn thêm vào chỉ để "cho sáng".

2. Màu như phim, không cháy. Chỉnh phơi sáng sao cho bầu trời còn thấy mây, bóng tối còn thấy hình.
```

## Mình thử thế nào

Mỗi game là một thư mục riêng, một phiên Claude Opus 5.6 riêng, cùng một file `nhu-that.md`:

- **Chung cư nửa đêm:** 32 phút, 42 prompt. Thư mục chỉ có code, chưa có hình nào. Claude tự tải 11 mẫu đồ vật miễn phí rồi dựng thêm phần còn lại.
- **Đi chợ nổi:** 37 phút, 54 prompt. Ghe, người và mặt nước đều vẽ bằng code.
- **Đua xe Sài Gòn:** 41 phút, 47 prompt. Thư mục game có sẵn mẫu xe và ảnh mặt tiền nhà, nên đỡ được một đoạn.

Claude tự tìm ra lỗi rồi sửa, ví dụ cánh cửa lộn ngược mặt, vai áo bị hở, tấm ván đâm xuyên thành ghe.

Chỗ chưa ưng, nói thẳng luôn:

- Nặng máy hơn. Trên máy Mac của mình, chung cư chạy 39 tới 54 khung hình mỗi giây, chợ nổi khoảng 48, đua xe khoảng 47. Máy yếu thì chọn mức Vừa hoặc Nhẹ.
- Lại sát người thì vẫn thấy là đồ hoạ máy tính.

Bạn làm xong thì gửi mình coi với nha: [@anndaynee](https://www.instagram.com/anndaynee/).

## Nguồn

Trời, bề mặt và đồ vật tải về: [Poly Haven](https://polyhaven.com), CC0.

Mẫu xe trong game đua (Sketchfab, CC BY 4.0, có chỉnh sửa): Dave Love SketchFab, Hoàng Huy, Giang Trần. Link từng mẫu ở [trang nguồn](/saigon-race/credits.html).

Không hợp tác với VinFast hay Anthropic.
