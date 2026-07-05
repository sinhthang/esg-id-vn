# Bật Google Fonts (Inter + Source Serif 4)

Bản code hiện tại dùng font hệ thống (system fonts) vì môi trường sandbox
lúc phát triển không truy cập được fonts.googleapis.com. Sau khi bạn deploy
lên Vercel (có internet đầy đủ), làm theo các bước sau để dùng đúng font
thiết kế ban đầu (Inter + Source Serif 4):

## 1. Sửa `app/layout.tsx`

Thêm lại đầu file:

```tsx
import { Inter, Source_Serif_4 } from "next/font/google";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600"],
});
```

Và sửa dòng `<body>`:

```tsx
<body className={`${inter.variable} ${sourceSerif.variable} antialiased`}>
```

## 2. Sửa `app/globals.css`

Trong khối `@theme inline`, đổi lại:

```css
--font-display: var(--font-source-serif), Georgia, serif;
--font-sans: var(--font-inter), -apple-system, sans-serif;
```

## 3. Build lại

```bash
npm run build
```

Nếu build thành công, font sẽ tự động áp dụng toàn site.
