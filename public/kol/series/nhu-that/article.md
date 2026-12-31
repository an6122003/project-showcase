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

## Lấy file

```gate-page nhu-that file 100 prompt
1. Một nguồn sáng chính. Chọn một nguồn sáng mạnh nhất cho cảnh: mặt trời thấp 10 tới 25 độ, trăng, hoặc một ngọn đèn. Nó mạnh hơn phần sáng còn lại ít nhất 4 lần. Bỏ hết đèn thêm vào chỉ để "cho sáng".

2. Màu như phim, không cháy. Chỉnh phơi sáng sao cho bầu trời còn thấy mây, bóng tối còn thấy hình.
```

## Hướng dẫn từng bước với Claude Code

Chưa dùng Claude Code bao giờ cũng làm được, không cần biết code. Làm trên máy tính nha, điện thoại thì để đọc thôi.

Hình nền xanh là mình vẽ lại cho dễ nhìn, nút trên máy bạn có thể nằm lệch chút. Hình nền đen là chụp thật.

### Bước 1. Cài app Claude, mở mục Code

![Hình vẽ: mục Code nằm ở thanh bên trái](/kol/series/nhu-that/hd-1-mo-code.webp)

- Tải app ở [claude.com/download](https://claude.com/download), cài như app thường rồi đăng nhập. Không cần cài thêm gì khác.
- Bấm **Code** (số 1). Chỉ thấy biểu tượng, không thấy chữ? Rê chuột lên từng cái để coi tên.
- Claude Code cần gói trả phí. Bấm Code mà thấy đòi nâng cấp là do tài khoản còn ở gói miễn phí.

### Bước 2. Chọn thư mục game

![Hình vẽ: bốn nút dưới khung chat](/kol/series/nhu-that/hd-2-chon-thu-muc.webp)

- **Số 1:** chọn **Local**, để Claude làm ngay trên máy bạn.
- **Số 2:** bấm nút thư mục, chọn **Open folder…**, rồi chọn thư mục game.
- **Số 3:** chọn **Auto** để Claude tự làm, đỡ hỏi từng việc. Nút Auto bị mờ thì chọn **Accept edits**.
- **Số 4:** chọn **Opus 5.6**. Mình thử bằng model này, model nhỏ hơn thì chưa.

Nhớ chép thư mục game ra một bản để dành trước đã.

Chưa có game? Tải [hai game xấu của mình](/kol/series/nhu-that/game-xau.zip), giải nén, chọn một thư mục trong đó. Hoặc tạo một thư mục trống rồi gửi Claude câu này:

```prompt
Làm cho mình một game đơn giản chạy trên trình duyệt bằng three.js: đua xe trên phố, xe tự chạy, mình lái trái phải bằng phím mũi tên. Có index.html, game.js và README.md. Chạy được là được, chưa cần đẹp.
```

### Bước 3. Thả file, gõ ba chữ

![Hình vẽ: kéo file vào khung chat, gõ ba chữ, bấm gửi](/kol/series/nhu-that/hd-3-tha-file.webp)

- **Số 1:** kéo `nhu-that.md` từ thư mục Tải về vào khung chat.
- **Số 2:** gõ ba chữ bên dưới.
- **Số 3:** bấm gửi.

```prompt
nhìn như thật
```

### Bước 4. Claude hỏi thì trả lời

![Chụp thật trong Terminal. Trong app thì là nút bấm, ý giống vậy](/kol/series/nhu-that/hd-4-xin-phep.webp)

Chọn Auto rồi thì ít bị hỏi. Nếu có hỏi, đọc qua coi Claude định làm gì rồi chọn:

- **Yes:** cho làm việc này thôi, việc sau hỏi tiếp.
- **Yes, and switch to auto mode:** cho làm luôn, đỡ hỏi.
- **No:** thấy lạ thì chọn cái này, rồi hỏi lại Claude: `việc này để làm gì?`

### Bước 5. Để máy chạy

![Chụp thật: Claude đọc game, cất bản gốc, chụp ảnh lúc đầu](/kol/series/nhu-that/hd-5-dang-chay.webp)

Game của mình mất 30 tới 40 phút. Bạn đi làm việc khác, nhưng đừng tắt app và đừng để máy ngủ. Lâu lâu thấy chữ đỏ **failed** cũng không sao, Claude tự thử cách khác.

Giữa chừng Claude làm sai cũng bình thường. Nó tự chụp màn hình, thấy lỗi thì sửa:

![Ảnh Claude tự chụp trong lúc làm game đua xe](/kol/series/nhu-that/hd-6-tung-vong.webp)

### Bước 6. Mở game ra chơi

![Hình vẽ: gõ một câu, game mở ngay bên cạnh](/kol/series/nhu-that/hd-7-mo-game.webp)

- **Số 1:** gõ câu bên dưới.
- **Số 2:** game hiện ngay trong app. Không thấy thì bấm **Open** ở thẻ trong khung chat, hoặc mở link `http://localhost` mà Claude đưa bằng trình duyệt.

```prompt
mở game cho mình chơi
```

Ảnh trước và sau nằm trong thư mục game, mục `nhu-that`.

### Bước 7. Chưa ưng thì nói tiếp

- `soi lại đi`: tìm lỗi thêm một vòng rồi sửa.
- `nhẹ máy hơn`: giữ hình, chạy nhanh hơn.
- `đổi sang đêm`: đổi giờ, dựng lại ánh sáng.
- `cho mưa xuống`: thêm mưa và đường ướt.

## Thích dùng Terminal hơn?

Cài trên Mac:

```prompt
curl -fsSL https://claude.ai/install.sh | bash
```

Cài trên Windows, mở PowerShell:

```prompt
irm https://claude.ai/install.ps1 | iex
```

Bỏ `nhu-that.md` vào thư mục game, mở Terminal ngay thư mục đó, gõ `claude`. Lần đầu nó hỏi bạn có tin thư mục này không. Game của bạn thì chọn **Yes**:

![Chụp thật: dùng phím mũi tên chọn Yes rồi Enter](/kol/series/nhu-that/hd-8-tin-thu-muc.webp)

Rồi gõ y như hình, bấm Enter:

![Chụp thật: dấu @ là để gọi file](/kol/series/nhu-that/hd-9-terminal.webp)

```prompt
@nhu-that.md nhìn như thật
```

## Kẹt ở đâu?

- **Hết lượt giữa chừng:** đợi tới giờ có lượt lại, mở đúng cuộc trò chuyện đó, gõ `làm tiếp đi`.
- **Game mở ra trắng trơn:** gõ `game bị trắng màn hình, coi lại giúp mình`.
- **Ra xấu hơn lúc đầu:** gõ `trả lại bản gốc`. Claude có cất một bản trong `nhu-that/ban-goc`.
- **Game làm bằng Unity, Godot:** file viết cho game chạy trên trình duyệt (three.js). Engine khác thì dùng được ý, mình chưa thử.
- **Ra khác hình của mình:** mỗi lần chạy ra một kết quả khác nhau. Gõ `soi lại đi`.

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
