import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import axios from "axios";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { UserContextProvider } from "../src/context/userContext";
import { AnimatePresence } from "framer-motion";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Details = lazy(() => import("./pages/Details"));
const Cart = lazy(() => import("./pages/Cart"));
const Contact = lazy(() => import("./pages/Contact"));
const Wishlist = lazy(() => import("./pages/Wishlist"));
const About = lazy(() => import("./pages/About"));

axios.defaults.withCredentials = true;

function PageLoader() {
  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center pt-20">
      <div className="text-center">
        <h1 className="text-6xl font-serif text-gold-500 mb-4">404</h1>
        <p className="text-cream-300/60 text-lg">Page not found</p>
        <button
          onClick={() => window.location.href = '/'}
          className="btn-gold mt-6 px-6 py-2"
        >
          Go Home
        </button>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <Suspense fallback={<PageLoader />}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={<Home />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/details' element={<Details />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/about' element={<About />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
}

function App() {
  return (
    <>
      <UserContextProvider>
        <Navbar />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 2000,
            style: {
              background: '#1A1A1D',
              color: '#FDF8E8',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: {
              iconTheme: {
                primary: '#D4AF37',
                secondary: '#0A0A0B',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#0A0A0B',
              },
            },
          }}
        />
        <AnimatedRoutes />
        <Footer />
      </UserContextProvider>
    </>
  );
}

export default App;
