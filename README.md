# ☕ CafeWeb Builder

> A no-code website generator for cafes, snack shops, sweet shops, and small restaurants in India.

Build a professional website in minutes — no coding needed.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Cloudinary account (free tier works)

---

## 📁 Project Structure

```
cafeweb-builder/
├── backend/          # Node.js + Express API
│   ├── config/       # DB & Cloudinary setup
│   ├── controllers/  # Business logic
│   ├── middleware/   # JWT auth
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   └── server.js
└── frontend/         # React app
    └── src/
        ├── components/
        │   ├── auth/
        │   ├── dashboard/    # Dashboard tabs
        │   └── site/
        ├── context/          # Auth context
        ├── pages/            # Routes
        └── utils/            # API helpers
```

---

## ⚙️ Setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, Cloudinary credentials
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env if needed (defaults work for local dev)
npm start
```

---

## 🔑 Environment Variables

### Backend `.env`
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cafeweb-builder
JWT_SECRET=your_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:3000
```

### Frontend `.env`
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register` | Create account | - |
| POST | `/api/auth/login` | Login | - |
| GET | `/api/auth/me` | Get current user | ✅ |
| GET | `/api/business` | Get business data | ✅ |
| PUT | `/api/business` | Update business | ✅ |
| PATCH | `/api/business/publish` | Toggle publish | ✅ |
| GET | `/api/menu` | Get menu items | ✅ |
| POST | `/api/menu` | Add menu item | ✅ |
| PUT | `/api/menu/:id` | Update item | ✅ |
| DELETE | `/api/menu/:id` | Delete item | ✅ |
| GET | `/api/site/:username` | Public site data | - |
| POST | `/api/upload/image` | Upload image | ✅ |

---

## ✨ Features

- **Authentication** — JWT-based signup/login
- **Dashboard** — Tabbed interface for managing:
  - Business info & brand color
  - Menu with categories
  - Photo gallery (hero + shop images)
  - Contact, address, opening hours
  - Publish/unpublish toggle
- **Generated Site** at `/site/:username` with:
  - Hero section with background image
  - Photo gallery with lightbox
  - Categorized menu with veg/non-veg indicators
  - Google Maps embed
  - WhatsApp contact button
  - Opening hours
  - Mobile-responsive design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS, React Router v6 |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT (jsonwebtoken + bcryptjs) |
| File Storage | Cloudinary |
| UI Fonts | Playfair Display + DM Sans |

---

## 📱 Generated Site URL

After publishing: `http://yourdomain.com/site/{username}`

---

## 🎨 Design Choices

- **Warm amber/coffee palette** — perfect for food businesses
- **Playfair Display** for headings — elegant, traditional serif
- **DM Sans** for body — clean and readable
- **Mobile-first** layout — most Indian customers browse on phones

---

Made with ❤️ for Indian food businesses
