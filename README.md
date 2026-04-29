# ✅ TodoFlow — Ứng dụng Quản lý Công việc & Trợ lý AI

Hệ thống quản lý công việc (Todo) full-stack với xác thực Firebase, lưu trữ Firestore và tích hợp trợ lý AI thông minh (DeepSeek).

---

## 👤 Thông tin sinh viên

| Thông tin      | Chi tiết         |
|----------------|------------------|
| **Họ và tên**  | `Lê Tấn Dũng`   |
| **MSSV**       | `24120290`       |
| **Lớp**        | `24CTT05`        |
| **Môn học**    | `Tư duy tính toán` |

---

## 🛠️ Công nghệ sử dụng

| Công nghệ | Vai trò | Phiên bản |
|-----------|---------|-----------|
| **React** | Frontend SPA | `19.1.1` |
| **Vite** | Build tool & Dev server | `7.1.2` |
| **TailwindCSS** | Styling (Utility-first CSS) | `4.1.12` |
| **Ant Design** | UI Component Library | `5.27.1` |
| **React Router** | Điều hướng trang (SPA Routing) | `7.8.1` |
| **FastAPI** | Backend API Framework (Python) | `0.115.0` |
| **Firebase Auth** | Xác thực người dùng (Email/Password, Google) | `10.12.4` |
| **Cloud Firestore** | Cơ sở dữ liệu NoSQL (lưu Todo & Chat) | via `firebase-admin 7.1.0` |
| **DeepSeek API** | Mô hình ngôn ngữ lớn (LLM) cho trợ lý AI | `deepseek-chat` |
| **Axios** | HTTP Client (Frontend ↔ Backend) | `1.11.0` |

---

## 📝 Mô tả chức năng

### Hệ thống hoạt động theo kiến trúc Client-Server:

```
🌐 Frontend (React + Vite)
      ↓ Axios + JWT Token
🔒 Backend (FastAPI)
      ↓ Firebase Admin SDK
☁️ Cloud Firestore (Database)
      ↓
🤖 DeepSeek API (AI Chat)
```

### Chức năng chính:

- **Đăng ký / Đăng nhập** bằng Email & Password hoặc Google OAuth
- **Quản lý công việc (CRUD):** Tạo, xem, sửa, đánh dấu hoàn thành, xóa Todo
- **Trợ lý AI thông minh:** Chat trực tiếp với AI (DeepSeek) ngay trong ứng dụng
- **Lịch sử trò chuyện:** Lưu trữ & hiển thị lại toàn bộ cuộc hội thoại với AI khi đăng nhập lại
- **Phân quyền dữ liệu:** Mỗi người dùng chỉ nhìn thấy dữ liệu của chính mình (UID-scoped)
- **Giao diện Dark Mode:** Thiết kế glassmorphism hiện đại, responsive

---

## 📡 Danh sách API Endpoints

### Hệ thống

| Phương thức | Endpoint | Mô tả |
|-------------|----------|-------|
| `GET` | `/` | Thông tin API (Welcome) |
| `GET` | `/health` | Kiểm tra trạng thái server |

### Xác thực (Auth)

| Phương thức | Endpoint | Mô tả |
|-------------|----------|-------|
| `POST` | `/auth/signup` | Đăng ký tài khoản mới |
| `POST` | `/auth/login` | Đăng nhập, nhận JWT Token |
| `GET` | `/auth/me` | Lấy thông tin user hiện tại (cần Token) |

### Quản lý Todo

| Phương thức | Endpoint | Mô tả |
|-------------|----------|-------|
| `GET` | `/api/todos` | Lấy danh sách công việc của user |
| `POST` | `/api/todos` | Tạo công việc mới |
| `PUT` | `/api/todos/{id}` | Cập nhật tên hoặc trạng thái công việc |
| `DELETE` | `/api/todos/{id}` | Xóa công việc |

### AI Chat

| Phương thức | Endpoint | Mô tả |
|-------------|----------|-------|
| `POST` | `/api/chat` | Gửi tin nhắn cho trợ lý AI |
| `GET` | `/api/chat/history` | Lấy lịch sử chat từ Firestore |

---

## 📁 Cấu trúc dự án

