# Buổi 10 — Swag Labs smoke test

Bộ Playwright TypeScript gồm 8 smoke test, bốn Page Object và cấu hình Chromium, Firefox, WebKit. Mật khẩu công khai của ứng dụng demo được dùng trực tiếp; với ứng dụng thật, đưa bí mật vào GitHub Secrets.

## Chạy cục bộ

```powershell
npm ci
npx playwright install chromium firefox webkit
npm test
npx playwright show-report
```

Chạy lại bộ với tài khoản có lỗi đã biết để quan sát khác biệt:

```powershell
$env:SMOKE_USER = 'problem_user'
npm test
Remove-Item Env:SMOKE_USER
```

Hoặc `npm run test:problem-user` trên Windows CMD. Báo cáo HTML nằm trong `playwright-report/`; trace của ca lỗi và ảnh màn hình được lưu trong `test-results/`. Ca 8 đính kèm ảnh trang xác nhận hoàn tất mua hàng.

Trong workspace hiện tại đã chạy xanh 8/8 ca trên Chromium và WebKit. Firefox thoát trước khi Playwright tạo trang trên máy này; workflow CI vẫn chạy Firefox trên runner Ubuntu. Để xem hai trình duyệt đã xác minh tại đây, chạy `npx playwright test --project=chromium --project=webkit`.

## CI

Workflow `.github/workflows/playwright.yml` chạy mỗi lần push và pull request, tách ba trình duyệt thành ma trận và tải HTML report/trace lên Actions Artifacts. Workflow đã được tạo trong thư mục này; việc đẩy lên GitHub, tạo pull request và bật branch protection cần quyền ghi vào kho GitHub của bạn.
