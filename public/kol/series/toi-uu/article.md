# Tối ưu: 40 cách cho game chạy mượt trên máy yếu

Game nặng quá, máy yếu mở không nổi? Thả một file vào Claude, gõ hai chữ **tối ưu**. Claude tự đo, tìm đúng chỗ nặng, sửa từng cái, rồi đưa bạn số trước và sau.

Mình rút ra từ game Hội An trong video. Bạn vào dạo phố được luôn: mua đèn lồng tặng người ta, thắp đèn đường, rồi bật tắt tối ưu để tự coi.

[[Vào phố Hội An]](/hoi-an/)

```compare
/kol/series/toi-uu/tren-het.webp
/kol/series/toi-uu/tren-loc.webp
Cùng một chỗ đứng. Trước: vẽ hết gần 3.000 món. Sau: chỉ vẽ 166 món đang nhìn.
```

## Bạn nhận được gì

- **Quy trình 5 bước cho Claude:** đo, tìm chỗ nặng, sửa từng cái, chia ba mức hình, báo lại bằng số.
- **40 cách tối ưu:** đồ vật, ánh sáng, hiệu ứng, ảnh bề mặt, code, tải trang, điện thoại. Mỗi cách có con số để làm theo.
- **Bảng tìm bệnh:** 4 phép thử nhỏ để biết game nặng ở đâu, khỏi sửa mò.
- **Số thật từ game Hội An:** đo trên máy văn phòng đời 2014, không có card rời.
- **Code cả phố Hội An:** game, đồ vật, script Blender dựng phố. Mở bằng Claude Code rồi sửa thành phố của bạn.

Bạn không cần hiểu hết, cũng không cần biết code.

## Lấy file và code

```gate-page toi-uu file 40 cách và code
1. Chỉ vẽ thứ nằm trong mắt nhìn. Bọc mỗi món trong một khối hộp hoặc quả cầu. Nằm ngoài khung nhìn của camera thì bỏ qua.

3. Bỏ món bé hơn vài điểm ảnh. Lấy bán kính chia cho khoảng cách. Món chiếm dưới 0,3% chiều cao màn hình thì khỏi vẽ.
```

## Mình tối ưu phố Hội An ra sao

Đây là đúng thứ tự mình làm với Claude. Mỗi bước có một câu để bạn dán vào, đổi theo game của bạn là dùng được.

### Bước 1. Đo trước đã

![Chụp trong game: góc trái là số hình mỗi giây và số món đang vẽ](/kol/series/toi-uu/do.webp)

Chưa đo mà sửa là sửa mò. Nhờ Claude gắn hai con số lên góc màn hình: số hình mỗi giây, và số món đang vẽ.

```prompt
Hiện ở góc màn hình: số hình mỗi giây, số món đang vẽ trên tổng số món. Rồi đo ở 3 chỗ: chỗ đông đồ nhất, chỗ mình hay đứng, chỗ trống. Ghi lại, chưa sửa gì hết.
```

### Bước 2. Chỉ vẽ cái đang nhìn

Đây là thứ bạn thấy trong video. Mình nhìn tiệm đèn lồng thì cả dãy nhà sau lưng biến mất, mà người chơi không hề biết.

Khó ở chỗ: cắt con phố thành từng miếng nhỏ trước. Để nguyên một khối thì nhìn góc nào máy cũng phải vẽ cả phố.

```prompt
Cắt cảnh thành từng miếng theo từng căn nhà. Mỗi khung hình chỉ vẽ miếng nào nằm trong tầm nhìn của camera. Món nào nhỏ hơn 0,3% chiều cao màn hình thì bỏ qua luôn. Làm thêm một góc nhìn từ trên cao để mình thấy tận mắt cái gì đang được vẽ.
```

### Bước 3. Đồ giống nhau vẽ một lượt

Phố có 605 cái đèn lồng, nhưng chỉ có 5 kiểu. Máy vẽ mỗi kiểu một lượt rồi đặt ra nhiều chỗ, mỗi cái một màu. Chậu cây, ghế, nón lá cũng vậy.

```prompt
Tìm những món xuất hiện nhiều lần trong game. Gộp mỗi kiểu thành một lệnh vẽ chung (InstancedMesh), mỗi bản giữ vị trí và màu riêng. Vẫn phải lọc từng bản theo tầm nhìn.
```

### Bước 4. Ở xa thì vẽ sơ thôi

```compare
/kol/series/toi-uu/den-du.webp
/kol/series/toi-uu/den-gon.webp
Trước: đèn ở gần, khoảng 900 tam giác mỗi cái. Sau: đèn ở xa, khoảng 130.
```

Đèn lồng cuối phố chỉ bé bằng móng tay, vẽ kỹ cũng đâu ai thấy.

```prompt
Làm thêm bản đơn giản cho những món lặp lại nhiều, còn khoảng 1/7 số tam giác, giữ nguyên dáng. Ở xa thì dùng bản này. Chụp hai bản ở đúng khoảng cách đổi để chắc là mắt không nhận ra.
```

### Bước 5. Đông người mà vẫn nhẹ

![Phố buổi tối: người bán, người mua, người đi dạo](/kol/series/toi-uu/pho-dong.webp)

Phố có 55 người: bán đèn, ăn cao lầu, chụp hình, dắt xe đạp. Nhưng chỉ có 13 dáng người, mỗi dáng đổi màu áo và động tác. Dáng đi tính sẵn rồi lưu thành một tấm ảnh, lúc chơi card đồ hoạ tự uốn theo.

```compare
/kol/series/toi-uu/nguoi-ky.webp
/kol/series/toi-uu/nguoi-gon.webp
Trước: bản đứng gần, hơn 9.400 tam giác. Sau: bản đứng xa, 750. Cách 10 mét trở lên thì không ai phân biệt được.
```

