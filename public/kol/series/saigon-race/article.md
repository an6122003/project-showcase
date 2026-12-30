# 10 prompt làm game đua xe đêm Sài Gòn

Đây là đúng 10 bước mình đã làm, theo thứ tự: từ con phố, chiếc xe, vật lý, cho tới khói và tiếng máy.

Mình dùng Claude Opus 5.6 trong Claude Code. Bạn đua thử được luôn, lấy cả 10 prompt ở dưới, và tải luôn code của game.

[[Đua thử ngay]](/saigon-race/)

Code của game: [github.com/an6122003/saigon-race](https://github.com/an6122003/saigon-race)

![Cùng một khúc cua. Trên: trước. Dưới: sau 10 prompt.](/kol/series/saigon-race/truoc-sau.webp)

## Đua thử

- Game chạy ngay trên trình duyệt, không cần cài gì.
- Lần đầu tải khoảng 20 MB trên điện thoại, 55 MB trên máy tính. Bạn bật wifi và chờ chừng một phút nha.
- Xe tự chạy ga, bạn chỉ lo lái. Vào cua lớn thì giữ **DRIFT** để nạp bình, ra cua thì bấm **NITRO**.
- Điện thoại: xoay ngang cho dễ lái. Máy tính: phím mũi tên để lái, Space để drift, Shift để xả nitro.
- Bấm **Trước/sau** để thấy cùng con đường trước và sau các bước. Bấm **Dừng** để bật tắt từng bước.

## Prompt đầy đủ: dán một lần

Một prompt dài, gộp cả 10 bước với đường đua, vật lý, cách lái và các con số thật của game. Claude Code tự làm từ đầu đến cuối.

- Tạo một thư mục trống, mở Claude Code trong đó, chọn Claude Opus 5.6.
- Dán prompt rồi để nó tự chạy.
- Muốn xe giống bản của mình: tải mẫu 3D dạng .glb ở [trang nguồn](/saigon-race/credits.html), bỏ vào thư mục `models` trước khi dán.

```gate saigon-race
Bạn là kỹ sư đồ hoạ kiêm người làm game. Hãy làm trọn một game đua xe drift ban đêm trên phố Sài Gòn, chạy trên trình duyệt, hình nhìn thật như game AAA.

Tự làm từ đầu đến cuối, đừng dừng lại hỏi mình. Chỗ nào thiếu thông tin thì tự chọn cách hợp lý và ghi lại trong README.md.
```

> Bản đầu chưa giống hẳn game của mình đâu. Bạn chụp chỗ chưa ưng, gửi lại cho Claude sửa tiếp nha.

## Muốn làm từng bước: 10 prompt

- Mở Claude Code, chọn Claude Opus 5.6.
- Gửi prompt bắt đầu, rồi chạy thử game.
- Gửi từng prompt một. Xem kết quả xong mới gửi cái tiếp theo, đừng gộp.

> Xe là mẫu 3D trên Sketchfab, xe đẩy và cột điện làm bằng Meshy, ảnh nhà làm bằng Higgsfield, nhạc và tiếng động làm bằng ElevenLabs. Prompt không tự tạo ra mấy thứ này, nên bản đầu của bạn sẽ khác của mình.

## Prompt bắt đầu

Khối hộp chạy trên đường, nhưng đua được rồi.

```prompt
Tạo game đua xe drift ban đêm trên một con phố Sài Gòn bằng three.js và Vite. Đường cong nối nhau liên tục, tường rào ép sát mặt đường, có hai đoạn chui qua hầm. Tám xe cùng đua. Xe với nhà cứ để khối hộp trước. Xe chạy 120 tới 155 km/h theo đúng thời gian thật, không tua chậm. Camera đi sau xe, cao 2,45 m, cách 8,7 m, giữ nguyên một góc suốt quá trình làm để dễ so sánh. Mỗi bước thêm sau này phải bật tắt riêng được.
```

## 10 prompt

### 1. Con phố

Khối hộp thành dãy nhà ống sáng đèn.

```prompt
Mình có ảnh chụp thẳng dãy nhà phố ban đêm. Cắt riêng từng căn, dùng Depth Anything V2 lấy độ sâu, rồi đẩy lưới ra theo độ sâu đó để ban công, mái hiên, bảng hiệu nổi khối. Xếp nhà sát nhau dọc hai bên đường, hai căn cạnh nhau không được giống nhau. Chỗ nào sáng trong ảnh thì cho phát sáng thật.
```

Ảnh mặt tiền thì tạo trước bằng prompt này, trong Higgsfield hoặc app tạo ảnh nào cũng được:

```prompt
Ảnh chụp thẳng chính diện bốn căn nhà ống Sài Gòn liền nhau, ban đêm, thấy trọn từ vỉa hè tới mái, không méo phối cảnh. Đèn trong nhà và bảng hiệu neon đang sáng. Không có người, không có xe.
```

### 2. Chiếc xe

Lux A2.0 độ lên xe đua, thêm bảy đối thủ.

```prompt
Đây là model xe tải từ Sketchfab, nhớ ghi tên tác giả. Tách riêng thân, kính, đèn, bánh. Độ thành xe đua: nới vòm bánh, thêm cánh gió, ốp sườn, khuếch tán gió, lưỡi gió trước, sơn xanh đậm phối cam có số đua. Làm thêm bảy xe đối thủ từ các model khác, mỗi xe một màu, một số đua, tên tay đua dán trên kính sau. Giữ đúng kích thước ngoài đời.
```

### 3. Vật lý

Xe có trọng lượng, vào cua là nghiêng.

```prompt
Đừng cho xe chạy theo đường vẽ sẵn. Viết mô phỏng thật, 2.000 bước mỗi giây: thân xe 1.560 kg, bốn bánh có lò xo và giảm xóc riêng, lốp tính lực theo độ trượt (công thức Pacejka), máy và hộp số kéo cầu sau. Thêm một tay lái ảo tự đánh lái, trả lái, đạp ga để giữ góc trượt khoảng 30 độ. Cả tám xe chạy chung bộ vật lý này, chỉ khác cân nặng, lực máy và lốp. In ra tải trên từng bánh để mình kiểm tra: vào cua thì hai bánh phía ngoài phải nặng hơn. Kiểm tra luôn là không xe nào chạm nhau.
```

### 4. Vật liệu

Đường có hạt đá, vết nứt, nắp cống.

```prompt
Thêm normal map và roughness map cho nhựa đường, tường, lốp. Mặt đường phải thấy hạt đá, vết nứt, nắp cống, vệt lốp cũ. Sơn xe có lớp bóng phủ ngoài. Làm thêm một chế độ xem hướng nghiêng của từng điểm để mình soi lỗi.
```

### 5. Bóng đổ

Xe đè xuống mặt đường, hết lơ lửng.

```prompt
Bốn ngọn đèn gần xe nhất phải đổ bóng thật, xe chạy tới đâu đổi đèn tới đó mà không bị giật. Thêm ambient occlusion: gầm xe, hốc bánh, chân rào phải tối lại. Nhìn vào phải thấy xe đè lên mặt đường. Trong hầm thì gắn đèn một bên, để bóng xe quét một vòng mỗi khi chạy qua một ngọn đèn.
```

### 6. Ánh sáng dội

Neon hồng hắt xuống đường và lên hông xe.

```prompt
Rải điểm đo ánh sáng dọc đường, mỗi điểm bắn 864 tia để đo màu xung quanh. Tính một lần rồi lưu lại, lúc chạy chỉ đọc ra. Neon hồng phải hắt màu xuống đường và lên hông xe.
```

### 7. Phản chiếu

Đường ướt thành gương.

```prompt
Cho đường ướt sau mưa. Vẽ cảnh thêm một lần từ camera lật gương, vũng nước thì nét, chỗ ẩm thì nhoè, chỗ khô thì gần như không có. Bảng hiệu và đèn phải lướt qua nắp capo theo đúng dáng xe.
```

### 8. Khói

Khói cuộn sau lốp, ăn màu đèn.

```prompt
Mô phỏng khói bằng lưới khí 3D chạy trên GPU, mỗi ô 13 cm. Lượng khói lấy từ công suất trượt của từng lốp sau mà phần vật lý đã tính: trượt mạnh thì dày, hết trượt thì ngưng. Khói phải ăn màu đèn, và cuộn lại sau đuôi xe. Chạy thẳng trên đường ướt thì lốp phải hất hơi nước lên.
```

### 9. Máy quay

Game thành phim.

```prompt
Thêm cảm giác quay bằng máy thật: ống kính 25 mm, mờ hậu cảnh, nhoè chuyển động như màn trập 1/70 giây, vài giọt nước mưa mờ trên ống kính, loá sáng nhẹ, màu phim. Máy quay không rung, không đổi góc. Chỉ có xe chuyển động.
```

### 10. Âm thanh

Nhắm mắt vẫn biết xe đang lên số.

```prompt
Tiếng máy phải chạy theo đúng vòng tua, ga và số mà phần vật lý tính ra. Tiếng rít lấy theo độ trượt của lốp. Xe điện thì chỉ nghe tiếng motor. Xe ở bên nào thì nghe bên đó, xa thì nhỏ, xe vụt qua thì tiếng trầm xuống.
```

## Bonus: khi xe nhìn như đang bay

Bản đầu của mình bị đúng lỗi này.

```prompt
Xe nhìn như đang bay, không có trọng lượng. Kiểm tra lần lượt: bóng dưới gầm có dính vào lốp không, bốn lốp có chạm đường không, thân xe có nghiêng ra ngoài khi vào cua không, đuôi có chúi xuống khi đạp ga không, khói có ra đúng chỗ lốp chạm đường không. Sửa từng cái, chụp lại cùng một góc để so.
```

## Bonus: khi xe nhìn chậm

Đồng hồ báo 150 km/h mà nhìn vẫn như đi dạo.

```prompt
Xe chạy đúng số mà nhìn vẫn chậm. Đừng tăng số trên đồng hồ, tăng thứ lướt qua mắt. Hạ camera xuống thấp. Kéo tường rào, cột đèn, cờ vào sát đường để chúng vụt qua hai bên. Cứ mỗi nhịp nhạc có một thứ lướt qua trên đầu: cổng chào, giàn đèn, cầu vượt, dây lồng đèn. Cho xe đối thủ chạy sát bên. Nhoè mặt đường dài ra, còn xe thì vẫn nét. Đo lượng chuyển động trên màn hình của bản cũ với bản mới để so.
```

## Bonus: hình nét như DLSS

Dùng khi hình bị mờ và nhiễu.

```prompt
Hình đang mờ và nhiễu. Thêm temporal upscaling: mỗi khung hình vẽ lệch đi một chút, rồi gộp nhiều khung lại theo vector chuyển động để ra hình nét.
```

![Trước cửa hầm, sau 10 prompt](/kol/series/saigon-race/ham.webp)

## Repo của game

- Toàn bộ code và mẫu 3D nằm ở đây: [github.com/an6122003/saigon-race](https://github.com/an6122003/saigon-race).
- Tải về, chạy `npm install` rồi `npm run dev` là chơi được trên máy bạn.
- Mở thư mục đó bằng Claude Code rồi nhờ sửa: đổi đường đua, đổi xe, đổi thành phố.

> Repo không kèm nhạc và tiếng động, vì điều khoản ElevenLabs không cho phát lại từng file lẻ. Trong repo có sẵn prompt để bạn tự tạo.

[[Đua thử ngay]](/saigon-race/)

Bạn đổi "Sài Gòn" thành thành phố của bạn cũng được. Làm xong gửi mình xem với nha: [@anndaynee](https://www.instagram.com/anndaynee/).

## Nguồn

Mẫu 3D (Sketchfab, CC BY 4.0): Dave Love SketchFab, Hoàng Huy, Giang Trần, minghauLoh, Bandit.545. Link từng mẫu ở [trang nguồn](/saigon-race/credits.html).

Game fan làm, không hợp tác với VinFast.
