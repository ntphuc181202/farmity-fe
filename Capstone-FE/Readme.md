# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default tseslint.config({
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname
    }
  }
});
```

- Replace `tseslint.configs.recommended` to `tseslint.configs.recommendedTypeChecked` or `tseslint.configs.strictTypeChecked`
- Optionally add `...tseslint.configs.stylisticTypeChecked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and update the config:

```js
// eslint.config.js
import react from 'eslint-plugin-react';

export default tseslint.config({
  // Set the react version
  settings: { react: { version: '18.3' } },
  plugins: {
    // Add the react plugin
    react
  },
  rules: {
    // other rules...
    // Enable its recommended rules
    ...react.configs.recommended.rules,
    ...react.configs['jsx-runtime'].rules
  }
});
```

# Hướng dẫn

## Chạy dự án

### Bước 1: Mở hoặc tạo file `.env`

- Nếu chưa có file `.env`, tạo một file mới với tên `.env` ở thư mục gốc của dự án.

### Bước 2: Tạo file .env (nếu chưa có)

- Gồm thông tin
  VITE_PUBLIC_API = {api BE}

### Bước 3: Thêm VITE_SECRET_KEY

- Thêm dòng sau vào file `.env`.
- VD: VITE_SECRET_KEY = `KeyNe`

## Lưu ý `.env`

- **Định dạng bắt buộc:** Tất cả các biến môi trường trong Vite cần bắt đầu với `VITE_`.
- **Không commit file `.env`**: Để đảm bảo bảo mật, thêm `.env` vào `.gitignore` nếu nó chưa được thêm.

## Xử lý lỗi

### Đã chạy dự án trước đây

- Vui lòng vào **Application** trong DevTools.
- Tại phần **Local Storage**, xóa `persist:root`.

### Lỗi không đăng xuất được khi test đăng nhập

- Vào **Application** trong DevTools.
- Tại phần **Cookies**, xóa các mục:
  - `accessToken`
  - `refreshToken`
