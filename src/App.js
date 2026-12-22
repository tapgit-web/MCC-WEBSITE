import React, { Suspense, lazy } from 'react';
import './App.css';
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from './components/navbar/Navbar';
import { Home } from './components/pages/Home';
import Footer from './components/pages/Footer';
import ScrollToTop from './components/ScrollToTop';
import { ScrollProgressBar, PageTransition } from './components/animation/MotionPrimitives';
import ErrorBoundary from './components/common/ErrorBoundary';

const AboutUs = lazy(() => import('./components/pages/AboutUs'));
const ContactPage = lazy(() => import('./components/pages/ContactPage'));
const Founder = lazy(() => import('./components/pages/Founder'));
const ProductLists = lazy(() => import('./components/pages/ProductLists'));
const ProductDetails = lazy(() => import('./components/pages/ProductDetails'));

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <PageTransition routeKey={location.pathname}>
      <Suspense fallback={null}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/Aboutus" element={<AboutUs />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/Contact" element={<ContactPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/founder" element={<Founder />} />
          <Route path="/products" element={<ProductLists />} />
          <Route path="/products/:category" element={<ProductLists />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ScrollProgressBar />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="app-shell">
        <Navbar />

        <main id="main-content" className="app-main">
          <ErrorBoundary>
            <AnimatedRoutes />
          </ErrorBoundary>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
