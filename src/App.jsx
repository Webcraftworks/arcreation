
import { lazy, Suspense, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductPage from "./pages/ProductPage";
import Products from "./pages/Products";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import { Route, Routes, useLocation } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));

function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <Suspense
              fallback={<main aria-busy="true" className="min-h-[60vh]" />}
            >
              <main>
                <Home />
              </main>
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <main>
              <About />
            </main>
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/products"
          element={
            <main>
              <Products />
            </main>
          }
        />
        <Route
          path="/products/:slug/:productNumber"
          element={
            <main>
              <ProductDetailPage />
            </main>
          }
        />
        <Route
          path="/products/:slug"
          element={
            <main>
              <ProductPage />
            </main>
          }
        />
        <Route
          path="/terms-and-conditions"
          element={
            <main>
              <TermsAndConditions />
            </main>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <main>
              <PrivacyPolicy />
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
