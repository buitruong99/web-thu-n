# Web Thuan - Vanilla HTML/CSS/JS/TS Project

Dự án web sử dụng HTML, CSS, JavaScript và TypeScript thuần (không framework).

## 📁 Cấu Trúc Thư Mục

```
web-thuan/
├── public/                           # Static files
│   ├── assets/
│   │   ├── font/                     # Font files
│   │   ├── img/                      # Images
│   │   └── svg/                      # SVG icons
│   ├── favicon.png
│   ├── manifest.json
│   └── robots.txt
│
├── src/                              # Source code
│   ├── api/                          # API layer
│   │   ├── auth/
│   │   │   └── login.api.ts
│   │   └── index.ts
│   │
│   ├── components/                   # Reusable components
│   │   ├── button/
│   │   │   ├── button.ts
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── consts/                       # Constants
│   │   ├── common.const.ts
│   │   ├── api.const.ts
│   │   └── index.ts
│   │
│   ├── pages/                        # Page components
│   │   ├── home/
│   │   │   └── index.ts
│   │   └── about/
│   │       └── index.ts
│   │
│   ├── routes/                       # Routing
│   │   ├── index.ts
│   │   ├── route.type.ts
│   │   └── route.utils.ts
│   │
│   ├── services/                     # Business logic services
│   │   ├── api/
│   │   │   └── index.ts
│   │   ├── toast/
│   │   │   └── index.ts
│   │   ├── loading/
│   │   │   └── index.ts
│   │   └── index.ts
│   │
│   ├── styles/                       # SCSS stylesheets
│   │   ├── main.scss
│   │   ├── variables.scss
│   │   ├── base/
│   │   │   ├── _reset.scss
│   │   │   └── _typography.scss
│   │   ├── components/
│   │   │   └── _button.scss
│   │   └── layout/
│   │       ├── _header.scss
│   │       └── _footer.scss
│   │
│   ├── types/                        # TypeScript types
│   │   └── index.ts
│   │
│   ├── utils/                        # Utility functions
│   │   ├── format-date.ts
│   │   ├── validate.ts
│   │   └── index.ts
│   │
│   ├── app.ts                        # Main app class
│   └── main.ts                       # Entry point
│
├── .eslintrc.json                    # ESLint config
├── .gitignore
├── .prettierrc                       # Prettier config
├── index.html                        # HTML entry point
├── package.json
├── tsconfig.json                     # TypeScript config
├── tsconfig.node.json
├── vite.config.ts                    # Vite config
└── README.md
```

## 🚀 Quick Start

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy development server

```bash
npm run dev
```

### 3. Build cho production

```bash
npm run build
```

### 4. Preview production build

```bash
npm run preview
```

## 📝 Scripts

- `npm run dev` - Chạy development server với Vite
- `npm run build` - Build project cho production
- `npm run preview` - Preview production build
- `npm run lint` - Chạy ESLint
- `npm run format` - Format code với Prettier

## 🏗️ Cấu Trúc Chi Tiết

### API Layer (`src/api/`)

Tất cả các API calls được tổ chức theo feature/module:

```typescript
// src/api/auth/login.api.ts
export async function loginApi(data: LoginRequest) {
  const api = getApiService();
  return api.post<LoginResponse>('/auth/login', data);
}
```

### Components (`src/components/`)

Components được tạo dưới dạng class hoặc function:

```typescript
// src/components/button/button.ts
export class Button {
  constructor(options: ButtonOptions) { ... }
  public render(): HTMLButtonElement { ... }
}
```

### Pages (`src/pages/`)

Mỗi page export một function render:

```typescript
// src/pages/home/index.ts
export default function renderHomePage(): void {
  const app = document.getElementById('app');
  app.innerHTML = `...`;
}
```

### Services (`src/services/`)

Các service global như API, Toast, Loading:

```typescript
// Sử dụng Toast
import { getToastService } from '@/services/toast';
getToastService().success('Thành công!');
```

### Utils (`src/utils/`)

Các utility functions:

```typescript
import { formatDate, validateEmail } from '@/utils';
```

### Styles (`src/styles/`)

SCSS được tổ chức theo module:
- `variables.scss` - Biến SCSS
- `base/` - Reset, typography
- `components/` - Component styles
- `layout/` - Layout styles

## 🔧 Configuration

### TypeScript

Path aliases đã được cấu hình trong `tsconfig.json`:
- `@/*` → `src/*`
- `@api/*` → `src/api/*`
- `@components/*` → `src/components/*`
- `@utils/*` → `src/utils/*`

### Vite

Cấu hình trong `vite.config.ts`:
- Development server: `http://localhost:3000`
- Build output: `dist/`
- Path aliases tương tự TypeScript

## 📦 Dependencies

- **Vite** - Build tool và dev server
- **TypeScript** - Type safety
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 🎯 Best Practices

1. **Tổ chức code theo feature/module**
2. **Sử dụng TypeScript cho type safety**
3. **Components tái sử dụng trong `components/`**
4. **Page-specific code trong `pages/[page]/`**
5. **Shared logic trong `services/` hoặc `utils/`**
6. **Constants trong `consts/`**
7. **Types/interfaces trong `types/`**

## 📝 Notes

- Sử dụng ES modules (`import/export`)
- SCSS cho styling
- Vite cho build và dev server
- Path aliases để import dễ dàng hơn

## 📚 Tài Liệu Tham Khảo

### Hướng Dẫn Chi Tiết
- [📖 Cấu Trúc Chi Tiết](./CAU-TRUC-CHI-TIET.md) - Tài liệu về cấu trúc thư mục và best practices
- [🚀 Hướng Dẫn Bắt Đầu](./HUONG-DAN-BAT-DAU.md) - Step-by-step guide để bắt đầu làm bài test
- [📋 Templates](./TEMPLATES.md) - Các template mẫu để copy & paste

### External Links
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