```text
LAB2_API_FIREBASE/
├── README.md                                    # File tài liệu hướng dẫn này
├── requirements.txt                             # Thư viện Python cho Backend
│
├── Backend-FastAPI-01/                          # ── BACKEND ──
│   ├── .env                                     # Biến môi trường thực tế (không push lên Git)
│   ├── .env.example                             # File mẫu biến môi trường
│   ├── .gitignore                               # Danh sách file/thư mục ẩn khỏi Git
│   ├── serviceAccountKey.json                   # Firebase Admin credential (không push lên Git)
│   └── app/
│       ├── main.py                              # Entry point – khởi tạo FastAPI, CORS, Router
│       ├── core/
│       │   └── firebase_config.py               # Khởi tạo Firebase Admin SDK & Firestore client
│       ├── dependencies/
│       │   └── auth.py                          # Middleware xác thực JWT Token (Bearer)
│       ├── routers/
│       │   ├── auth.py                          # Router xác thực: signup, login, me
│       │   ├── todos.py                         # Router CRUD Todo
│       │   └── chat.py                          # Router AI Chat (proxy DeepSeek API)
│       ├── schemas/
│       │   ├── auth.py                          # Pydantic models cho Auth
│       │   └── todo.py                          # Pydantic models cho Todo
│       └── services/
│           ├── todo_service.py                  # Business logic Todo (Firestore CRUD)
│           └── chat_service.py                  # Business logic Chat (Firestore lưu lịch sử)
│
└── Frontend-ReactJS-01/                         # ── FRONTEND ──
    ├── .env                                     # Biến môi trường thực tế (không push lên Git)
    ├── .env.example                             # File mẫu biến môi trường
    ├── index.html                               # HTML entry point
    ├── package.json                             # Dependencies & scripts
    ├── vite.config.js                           # Cấu hình Vite + TailwindCSS
    └── src/
        ├── main.jsx                             # React entry point + React Router config
        ├── App.jsx                              # Layout chính (Header, Footer, Chat Bubble)
        ├── components/
        │   ├── todo.jsx                         # Container component quản lý state Todo
        │   ├── todoAddNew.jsx                   # Form thêm Todo mới
        │   ├── todoShow.jsx                     # Hiển thị danh sách Todo (inline edit)
        │   ├── layouts/
        │   │   ├── header.jsx                   # Header navigation + user info
        │   │   └── footer.jsx                   # Footer
        │   └── chat/
        │       └── AIChatBubble.jsx             # Bong bóng chat AI (floating widget)
        ├── pages/
        │   ├── login.jsx                        # Trang đăng nhập (Email + Google OAuth)
        │   ├── register.jsx                     # Trang đăng ký
        │   ├── error.jsx                        # Trang 404
        │   └── products.jsx                     # Trang sản phẩm (placeholder)
        ├── services/
        │   ├── firebase.js                      # Khởi tạo Firebase Client SDK
        │   ├── authService.js                   # Logic đăng nhập/đăng ký/logout
        │   ├── api.js                           # Axios instance cấu hình base URL
        │   └── todoApi.js                       # Các hàm gọi API Todo
        ├── middleware/
        │   └── axios.middleware.js              # Interceptor tự động gắn JWT Token
        └── styles/
            ├── reset.css                        # CSS Reset
            ├── auth.css                         # Style trang Login/Register
            ├── todo.css                         # Style trang Todo (glassmorphism)
            ├── chat.css                         # Style bong bóng Chat AI
            └── header.css                       # Style header
```

---

## ⚙️ Hướng dẫn cài đặt Environment

### Yêu cầu hệ thống

| Phần mềm | Phiên bản tối thiểu |
|-----------|---------------------|
| **Node.js** | `18.x` trở lên |
| **Python** | `3.10` trở lên |
| **npm** | `9.x` trở lên |
| **pip** | Phiên bản mới nhất |

### Bước 1: Clone dự án

```bash
git clone https://github.com/DungLe939/LAB2_API_FIREBASE.git
cd LAB2_API_FIREBASE
```

### Bước 2: Thiết lập Firebase

