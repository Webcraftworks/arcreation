
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import productCategories from "../data/productCategories";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const { pathname, hash } = useLocation();

  const isHomeActive = pathname === "/";
  const isProductsActive =
    pathname.startsWith("/products") ||
    (pathname === "/about" && hash === "#products");
  const isWhyActive = pathname === "/about" && hash === "#why-us";
  const isAboutActive =
    pathname === "/about" && !isProductsActive && !isWhyActive;
  const isContactActive = pathname === "/contact";

  const navClass = (isActive) =>
    `inline-flex min-h-10 items-center justify-center whitespace-nowrap rounded-full border px-3 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 ${
      isActive
        ? "border-[#BFEAE6] bg-[#E8F7F5] text-[#087F79]"
        : "border-transparent text-[#102D4F] hover:bg-[#F1F8F8] hover:text-[#079E96]"
    }`;

  const mobileNavClass = (isActive) =>
    `flex min-h-[52px] items-center rounded-xl px-4 text-[16px] font-semibold transition-colors ${
      isActive
        ? "my-1 border border-[#BFEAE6] bg-[#E8F7F5] text-[#087F79]"
        : "border-b border-gray-100 text-[#102D4F] hover:bg-[#F1F8F8]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-[0_1px_12px_rgba(16,45,79,0.06)]">
      <div className="mx-auto flex h-[72px] w-full items-center justify-between px-5 md:h-[90px] md:px-10 xl:px-12">

        {/* LOGO */}
        <Link to="/" className="flex shrink-0 items-center">
          <img
            src="/images/header-logo.jpg"
            alt="AF Creation Corporate Solutions"
            className="block h-[58px] w-[210px] max-w-[55vw] object-contain object-left md:h-auto md:w-[240px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-2">

          <Link
            to="/"
            className={navClass(isHomeActive)}
            aria-current={isHomeActive ? "page" : undefined}
          >
            Home
          </Link>

          {/* PRODUCTS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setDesktopDropdownOpen(true)}
            onMouseLeave={() => setDesktopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setDesktopDropdownOpen(!desktopDropdownOpen)}
              aria-expanded={desktopDropdownOpen}
              aria-current={isProductsActive ? "page" : undefined}
              className={`${navClass(isProductsActive)} gap-1.5`}
            >
              Products
              <ChevronDown
                size={15}
                className={`transition-transform ${
                  desktopDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {desktopDropdownOpen && (
              <div className="absolute left-0 top-full z-50 w-[245px] pt-4">
                <div className="overflow-hidden rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
                  {productCategories.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/products/${product.slug}`}
                      onClick={() => setDesktopDropdownOpen(false)}
                      className="block px-4 py-2.5 text-sm text-[#102D4F] transition-colors hover:bg-[#EFF9F8] hover:text-[#079E96]"
                    >
                      {product.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={navClass(isAboutActive)}
            aria-current={isAboutActive ? "page" : undefined}
          >
            About Us
          </Link>

          <Link
            to="/about#why-us"
            className={navClass(isWhyActive)}
            aria-current={isWhyActive ? "page" : undefined}
          >
            Why AF Creation
          </Link>

          <Link
            to="/contact"
            className={navClass(isContactActive)}
            aria-current={isContactActive ? "page" : undefined}
          >
            Contact
          </Link>

          {/* QUOTE BUTTON */}
          <Link
            to="/contact"
            aria-current={isContactActive ? "page" : undefined}
            className={`inline-flex h-[46px] min-w-[150px] items-center justify-center whitespace-nowrap rounded-full px-6 text-[14px] font-semibold text-white transition-all duration-300 ${
              isContactActive
                ? "bg-[#087F79] ring-2 ring-[#BFEAE6] ring-offset-2"
                : "bg-[#079E96] hover:bg-[#087F79]"
            }`}
          >
            Request a Quote
          </Link>

        </nav>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setMobileDropdownOpen(false);
          }}
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-[#102D4F] transition-colors hover:bg-[#F1F8F8] lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="absolute left-0 top-full max-h-[calc(100vh-72px)] w-full overflow-y-auto border-t border-gray-100 bg-white px-0 pb-6 pt-2 shadow-[0_18px_30px_rgba(16,45,79,0.12)] lg:hidden">
          <nav className="mx-auto flex w-full max-w-[420px] flex-col px-5 text-base">

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={mobileNavClass(isHomeActive)}
              aria-current={isHomeActive ? "page" : undefined}
            >
              Home
            </Link>

            <div className="border-b border-gray-100 py-2">
              <button
                type="button"
                onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                aria-expanded={mobileDropdownOpen}
                aria-current={isProductsActive ? "page" : undefined}
                className={`${mobileNavClass(isProductsActive)} w-full justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2`}
              >
                Products
                <ChevronDown
                  size={17}
                  className={`transition-transform ${mobileDropdownOpen ? "rotate-180" : ""}`}
                />
              </button>

              {mobileDropdownOpen && (
                <div className="mb-2 flex flex-col rounded-lg bg-[#F5FAFA] py-1">
                  {productCategories.map((product) => (
                    <Link
                      key={product.slug}
                      to={`/products/${product.slug}`}
                      onClick={() => {
                        setMobileOpen(false);
                        setMobileDropdownOpen(false);
                      }}
                      className="flex min-h-[44px] items-center px-4 text-[15px] font-medium text-[#102D4F]"
                    >
                      {product.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className={mobileNavClass(isAboutActive)}
              aria-current={isAboutActive ? "page" : undefined}
            >
              About Us
            </Link>

            <Link
              to="/about#why-us"
              onClick={() => setMobileOpen(false)}
              className={mobileNavClass(isWhyActive)}
              aria-current={isWhyActive ? "page" : undefined}
            >
              Why AF Creation
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={mobileNavClass(isContactActive)}
              aria-current={isContactActive ? "page" : undefined}
            >
              Contact
            </Link>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              aria-current={isContactActive ? "page" : undefined}
              className={`mt-5 flex h-12 items-center justify-center rounded-full text-[16px] font-semibold text-white ${
                isContactActive
                  ? "bg-[#087F79] ring-2 ring-[#BFEAE6] ring-offset-2"
                  : "bg-[#079E96]"
              }`}
            >
              Request a Quote
            </Link>

          </nav>
        </div>
      )}
    </header>
  );
}
