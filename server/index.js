const express = require("express");
const dotenv = require("dotenv").config();
const { mongoose } = require("mongoose");
const cookieParser = require("cookie-parser");
const session = require('express-session');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

app.use(cors({
  credentials: true,
  origin: process.env.DOMAIN
}));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: process.env.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax'
  }
}));

app.use("/api", require("./routes/authRoutes"));
app.use("/api/book", require("./routes/bookRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/about", require("./routes/MessageRoutes"));
app.use("/api/wishlist", require("./routes/wishlistRoutes"));

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Error]:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 8000;

// Database Connection and server startup
mongoose
  .connect(process.env.MONGO_URL, {
    dbName: process.env.MONGO_DB_NAME,
  })
  .then(() => console.log("[Database] : Connected"))
  .catch((err) => console.log("[Database]: Not Connected: ", err))
  .then(() => {
    app.listen(PORT, () => console.log(`[Server]: Running on port ${PORT}`));
  });
