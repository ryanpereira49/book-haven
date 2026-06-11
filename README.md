# Book Haven

A full-stack bookstore web application with a dark luxury aesthetic — gold and cream accents on a deep black surface.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS, Framer Motion, React Three Fiber |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT + express-session, bcrypt |
| Animations | Framer Motion, GSAP, Three.js |

## Features

- **Book Catalog** — browse paginated book listings with responsive grid layout
- **Book Details** — full book info with category-based recommendations
- **User Auth** — register/login with JWT session management
- **Shopping Cart** — add, remove, increment/decrement quantities
- **Wishlist** — save books for later
- **Contact Form** — submit messages
- **3D Visuals** — hero section with interactive Three.js components
- **Page Animations** — smooth route transitions with Framer Motion

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB instance
- Redis (optional, client exists but not actively used)

### Server Setup

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```
MONGO_URL=your_mongodb_connection_string
MONGO_DB_NAME=bookhaven
JWT_SECRET=your_jwt_secret
SESSION_SECRET=your_session_secret
port=8000
```

```bash
npm run dev    # starts on port 8000
```

### Client Setup

```bash
cd client
npm install
npm run dev    # starts on port 5173
```

The Vite dev server proxies `/api` requests to the backend.

## Project Structure

```
book-haven/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components (Navbar, BookElement, HeroSection, etc.)
│   │   ├── pages/          # Route pages (Home, Login, Cart, etc.)
│   │   ├── context/        # React context (userContext)
│   │   ├── App.jsx         # Root component with routing
│   │   └── main.jsx        # Entry point
│   ├── public/             # Static assets
│   └── tailwind.config.js  # Custom theme (gold/cream/surface palette)
├── server/                 # Express backend
│   ├── controllers/        # Route handlers
│   ├── models/             # Mongoose schemas (User, Book, BookMini, Message)
│   ├── routes/             # API route definitions
│   ├── helper/             # Utilities (hashing, validation, redis)
│   └── index.js            # Server entry point
└── CLAUDE.md               # Claude Code project documentation
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Create account |
| POST | `/api/login` | Authenticate user |
| GET | `/api/logout` | Destroy session |
| GET | `/api/profile` | Get current user |
| GET | `/api/book/books` | List all books |
| POST | `/api/book/details` | Get book by ISBN |
| POST | `/api/book/recommendation` | Random books by category |
| POST | `/api/cart/fetch` | Get user's cart |
| POST | `/api/cart/add` | Add item to cart |
| POST | `/api/cart/remove` | Remove item from cart |
| POST | `/api/cart/increment` | Increment quantity |
| POST | `/api/cart/decrement` | Decrement quantity |
| POST | `/api/wishlist/*` | Wishlist operations |
| POST | `/api/about/*` | Contact form submission |