```prompt
Thêm người đi lại, mua bán, ngồi ăn trong phố. Tính sẵn các động tác, lưu vào một texture, để card đồ hoạ tự uốn từng người và vẽ chung những người cùng kiểu. Mỗi kiểu có 3 bản: gần, vừa, xa. Người đi bộ thấy mình đứng chắn thì dừng lại. Đo lại 3 chỗ cũ.
```

### Bước 6. Nướng sẵn ánh sáng

```compare
/kol/series/toi-uu/sang-phang.webp
/kol/series/toi-uu/sang-nuong.webp
Trước: sáng đều, chưa nướng. Sau: ánh sáng của 685 ngọn đèn, tính sẵn một lần.
```

Phố có 685 ngọn đèn. Bắt máy tính hết trong lúc chơi thì máy nào cũng đứng hình. Nên Blender tính một lần cho kỹ, lưu lại thành ảnh, game chỉ việc đọc ra. Lúc nướng mất 8 phút, lúc chơi gần như không tốn gì.

```prompt
Cảnh và đèn trong game đứng yên. Dùng Blender (Cycles) tính sẵn ánh sáng một lần, kể cả ánh sáng dội từ tường qua tường. Tường và mặt đường lưu vào ảnh, đồ nhỏ lưu vào từng điểm của hình. Trong game chỉ đọc ra, không tính lại.
```

### Bước 7. Ba mức cho ba loại máy

```compare
/kol/series/toi-uu/muc-dep.webp
/kol/series/toi-uu/muc-nhe.webp
Trước: mức Đẹp, mặt đường soi bóng đèn. Sau: mức Nhẹ.
```

Mức Nhẹ bỏ phản chiếu dưới đường, bớt đồ nhỏ ở xa, và bỏ độ bóng loáng trên tường với vải. Riêng cái cuối đã giúp máy yếu vẽ mỗi hình từ 39 xuống 29 mili giây. Máy chậm thì game tự hạ xuống.

```prompt
Làm ba mức hình Đẹp, Vừa, Nhẹ, có nút chọn. Dưới 27 hình mỗi giây suốt 3 giây thì tự hạ một mức. Chụp ba mức cùng một góc cho mình so.
```

## Kết quả trên máy yếu

Máy văn phòng đời 2014: Core i3-4150, card tích hợp Intel HD 4400, mức Nhẹ, 1280 x 720. Số là hình mỗi giây, trước và sau khi bật bước 2 và các bản đơn giản ở xa:

- **Nhìn dọc cả phố:** 24 lên 33.
- **Trước tiệm đèn lồng:** 30 lên 60.
- **Ngước lên trời:** 31 lên 60.

Bước 3 và bước 6 mình làm từ đầu nên không có số lúc chưa làm. Nhìn dọc cả phố vẫn là chỗ nặng nhất, vì nhà nào cũng nằm trong tầm mắt.

## Thử file trên một game khác

```compare
/kol/series/toi-uu/thu-truoc.webp
/kol/series/toi-uu/thu-sau.webp
Game chợ nổi, mức Vừa. Trước: 11,3 triệu tam giác. Sau: 4,7 triệu.
```

Mình thả `toi-uu.md` vào game chợ nổi của [bài trước](/kol/series/nhu-that/), gõ `tối ưu`, rồi để Claude tự làm khoảng 40 phút.

- **Trên MacBook M2 Max:** mỗi hình từ 18,7 xuống 13,5 mili giây ở chỗ đông nhất. Mắt mình không thấy hình khác đi.
- **Tải về:** 45 xuống 14 MB.
- **Trên máy văn phòng đời 2014:** khoảng 3,5 lên 6,5 hình mỗi giây. Gần gấp đôi, nhưng vẫn chưa chơi được.

Game chợ nổi tính ánh sáng ngay lúc chơi, nên máy yếu vẫn đuối. Bạn nhắm máy yếu thì làm bước 6 trước tiên.

## Dùng file với Claude Code

Làm trên máy tính nha. Lần đầu dùng Claude Code thì coi [hướng dẫn từng bước có hình](/kol/series/nhu-that/#huong-dan-tung-buoc-voi-claude-code) ở bài trước.

- Chép thư mục game ra một bản để dành.
- Mở app Claude, bấm **Code**, chọn thư mục game.
- Kéo `toi-uu.md` vào khung chat, gõ câu bên dưới rồi gửi.

```prompt
tối ưu
```

Xong rồi thì gõ tiếp mấy câu này cũng được:

- `mượt hơn nữa`: thêm một vòng, nhắm vào chỗ nặng nhất còn lại.
- `cho điện thoại`: lo thêm phần điện thoại.
- `hoàn lại`: bỏ thay đổi cuối cùng.

Game chưa đẹp thì làm đẹp trước bằng file [nhìn như thật](/kol/series/nhu-that/), rồi hãy tối ưu.

## Nguồn

Đồ vật, bề mặt và bầu trời: [Poly Haven](https://polyhaven.com), CC0. Danh sách đầy đủ ở [trang nguồn](/hoi-an/ghi-cong.html). Nhà, đèn lồng, quầy hàng, xe đạp, xích lô và hoa giấy tự dựng bằng Blender. Người đi phố và động tác: [Microsoft Rocketbox](https://github.com/microsoft/Microsoft-Rocketbox), giấy phép MIT. Ba nhân vật mặc áo dài, áo bà ba và bán bánh mì tạo bằng Meshy.

Phố dựng theo cảm hứng Hội An, không phải bản đồ thật. Làm với Claude Opus 5.6.
