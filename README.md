# ❄️ Snowfall Cursor & Winter Pets Extension

Hiệu ứng hạt tuyết lấp lánh tương tác theo chuột và đàn thú cưng mùa đông đi dạo ở đáy màn hình — viết bằng **HTML / CSS / JavaScript thuần (Zero dependencies)**, kèm gói **Chrome / Edge Extension (Manifest V3)** để chạy trên mọi website.

🔗 **Demo trực tiếp (GitHub Pages):** https://nhuy1311.github.io/snowfall-cursor-extension/

---

## ✨ Tính năng chính

### 1. Hiệu ứng hạt tuyết theo chuột (`snow-cursor.js`)
- **6 bộ Preset 1 chạm:** Đêm đông (`winter`), Giáng Sinh (`christmas`), Phép thuật (`magic`), Bão tuyết (`blizzard`), Anh đào (`sakura`), Tối giản (`minimal`).
- **8 chế độ màu sắc:** Trắng tinh, Xanh băng, Vàng kim, Hồng phấn, Tím sương, Xanh ngọc, Cầu vồng (`rainbow`), **Cực quang chuyển sắc mượt** (`aurora`), cộng thêm chọn màu HEX tự do (`custom`).
- **10 kiểu hình dạng hạt:** Cổ điển 6 cánh, Hoa băng dương xỉ, Đa tinh thể, Sao băng 8 cánh, Pha lê kim cương, Hoa tuyết, Trái tim băng, Hạt tròn, **Emoji tự chọn**, và **Ảnh / SVG riêng**.
- **Tương tác vật lý phong phú:**
  - Tuyết rơi nền toàn màn hình (`ambientSnow`) kết hợp chuột **Đẩy tuyết** (`repel`) hoặc **Xoáy hút quỹ đạo** (`magnet`).
  - **Tuyết đọng đáy màn hình** (`snowAccumulation`) — lướt chuột hoặc nổ pháo tuyết gần đáy sẽ thổi tung lớp tuyết đọng lên.
  - **Nhấn giữ chuột tụ năng lượng** (`holdCharge`) tạo vòng xung lực và bung pháo hoa tuyết khi thả tay.
  - **Mạng tinh thể băng** (`constellation`), **Gió cuộn trang** (`scrollBreeze`), **Gió tự nhiên** (`naturalWind`), con trỏ vòng sáng mượt (`smoothCursor`).
- **Tương thích thực tế:** Tự động nhận diện nền tối / nền trắng (`lightMode: 'auto'`), tạm dừng khi ẩn tab (`pauseOnHidden`), tôn trọng `prefers-reduced-motion`, tự giảm tải FPS trên máy yếu (`autoThrottle`), hỗ trợ `container` & `excludeSelector`.

### 2. Đàn thú cưng mùa đông dưới màn hình (`snow-pets.js`)
- **6 loài thú vẽ hoạt hình Canvas:** 🐧 Chim cánh cụt (biết trượt bụng), 🦊 Cáo tuyết (biết cuộn tròn ngủ), 🐇 Thỏ trắng (nhảy lò cò), 🦌 Tuần lộc (mũi đỏ phát sáng), 🐈 Mèo tuyết, 🐻‍❄️ Gấu Bắc Cực.
- **Tương tác trực tiếp:** Ngước nhìn & đi theo con trỏ chuột khi ở gần, click vào thú sẽ nhảy vui vẻ và bung tuyết, để lại dấu chân mờ dần trên thềm tuyết đáy.

### 3. Trang Demo & Zen Mode (`index.html`, `style.css`)
- Bảng điều khiển 4 tab (*Kiểu dáng*, *Vật lý*, *Thú cưng*, *Nền & Nhúng*), tự lưu `localStorage`, xuất link chia sẻ (`#cfg=...`), tạo **Bookmarklet**, xuất mã **HTML** & **React Hook**.
- Nhấn phím **`H`** (hoặc nút `🧘 Zen`) để bật **Zen Mode** ẩn toàn bộ giao diện, chỉ giữ bầu trời tuyết rơi, đồng hồ tối giản và thú cưng.

---

## 🚀 Cách sử dụng nhanh

### Mở trang Demo trực tiếp
- **Trực tuyến:** Truy cập ngay https://nhuy1311.github.io/snowfall-cursor-extension/ để trải nghiệm, tùy chỉnh kiểu dáng và lấy Bookmarklet.
- **Chạy trên máy:** Mở file `index.html` bằng bất kỳ trình duyệt hiện đại nào.

### Nhúng nhanh qua CDN (không cần tải file)
Dán trực tiếp 1–2 dòng sau vào trước thẻ `</body>` trên website của bạn:

```html
<script src="https://nhuy1311.github.io/snowfall-cursor-extension/snow-cursor.js"></script>
<script src="https://nhuy1311.github.io/snowfall-cursor-extension/snow-pets.js"></script>
```

### Nhúng từ file cục bộ vào website HTML
Chép `snow-cursor.js` (và `snow-pets.js` nếu muốn dùng thú cưng) vào dự án, sau đó thêm trước thẻ `</body>`:

```html
<script src="snow-cursor.js"></script>
<script src="snow-pets.js"></script>
```

Hoặc cấu hình chi tiết với `data-manual="true"`:

```html
<script src="snow-cursor.js" data-manual="true"></script>
<script src="snow-pets.js" data-manual="true"></script>
<script>
  SnowCursor.init({
    colorMode: 'white',
    flakeShape: 'classic',
    ambientSnow: true,
    snowAccumulation: true,
    lightMode: 'auto'
  });

  SnowPets.init({
    count: 3,
    species: ['penguin', 'fox', 'rabbit']
  });
</script>
```

### Cài đặt Chrome / Edge Extension (Chạy trên mọi trang web)
1. Tải hoặc clone repository này về máy.
2. Mở trình duyệt và truy cập `chrome://extensions` (hoặc `edge://extensions`).
3. Bật **Developer mode** (*Chế độ dành cho nhà phát triển*) ở góc trên bên phải.
4. Bấm **Load unpacked** (*Tải tiện ích đã giải nén*) và chọn thư mục `extension/`.
5. Bấm vào icon ❄️ trên thanh công cụ để bật/tắt hiệu ứng tuyết, đàn thú cưng và đổi kiểu ngay trên mọi tab đang mở.

---

## 📁 Cấu trúc thư mục

```text
├── index.html              # Trang demo tương tác & trình tạo mã nhúng / Bookmarklet
├── style.css               # Giao diện nền mùa đông & Zen Mode
├── snow-cursor.js          # Thư viện hiệu ứng hạt tuyết theo chuột (Zero dependencies)
├── snow-pets.js            # Thư viện thú cưng mùa đông đi bộ dưới màn hình
└── extension/              # Gói Chrome / Edge Extension (Manifest V3)
    ├── manifest.json
    ├── pre-init.js
    ├── content.js
    ├── snow-cursor.js
    ├── snow-pets.js
    ├── popup.html
    ├── popup.css
    ├── popup.js
    └── icons/
        ├── icon16.png
        ├── icon48.png
        └── icon128.png
```
