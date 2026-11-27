# HƯỚNG DẪN TRIỂN KHAI GO-LIVE HỆ THỐNG GYMPILOT

Hệ thống GymPilot được kiến trúc theo mô hình Cloud hiện đại:
- **Database:** Supabase Cloud (PostgreSQL Managed)
- **Backend API:** Render Web Service (Node.js / Express / Prisma)
- **Frontend SPA:** Vercel (Vite / React / Tailwind)

---

## 1. TỔNG QUAN BIẾN MÔI TRƯỜNG CẦN THIẾT

### Backend API (Cấu hình trên Render):
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://postgres.xxx:xxx@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres.xxx:xxx@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
JWT_SECRET=GymPilot@SecretAuth2026
JWT_REFRESH_SECRET=GymPilot@SecretRefresh2026
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CLIENT_URL=*
```

### Frontend Web (Cấu hình trên Vercel):
```env
VITE_API_URL=https://<ten-backend-render-cua-ban>.onrender.com/api
```

---

## 2. BƯỚC 1: PUSH CODE LÊN GITHUB REPOSITORY

Chạy các lệnh Git sau từ thư mục gốc dự án:
```powershell
git add .
git commit -m "feat(deploy): chuẩn bị cấu hình go-live vercel render và fix responsive ui"
git push origin main
```

---

## 3. BƯỚC 2: DEPLOY BACKEND API LÊN RENDER (3 PHÚT)

1. Truy cập [https://dashboard.render.com](https://dashboard.render.com) và đăng nhập bằng tài khoản GitHub.
2. Bấm nút **New +** ở góc trên cùng bên phải > Chọn **Web Service**.
3. Chọn Repository: `gympilot` (kết nối tài khoản GitHub của bạn).
4. Điền các trường cấu hình:
   - **Name:** `gympilot-api` (hoặc tên tùy ý anh chọn).
   - **Region:** `Singapore (Southeast Asia)` (gần Việt Nam nhất, tốc độ cao nhất).
   - **Branch:** `main`.
   - **Root Directory:** Để trống (hoặc điền `./` để Render nhận diện monorepo).
   - **Runtime:** `Node`.
   - **Build Command:**
     ```bash
     npm install && npx prisma generate --schema=apps/api/src/prisma/schema.prisma && npm run build
     ```
   - **Start Command:**
     ```bash
     npm run --prefix apps/api start
     ```
   - **Instance Type:** `Free`.
5. Cuộn xuống phần **Environment Variables**, bấm **Add Environment Variable** và thêm:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = *(Dán URL kết nối Supabase Pooler từ apps/api/.env)*
   - `DIRECT_URL` = *(Dán URL kết nối Supabase Direct từ apps/api/.env)*
   - `JWT_SECRET` = `GymPilot@SecretAuth2026`
   - `JWT_REFRESH_SECRET` = `GymPilot@SecretRefresh2026`
   - `CLIENT_URL` = `*`
6. Bấm **Create Web Service**. Chờ 2-3 phút, Render sẽ cấp cho bạn một domain thật dạng:
   👉 `https://gympilot-api.onrender.com`
7. Kiểm tra Health Check:
   Mở trình duyệt vào `https://gympilot-api.onrender.com/api/health`, nếu trả về `{"success":true,"data":{"status":"ok"}}` là Backend đã Go-Live 100%!

---

## 4. BƯỚC 3: DEPLOY FRONTEND WEB LÊN VERCEL (2 PHÚT)

1. Truy cập [https://vercel.com](https://vercel.com) và đăng nhập bằng tài khoản GitHub.
2. Bấm nút **Add New...** > Chọn **Project**.
3. Tìm và bấm **Import** repo `gympilot`.
4. Điền các trường cấu hình:
   - **Framework Preset:** `Vite` (Vercel tự động nhận diện).
   - **Root Directory:** Bấm **Edit** và chọn thư mục `apps/web`.
   - **Build and Output Settings:** Giữ mặc định (Vercel tự chạy `npm run build` qua Turborepo).
5. Mở phần **Environment Variables**:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://gympilot-api.onrender.com/api` *(Dán URL Backend Render ở Bước 2)*
6. Bấm nút **Deploy**.
7. Chờ khoảng 1 phút, Vercel sẽ cấp domain chính thức dạng:
   👉 `https://gympilot.vercel.app`

---

## 5. BƯỚC 4: NGHIỆM THU GO-LIVE (ACCEPTANCE TESTING)

Truy cập vào domain Vercel vừa được cấp (`https://gympilot.vercel.app`):
1. **Kiểm tra Landing & Đặt lớp:** Duyệt qua các gói tập và danh sách lớp học thực tế.
2. **Đăng nhập Chủ phòng tập (Owner):**
   - Email: `owner@gympilot.vn`
   - Mật khẩu: `GymPilot@2026`
   - Kiểm tra Bảng điều khiển doanh thu, Danh sách hội viên và Gói tập.
3. **Đăng nhập Hội viên (Member):**
   - Email: `vyan.mai@gympilot.vn`
   - Mật khẩu: `GymPilot@2026`
   - Kiểm tra Thẻ hội viên điện tử và Mã QR cá nhân.
