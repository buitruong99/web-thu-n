# 🔧 Quy Trình Cài Đặt Dự Án

## Tình Huống 1: Folder Đã Có File Cấu Hình (Trường Hợp Hiện Tại)

Nếu bạn đã có các file sau trong folder:
- ✅ `package.json` - File này chứa danh sách các package cần cài
- ✅ `tsconfig.json` - Cấu hình TypeScript
- ✅ `vite.config.ts` - Cấu hình Vite
- ✅ Các file khác...

**Thì chỉ cần chạy:**
```bash
npm install
```

Lệnh này sẽ:
1. Đọc file `package.json`
2. Tải về các package được liệt kê trong `devDependencies`
3. Tạo thư mục `node_modules/` chứa tất cả packages
4. Tạo file `package-lock.json` để lock version

---

## Tình Huống 2: Folder Hoàn Toàn Trống

Nếu bạn có một folder **hoàn toàn trống**, bạn cần tạo file `package.json` trước.

### Cách 1: Tạo Thủ Công

Tạo file `package.json` với nội dung tối thiểu:

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "typescript": "^5.2.0",
    "sass": "^1.69.0"
  }
}
```

Sau đó chạy:
```bash
npm install
```

### Cách 2: Dùng npm init (Khuyến Nghị)

```bash
# Tạo package.json với wizard
npm init -y

# Sau đó chỉnh sửa package.json để thêm dependencies
# Hoặc cài từng package:
npm install -D vite typescript sass
```

### Cách 3: Copy Từ Project Mẫu

Nếu bạn đã có project mẫu (như project này), bạn có thể:
1. Copy file `package.json` từ project mẫu
2. Chạy `npm install`

---

## Kiểm Tra Trạng Thái Hiện Tại

### Bước 1: Kiểm tra file package.json có tồn tại không

```bash
# Windows PowerShell
Test-Path package.json

# Hoặc mở file explorer xem có file package.json không
```

### Bước 2: Nếu có package.json, kiểm tra nội dung

Mở file `package.json` và xem có phần `devDependencies` không:

```json
{
  "devDependencies": {
    "vite": "^5.0.0",
    "typescript": "^5.2.0",
    ...
  }
}
```

### Bước 3: Chạy npm install

```bash
npm install
```

### Bước 4: Kiểm tra kết quả

Sau khi chạy `npm install`, bạn sẽ thấy:
- ✅ Thư mục `node_modules/` được tạo (chứa tất cả packages)
- ✅ File `package-lock.json` được tạo (lock version của packages)

---

## Quy Trình Đầy Đủ Cho Dự Án Mới

### Bước 1: Tạo Folder Mới
```bash
mkdir my-project
cd my-project
```

### Bước 2: Tạo package.json
```bash
npm init -y
```

### Bước 3: Cài đặt Dependencies
```bash
# Cài Vite (build tool)
npm install -D vite

# Cài TypeScript
npm install -D typescript

# Cài Sass (cho SCSS)
npm install -D sass

# Cài ESLint & Prettier (code quality)
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin prettier
```

Hoặc copy file `package.json` từ project mẫu và chạy:
```bash
npm install
```

### Bước 4: Tạo Cấu Trúc Thư Mục
```
my-project/
├── src/
│   └── main.ts
├── index.html
├── package.json
└── vite.config.ts
```

### Bước 5: Tạo File Cấu Hình

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  server: {
    port: 3000,
  },
});
```

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["ES2020", "DOM"],
    "strict": true
  }
}
```

**index.html:**
```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Project</title>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.ts"></script>
  </body>
</html>
```

### Bước 6: Chạy Dev Server
```bash
npm run dev
```

---

## Giải Thích Về npm install

### npm install làm gì?

1. **Đọc package.json**
   - Tìm phần `dependencies` và `devDependencies`
   - Xem các package nào cần cài

2. **Tải packages từ npm registry**
   - Tải về từ internet (npmjs.com)
   - Lưu vào thư mục `node_modules/`

3. **Tạo package-lock.json**
   - Lock version chính xác của từng package
   - Đảm bảo mọi người cài cùng version

### Ví dụ:

**package.json:**
```json
{
  "devDependencies": {
    "vite": "^5.0.0"
  }
}
```

**Sau khi chạy `npm install`:**
```
my-project/
├── node_modules/          ← Tất cả packages ở đây
│   └── vite/
│       └── ...
├── package.json           ← File gốc (không đổi)
└── package-lock.json      ← File mới được tạo
```

---

## Troubleshooting

### Lỗi: "Cannot find module 'package.json'"

**Nguyên nhân:** Bạn đang ở sai thư mục hoặc chưa có file package.json

**Giải pháp:**
```bash
# Kiểm tra bạn đang ở đâu
pwd  # Linux/Mac
cd   # Windows

# Kiểm tra có file package.json không
ls package.json  # Linux/Mac
dir package.json # Windows

# Nếu không có, tạo mới:
npm init -y
```

### Lỗi: "npm ERR! code ENOENT"

**Nguyên nhân:** File package.json bị lỗi hoặc thiếu

**Giải pháp:**
- Kiểm tra file package.json có đúng format JSON không
- Đảm bảo có dấu ngoặc đóng mở đúng

### Lỗi: "npm ERR! network"

**Nguyên nhân:** Không có internet hoặc firewall chặn

**Giải pháp:**
- Kiểm tra kết nối internet
- Thử lại sau vài phút
- Kiểm tra proxy/firewall settings

---

## Tóm Tắt

### ✅ Nếu đã có package.json:
```bash
npm install
```

### ❌ Nếu chưa có package.json:
1. Tạo package.json (npm init -y)
2. Thêm dependencies vào package.json
3. Chạy npm install

### 📦 Sau khi npm install:
- Có thư mục `node_modules/`
- Có file `package-lock.json`
- Có thể chạy `npm run dev`

---

## Checklist

Trước khi chạy `npm install`, đảm bảo:
- [ ] Có file `package.json` trong thư mục
- [ ] File `package.json` có format JSON đúng
- [ ] Có kết nối internet
- [ ] Đã cài Node.js và npm (chạy `node -v` và `npm -v` để kiểm tra)
