npm install prettier eslint-config-prettier eslint-plugin-prettier tsx tsc-alias rimraf nodemon --save-dev

- prettier: Code formatter chính.
- eslint-config-prettier: Cấu hình ESLint để không bị xung đột với prettier.
- eslint-plugin-prettier: Dùng thêm một số rule prettier cho eslint.
- tsx: Dùng để chạy Typescript code trực tiếp mà không cần build.
- tsc-alias: Xử lí alias khi build.
- rimraf: Dùng để xoá folder dist khi trước khi build.
- nodemon: Dùng để tự động re-start server khi có sự thay đổi trong code.

## Giải thích các thư mục:

- dish: Thư mục chứa các file build.
- src: Thư mục chứa mã nguồn.
- src/constants: Chứa các file chứa các hằng số.
- src/middlewares: Chứa các file chứa các hàm xử lí middleware, như: validate, check token,...
- src/controllers: Chứa các file nhận request, gọi đến services để xử lí logic nghiệp vụ, trả về response.
- src/services: Chứa các file chứa method gọi đến database để xử lí logic nghiệp vụ.
- src/models: Chứa các file chứa các model.
- src/routes: Chứa các file chứa các route.
- src/utils: Chứa các file chứa các hàm tiện ích, như mã hoá, gửi email,...
