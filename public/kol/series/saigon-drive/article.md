# 12 prompt biến game đồ chơi thành Sài Gòn thật

Nói "làm cho thật hơn" thì AI không hiểu bạn muốn gì. Nói 12 từ khóa này thì hiểu.

Mình dùng Claude Opus 5.6 để code game taxi Sài Gòn này: 5 mẫu VinFast, 6 cảnh, từ chợ Bến Thành ngập nước tới Dinh Độc Lập. Bạn lái thử được luôn, và lấy cả 12 prompt ở dưới.

[[Lái thử game]](/saigon-drive/)

![Cùng một con đường. Trên: trước. Dưới: sau 12 prompt.](/kol/series/saigon-drive/truoc-sau.webp)

## Lái thử

- Game chạy ngay trên trình duyệt, không cần cài gì.
- Lần đầu tải khoảng 37 MB trên điện thoại, 70 MB trên máy tính. Bạn bật wifi và chờ chừng một phút nha.
- Bấm **Before / after** trước. Nó cho thấy cùng một con đường, trước và sau 12 prompt.
- Bấm **Next car** và **Next place** để đổi xe, đổi cảnh.
- Muốn bật tắt từng kỹ thuật: trên điện thoại bấm **12 techniques**, trên máy tính thì nút nằm sẵn dưới màn hình.

## Prompt đầy đủ: dán một lần

Một prompt dài, gộp cả 12 kỹ thuật với cảnh, xe, giao thông và cách lái. Claude Code tự làm từ đầu đến cuối.

- Tạo một thư mục trống, mở Claude Code trong đó, chọn Claude Opus 5.6.
- Dán prompt rồi để nó tự chạy.
- Muốn xe và địa danh giống bản của mình: tải mẫu 3D dạng .glb ở [trang credits](/saigon-drive/credits.html), bỏ vào thư mục `models` trước khi dán.

```gate saigon-drive
Bạn là kỹ sư đồ hoạ kiêm người làm game. Hãy làm trọn một game lái taxi điện ở Sài Gòn, chạy trên trình duyệt, hình nhìn thật như game AAA.

Tự làm từ đầu đến cuối, đừng dừng lại hỏi mình. Chỗ nào thiếu thông tin thì tự chọn cách hợp lý và ghi lại trong README.md.
```

> Bản đầu chưa giống hẳn game của mình đâu. Bạn chụp chỗ chưa ưng, gửi lại cho Claude sửa tiếp nha.

## Muốn làm từng bước: 12 prompt

- Mở Claude Code, chọn Claude Opus 5.6.
- Gửi prompt bắt đầu, rồi chạy thử game.
- Gửi từng prompt một. Xem kết quả xong mới gửi cái tiếp theo.

> Xe và địa danh trong game là mẫu 3D trên Sketchfab, prompt không tự tạo ra được. Mình cũng phải sửa qua lại nhiều lần mới ra bản này, nên lần đầu của bạn chưa giống là bình thường.

## Prompt bắt đầu

Game đồ chơi, khối đơn giản, màu phẳng.

```prompt
Tạo game lái taxi điện trên một con đường ở Sài Gòn bằng three.js và Vite. Camera đi sau xe. Có nhà ống, cây, vỉa hè, dòng xe máy và ô tô tự chạy. Dùng khối đơn giản, màu phẳng. Mỗi kỹ thuật thêm sau này phải bật/tắt được bằng một phím.
```

## 12 prompt

### 1. Procedural noise

Mảng xám thành mặt đường.

```prompt
Thêm procedural noise nhiều lớp (fbm) cho mặt đường và tường: vết vá, vết dầu, bụi, sơn bạc màu. Tính theo toạ độ thế giới để không lặp lại.
```

### 2. Normal maps

Ổ gà nổi lên.

```prompt
Thêm normal map cho nhựa đường, gạch vỉa hè và tường. Ổ gà và nắp cống phải lõm xuống khi ánh sáng quét qua.
```

### 3. Roughness map

Chỗ ướt bóng, chỗ khô không.

```prompt
Thêm roughness map: vũng nước gần 0.05, đường khô khoảng 0.9, viền vũng nước chuyển mềm. Chỗ ướt phải bóng, chỗ khô phải lì.
```

### 4. Ambient occlusion

Bóng râm dưới mái hiên.

```prompt
Thêm ambient occlusion: tối dần dưới mái hiên, gầm xe, chân tường và khe giữa các nhà. Làm mờ theo độ sâu để không bị nhiễu hạt.
```

### 5. HDRI sky

Hoàng hôn về.

```prompt
Thay bầu trời bằng HDRI hoàng hôn. Dùng chính HDRI đó để chiếu sáng cảnh và phản chiếu lên xe. Hướng nắng phải khớp với mặt trời trong ảnh.
```

### 6. Soft shadows

Bóng nhà, bóng cây trên đường.

```prompt
Thêm bóng đổ mềm kiểu PCSS: sát vật thì nét, càng xa càng mờ. Bóng nhà, bóng cây, dây điện phải nằm trên đường và trên xe.
```

### 7. Planar reflection

Đường ngập thành gương.

```prompt
Thêm planar reflection cho đoạn đường ngập trước chợ: vẽ cảnh lần hai từ camera lật gương, làm méo nhẹ theo gợn sóng, tăng độ phản chiếu theo Fresnel.
```

### 8. Subsurface scattering

Lá cây phát sáng.

```prompt
Thêm subsurface scattering cho lá cây: khi nắng ở phía sau, lá sáng lên màu vàng xanh. Lá trong bóng râm thì không sáng.
```

### 9. Particles

Nước văng theo bánh xe.

```prompt
Thêm hạt: nước văng theo bốn bánh xe, nhiều hơn ở chỗ ngập, kèm sương mỏng. Hạt phải nhỏ, trong và kéo dài theo hướng bay. Thêm bụi trong nắng và lá rơi.
```

### 10. Volumetric light

Nắng xuyên tán cây.

```prompt
Thêm volumetric light: nắng xuyên qua tán cây thành từng luồng, dùng shadow map để biết chỗ nào có nắng.
```

### 11. Motion blur

Giờ thì nhanh.

```prompt
Thêm motion blur theo vận tốc từng điểm ảnh. Hai bên đường nhoè theo tốc độ, còn xe của mình và biển số vẫn nét.
```

### 12. Color grade

Game thành phim.

```prompt
Chỉnh màu như phim: tone mapping ACES, vùng sáng ấm, vùng tối hơi xanh, bloom nhẹ, tối nhẹ ở góc, rất ít hạt nhiễu.
```

## Bonus: hình nét như DLSS

Dùng khi hình bị mờ và nhiễu.

```prompt
Hình đang mờ và nhiễu. Thêm temporal upscaling: vẽ ở độ phân giải thấp hơn, lệch nhẹ mỗi khung hình, rồi gộp nhiều khung theo vector chuyển động để ra hình đúng độ phân giải màn hình.
```

![Phố cổ, sau 12 prompt](/kol/series/saigon-drive/pho-co.webp)

[[Lái thử game]](/saigon-drive/)

Bạn đổi "Sài Gòn" thành thành phố của bạn cũng được. Làm xong gửi mình xem với nha: [@anndaynee](https://www.instagram.com/anndaynee/).

## Nguồn

Mẫu 3D (Sketchfab, CC BY 4.0): Hoàng Huy, Giang Trần, Dave Love SketchFab, NGUYENNGHIAKK, minghau, Bandit.545. Link từng mẫu ở [trang credits](/saigon-drive/credits.html).

Game fan làm, không hợp tác với VinFast hay Green SM.
