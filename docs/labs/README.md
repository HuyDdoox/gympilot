# TỔNG HỢP KIẾN THỨC & YÊU CẦU CÁC BÀI LAB (REACTJS)

Tài liệu này tổng hợp toàn bộ mục tiêu, thang điểm và nội dung bài tập từ **Lab 1 đến Lab 8** của môn học ReactJS. Toàn bộ file đề bài gốc `.docx` được lưu trữ tại [`docs/labs/docx/`](file:///e:/Hocki5/React/gympilot/docs/labs/docx).

---

## 📚 Danh Mục Các Bài Lab

| Bài Lab | Chủ Đề Chính | Trọng Tâm Kiến Thức | Tài Liệu Markdown | File Đề Bài Gốc |
|:---:|---|---|:---:|:---:|
| **Lab 1** | Thiết lập môi trường & JSX | Cài đặt Node.js, JSX cơ bản, cấu trúc dự án React | [lab-1.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-1.md) | [Lab 1.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%201.docx) |
| **Lab 2** | Components & Props | Function Component, Nested Component, Props, `props.children` | [lab-2.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-2.md) | [Lab 2.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%202.docx) |
| **Lab 3** | State & Danh Sách | Hook `useState`, Conditional Rendering, Rendering Lists (map, key) | [lab-3.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-3.md) | [Lab 3.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%203.docx) |
| **Lab 4** | Event Handling & Forms | Xử lý sự kiện, Controlled/Uncontrolled Components, **React Hook Form** | [lab-4.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-4.md) | [Lab 4.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%204.docx) |
| **Lab 5** | Lifecycle & Call API | Hook `useEffect`, dependency array, Call API (GET/POST/PUT/DELETE) với **Axios** | [lab-5.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-5.md) | [Lab 5.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%205.docx) |
| **Lab 6** | Routing & Authentication | **React Router DOM**, Nested Routes, Route Params (`useParams`, `useNavigate`), Protected Route | [lab-6.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-6.md) | [Lab 6.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%206.docx) |
| **Lab 7** | Global State Management | Hook `useContext`, `useReducer`, kết hợp Context + Reducer quản lý state toàn cục | [lab-7.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-7.md) | [Lab 7.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%207.docx) |
| **Lab 8** | Server State & Deployment | **TanStack Query (React Query)** (`useQuery`, `useMutation`), Deploy dự án lên Netlify/Vercel | [lab-8.md](file:///e:/Hocki5/React/gympilot/docs/labs/lab-8.md) | [Lab 8.docx](file:///e:/Hocki5/React/gympilot/docs/labs/docx/Lab%208.docx) |

---

## 🎯 Bảng Đối Chiếu Kiến Thức Lab Vào Dự Án GymPilot

Để phục vụ báo cáo bảo vệ môn học và chấm điểm, toàn bộ kiến thức của 8 bài Lab đều đã được áp dụng vào kiến trúc thực tế của **GymPilot**:

```mermaid
flowchart TD
    Lab1["Lab 1: Môi trường & Tooling"] --> ProjectInit["Vite, TypeScript, Monorepo Turborepo"]
    Lab2["Lab 2: Component & Props"] --> UIComponents["Hệ thống UI Component tái sử dụng: Button, Input, Modal, Badge"]
    Lab3["Lab 3: State & Lists"] --> StateList["Quản lý danh sách hội viên, tìm kiếm, lọc trạng thái"]
    Lab4["Lab 4: React Hook Form"] --> MemberForm["Form thêm/sửa hội viên, Form đăng ký/đăng nhập kèm Zod"]
    Lab5["Lab 5: Axios & API"] --> AxiosClient["Axios instance tập trung kèm Interceptor tự động gắn Bearer Token"]
    Lab6["Lab 6: Router & Auth"] --> AppRouting["React Router v6: Lazy loading, ProtectedRoute, RoleGuard"]
    Lab7["Lab 7: Global State"] --> AuthStorage["Auth Store quản lý phiên đăng nhập & thông tin User"]
    Lab8["Lab 8: Server State"] --> QueryCache["TanStack Query đồng bộ dữ liệu Realtime với Supabase"]
```

### Chi tiết ứng dụng trong mã nguồn GymPilot:
1. **Lab 1 & 2 (Components & Props)**:
   - Các components tái sử dụng tại [`apps/web/src/components/ui/`](file:///e:/Hocki5/React/gympilot/apps/web/src/components/ui) (`Card`, `Button`, `Modal`, `Table`, `Badge`) áp dụng triệt để Props, TypeScript type-safe và `children`.
2. **Lab 3 (State & Rendering Lists)**:
   - Trang [`MembersPage.tsx`](file:///e:/Hocki5/React/gympilot/apps/web/src/pages/owner/MembersPage.tsx) hiển thị danh sách hội viên dạng bảng, render linh hoạt theo điều kiện (Loading, Error, Empty) và bộ lọc tìm kiếm.
3. **Lab 4 (Forms & Validation)**:
   - Form thêm hội viên mới, Form đăng nhập/đăng ký tích hợp Zod validation và xử lý sự kiện submit an toàn.
4. **Lab 5 (Axios & Lifecycle)**:
   - Axios client tại [`apps/web/src/lib/axios.ts`](file:///e:/Hocki5/React/gympilot/apps/web/src/lib/axios.ts) có request/response interceptor xử lý mã lỗi HTTP 401 tự động.
5. **Lab 6 (React Router & Protected Route)**:
   - Tuyến đường tại [`apps/web/src/routes/AppRoutes.tsx`](file:///e:/Hocki5/React/gympilot/apps/web/src/routes/AppRoutes.tsx) triển khai đầy đủ **Lazy loading (`React.lazy`)**, phân quyền 4 vai trò qua `ProtectedRoute` và `RoleGuard`.
6. **Lab 7 (Global State)**:
   - Lưu trữ phiên làm việc `authStorage` tại [`apps/web/src/lib/auth.ts`](file:///e:/Hocki5/React/gympilot/apps/web/src/lib/auth.ts) chia sẻ trạng thái người dùng đăng nhập cho toàn bộ ứng dụng.
7. **Lab 8 (TanStack Query / React Query)**:
   - Đồng bộ dữ liệu Server State, quản lý cache và tự động làm mới dữ liệu sau khi mutate.
