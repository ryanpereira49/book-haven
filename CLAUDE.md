# Book Haven

Full-stack bookstore web application with a dark luxury aesthetic (gold/cream on black).

## Tech Stack

### Server (`server/`)
- **Runtime**: Node.js with Express.js
- **Database**: MongoDB via Mongoose
- **Auth**: JWT tokens stored in express-session cookies
- **Other**: bcrypt (password hashing), Redis client (present but not actively wired), cookie-parser
- **Dev**: nodemon

### Client (`client/`)
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS (JIT mode) with custom gold/cream/surface color palette
- **Animation**: Framer Motion, GSAP, React Three Fiber (`@react-three/drei`)
- **Routing**: react-router-dom v6 with animated route transitions
- **HTTP**: Axios with credentials enabled, proxy to backend
- **UI extras**: react-hot-toast, lucide-react icons, react-typed

## Architecture

### Backend (`server/`)

**Entry point**: `server/index.js` — Express app with middleware setup and MongoDB connection.

**Routes** (`server/routes/`):
- `authRoutes.js` — `/api/` prefix: register, login, logout, profile
- `bookRoutes.js` — `/api/book/` prefix: list books, get details, recommendations
- `cartRoutes.js` — `/api/cart/` prefix: fetch/add/remove/increment/decrement cart items
- `MessageRoutes.js` — `/api/about/` prefix: contact/message submission
- `wishlistRoutes.js` — `/api/wishlist/` prefix: wishlist CRUD

**Models** (`server/models/`):
- `User.js` — username, email, password (hashed), role, cart (embedded subdoc), wishlist
- `Book.js` — title, author, publisher, overview, ISBN-10/13, page count, price, category, images
- `BookMini.js` — lightweight book model for listings
- `Message.js` — contact form messages

**Controllers** (`server/controllers/`):
- `authControllers.js` — JWT sign/verify, session-based auth, input validation
- `bookControllers.js` — book listing, detail lookup by ISBN, random recommendations by category
- `cartControllers.js` — cart operations on user subdocuments
- `wishlistControllers.js` — wishlist CRUD
- `MessageControllers.js` — message creation

**Helpers** (`server/helper/`):
- `hashing.js` — bcrypt hash/compare
- `validation.js` — username/email/password validation
- `redis-client.js` — Redis client (exists but not actively used in routes)

### Frontend (`client/src/`)

**Entry**: `client/src/main.jsx` → `client/src/App.jsx`

**Pages** (`client/src/pages/`):
- `Home.jsx` — hero section + paginated book grid with cart state
- `Login.jsx` / `Register.jsx` — auth forms
- `Details.jsx` — book detail view with recommendations
- `Cart.jsx` — shopping cart with quantity controls
- `Wishlist.jsx` — saved books
- `Contact.jsx` — contact form
- `About.jsx` — about page

**Components** (`client/src/components/`):
- `Navbar.jsx` — responsive navigation
- `Footer.jsx` — site footer
- `BookElement.jsx` — book card for grid
- `Pagination.jsx` — page controls
- `HeroSection.jsx` — animated hero with 3D elements
- `Book3D.css` — 3D book styling
- `BookCharacter.jsx` — 3D book character component
- `CircularGallery.jsx` — circular gallery (Three.js)
- `PerspectiveCard.jsx` — perspective hover card
- `TextRotate.jsx` — rotating text animation

**Context** (`client/src/context/`):
- `userContext.jsx` — global user state, fetches profile on mount via `/api/profile`

## Key Patterns

- **Auth flow**: Register/login → JWT signed → stored in `req.session.token` → verified on `/api/profile` call
- **Cart**: Embedded in user document (array of `{product: isbn, quantity: number}`), not a separate collection
- **API proxy**: Vite dev server proxies `/api` to `bookhaven.ryanpereira.xyz`
- **Theme**: Dark surface palette (#0A0A0B–#2E2E33) with gold accents (#D4AF37) and cream text (#FDF8E8)

## Commands

```bash
# Server
cd server
npm install
npm run dev      # nodemon on port 8000

# Client
cd client
npm install
npm run dev      # Vite dev server on port 5173
npm run build    # production build
```

## Environment Variables (server)

Expected in `server/.env`:
- `MONGO_URL` — MongoDB connection string
- `MONGO_DB_NAME` — database name
- `JWT_SECRET` — JWT signing secret
- `SESSION_SECRET` — express-session secret
- `port` — server port (default: 8000)
