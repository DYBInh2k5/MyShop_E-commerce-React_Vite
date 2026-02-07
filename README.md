# MyShop — E-commerce React + Vite

MyShop là frontend e-commerce nhanh gọn, dùng React + Vite, sẵn sàng tích hợp Shopify Storefront API để lấy sản phẩm và tạo checkout.

## Tính năng
- Danh sách sản phẩm, xem chi tiết, thêm vào giỏ
- Giỏ hàng: tăng/giảm/xóa, tính tổng, mini-cart trong header
- Tìm kiếm, lọc theo danh mục, sắp xếp (giá/tên)
- Lưu giỏ hàng bằng localStorage
- Placeholder checkout (có thể thay bằng Shopify Checkout)

## Cách chạy
- Development: `npm run dev` (http://localhost:5173/)
- Lint: `npm run lint`
- Build production: `npm run build`

## Công nghệ
- React, react-router-dom
- Vite (rolldown-vite)
- ESLint

## Chuẩn bị đẩy lên Git
- Repo đã `git init -b main`
- Đã cập nhật `.gitignore` để bỏ qua `node_modules`, `dist`, `.env*`
- Thêm remote và đẩy lên:
  - GitHub:  
    `git remote add origin https://github.com/<username>/<repo>.git`  
    `git add .`  
    `git commit -m "feat: init MyShop"`  
    `git push -u origin main`
  - GitLab:  
    `git remote add origin https://gitlab.com/<username>/<repo>.git`  
    `git add .`  
    `git commit -m "feat: init MyShop"`  
    `git push -u origin main`

## Tích hợp Shopify (tùy chọn)
- Tạo Storefront access token và domain
- Fetch sản phẩm qua Storefront API để thay dữ liệu mẫu
- Tạo checkout session và điều hướng người dùng đến URL trả về
