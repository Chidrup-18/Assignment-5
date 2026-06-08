# 🍛 FoodExpress — MERN Stack Application

**Assignment 5: Full-Stack MERN App (Structured Enquiry)**
> End-to-end CRUD application with user authentication, role-based access, and full menu/order management.

---

## 📁 Project Structure

```
foodexpress/
├── backend/
│   ├── models/
│   │   ├── User.js        # User schema (customer / admin)
│   │   ├── Menu.js        # Menu item schema
│   │   └── Order.js       # Order schema
│   ├── routes/
│   │   ├── auth.js        # POST /api/auth/register, /api/auth/login
│   │   ├── menu.js        # GET/POST/PUT/DELETE /api/menu
│   │   └── orders.js      # POST/GET /api/orders
│   ├── middleware/
│   │   └── auth.js        # JWT auth + admin guard
│   ├── server.js          # Express app entry
│   ├── seed.js            # DB seed script
│   └── .env               # Environment variables
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.js   # JWT auth state
        │   └── CartContext.js   # Shopping cart state
        ├── components/
        │   └── Navbar.js
        ├── pages/
        │   ├── Home.js          # Landing page
        │   ├── Login.js         # Customer/Admin login
        │   ├── Register.js      # Registration with role selection
        │   ├── Menu.js          # Customer menu view + add to cart
        │   ├── Cart.js          # Cart + place order
        │   ├── Orders.js        # Customer order history
        │   ├── AdminMenu.js     # Admin: Add/Edit/Delete menu
        │   └── AdminOrders.js   # Admin: View/update all orders
        ├── App.js               # Routes + protected routes
        └── index.css            # Global styles
```

---

## ⚙️ Setup & Running

### Prerequisites
- Node.js v18+
- MongoDB running locally on port 27017

### 1. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment

The `backend/.env` file is pre-configured for local dev:
```
MONGO_URI=mongodb://localhost:27017/expresseats
JWT_SECRET=expresseats_super_secret_key_2024
PORT=5000
```

### 3. Seed the database

```bash
cd backend
node seed.js
```

This creates:
| Role     | Email               | Password    |
|----------|---------------------|-------------|
| Admin    | admin@food.com      | admin123    |
| Customer | customer@food.com   | customer123 |

...plus 12 menu items across all categories.

### 4. Run the app

Open **two terminals**:

```bash
# Terminal 1 — Backend (port 5000)
cd backend
npm start

# Terminal 2 — Frontend (port 3000)
cd frontend
npm start
```

Visit: **http://localhost:3000**

---

## 🔑 Features

### Authentication
- JWT-based login/register
- Role selection (customer / admin) at register
- Protected routes on both frontend and backend
- Token stored in localStorage, sent as `Authorization: Bearer <token>`

### Admin
| Feature | Route | Method |
|---|---|---|
| View all menu items | GET /api/menu | Public |
| Add menu item | POST /api/menu | Admin JWT |
| Edit menu item | PUT /api/menu/:id | Admin JWT |
| Delete menu item | DELETE /api/menu/:id | Admin JWT |
| View all orders | GET /api/orders/all | Admin JWT |
| Update order status | PUT /api/orders/:id/status | Admin JWT |

### Customer
| Feature | Route | Method |
|---|---|---|
| Register | POST /api/auth/register | Public |
| Login | POST /api/auth/login | Public |
| Browse menu | GET /api/menu | Public |
| Filter by category | Client-side | — |
| Add to cart | Client-side state | — |
| Place order | POST /api/orders | Customer JWT |
| View my orders | GET /api/orders/my | Customer JWT |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT (jsonwebtoken), bcryptjs |
| State | React Context API (Auth + Cart) |
| Styling | Custom CSS (CSS variables, Google Fonts) |

---

## 🎨 Design Choices

- **Dark theme** with warm amber accent (`#e8a020`) for a premium food brand feel
- **Playfair Display** (serif headings) + **DM Sans** (body) for editorial elegance
- Minimal but intentional — no component libraries, pure CSS
- Responsive grid layouts for menu cards
- Role-based navbar — admin sees Manage Menu & Orders; customers see Cart & My Orders

---

## 💡 Challenges & Reflections

**Frontend–Backend Integration:**
- Used React's `proxy` field in `package.json` to forward API calls from port 3000 → 5000 in development
- Axios default headers set on login/register for all subsequent authenticated requests

**Real-world full-stack experience:**
- Implemented JWT middleware that rejects expired/invalid tokens with 401
- Admin guard middleware separately rejects non-admin users with 403
- Cart state lives in React Context (client-side only); order is persisted to MongoDB on checkout
- Seed script ensures consistent demo data for testing both roles