1. Truy cập [Firebase Console](https://console.firebase.google.com/) → Tạo project mới (hoặc dùng project có sẵn).
2. Bật **Authentication** → Enable phương thức **Email/Password** và **Google**.
3. Tạo **Cloud Firestore** database (chọn Production mode).
4. Vào **Project Settings → General** → Lấy `Web API Key`.
5. Vào **Project Settings → Service Accounts** → Nhấn **Generate New Private Key** → Lưu file JSON vào `Backend-FastAPI-01/serviceAccountKey.json`.

### Bước 3: Lấy API Key DeepSeek (cho tính năng AI Chat)

1. Truy cập [DeepSeek Platform](https://platform.deepseek.com/) → Đăng ký tài khoản.
2. Vào mục **API Keys** → Tạo key mới → Copy lại.

### Bước 4: Cấu hình biến môi trường

#### Backend (`Backend-FastAPI-01/.env`)

Tạo file `.env` từ file mẫu:

```bash
cd Backend-FastAPI-01
cp .env.example .env
```

Mở file `.env` và điền các giá trị:

```env
# Firebase Web API key (lấy từ Project Settings → General)
FIREBASE_WEB_API_KEY=your_firebase_web_api_key

# Đường dẫn đến file Service Account JSON
FIREBASE_ADMIN_CREDENTIALS=serviceAccountKey.json

# Allowed frontend origins
CORS_ORIGINS=http://localhost:5173

# DeepSeek API Key
DEEPSEEK_API_KEY=your_deepseek_api_key
```

#### Frontend (`Frontend-ReactJS-01/.env`)

Tạo file `.env` từ file mẫu:

```bash
cd Frontend-ReactJS-01
cp .env.example .env
```

Mở file `.env` và điền các giá trị (lấy từ Firebase Console → Project Settings → General → Your apps → Web app):

```env
VITE_BACKEND_URL=http://localhost:8000
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
```

---

## 🚀 Hướng dẫn chạy Backend

### Bước 1: Cài đặt thư viện Python

```bash
cd Backend-FastAPI-01
pip install -r ../requirements.txt
```

> **Lưu ý:** File `requirements.txt` nằm ở thư mục gốc của dự án.

### Bước 2: Khởi động server

```bash
uvicorn app.main:app --reload
```

> 🌐 Server chạy tại: `http://localhost:8000`
>
> 📄 Swagger UI (API docs): `http://localhost:8000/docs`

### Kiểm tra nhanh

Mở trình duyệt hoặc dùng `curl`:

```bash
# Kiểm tra server đã chạy
curl http://localhost:8000/

# Response:
# {"message": "Welcome to TodoFlow API", "version": "1.0.0", "status": "running"}

# Kiểm tra health
curl http://localhost:8000/health

# Response:
# {"status": "ok"}
```

---

## 🚀 Hướng dẫn chạy Frontend

### Bước 1: Cài đặt dependencies

```bash
cd Frontend-ReactJS-01
npm install
```

### Bước 2: Khởi động dev server

```bash
npm run dev
```

> 🌐 Ứng dụng chạy tại: `http://localhost:5173`

### Các lệnh khác

| Lệnh | Mô tả |
|-------|--------|
| `npm run dev` | Chạy development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Xem trước bản production |
| `npm run lint` | Kiểm tra lỗi code với ESLint |

---

## 🔐 Luồng xác thực (Authentication Flow)

```
1. User nhập email/password hoặc chọn Google Sign-In
      ↓
2. Firebase Auth xác thực → Trả về JWT ID Token
      ↓
3. Frontend lưu Token vào localStorage
      ↓
4. Mỗi request API → Axios Interceptor tự động gắn Header:
   Authorization: Bearer <id_token>
      ↓
5. Backend verify Token bằng Firebase Admin SDK
      ↓
6. Trả về dữ liệu thuộc về UID của user đó
```

---

## 💬 Luồng AI Chat

```
1. User gõ tin nhắn trong bong bóng chat
      ↓
2. Frontend gửi POST /api/chat { message: "..." }
      ↓
3. Backend lưu tin nhắn user vào Firestore
      ↓
4. Backend gọi DeepSeek API (kèm lịch sử hội thoại làm context)
      ↓
5. Nhận phản hồi AI → Lưu vào Firestore
      ↓
6. Trả response về Frontend → Hiển thị trong chat window
```

---

## 📋 Cấu trúc Firestore Database

```
Firestore
└── users/
    └── {uid}/
        ├── todos/                    # Collection: Công việc
        │   └── {todo_id}/
        │       ├── name: string
        │       ├── done: boolean
        │       ├── createdAt: timestamp
        │       └── updatedAt: timestamp
        │
        └── chat_history/             # Collection: Lịch sử chat
            └── {message_id}/
                ├── role: "user" | "ai"
                ├── content: string
                └── timestamp: timestamp
```

---

## 🎬 Video Demo

> 📹 **Link video demo:** `https://drive.google.com/drive/folders/1uhN9zN65hQXyfGDI2FNbmCv0yHuc9Yxj?usp=sharing`

---

## 📎 Liên kết tham khảo

- 🔥 **Firebase Console:** [console.firebase.google.com](https://console.firebase.google.com/)
- ⚡ **FastAPI Documentation:** [fastapi.tiangolo.com](https://fastapi.tiangolo.com/)
- ⚛️ **React Documentation:** [react.dev](https://react.dev/)
- 🤖 **DeepSeek API:** [platform.deepseek.com](https://platform.deepseek.com/)
- 🎨 **TailwindCSS:** [tailwindcss.com](https://tailwindcss.com/)
- 🐜 **Ant Design:** [ant.design](https://ant.design/)
