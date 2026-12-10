import {
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import productCategories from "../data/productCategories";

const socialLinks = [
  { label: "WhatsApp", href: "https://wa.me/919654967304" },
  { label: "Instagram" },
  { label: "Facebook" },
  { label: "YouTube" },
];

const whatsAppNumbers = [
  { label: "+91 96549 67304", href: "https://wa.me/919654967304" },
  { label: "+91 82853 33639", href: "https://wa.me/918285333639" },
];

const pages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const currentYear = new Date().getFullYear();

function SocialIcon({ label }) {
  if (label === "WhatsApp") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="#25D366"
          d="M12.04 2a9.9 9.9 0 0 0-8.48 15.02L2.26 22l5.13-1.34A9.93 9.93 0 1 0 12.04 2Z"
        />
        <path
          fill="#fff"
          d="M17.16 14.42c-.28-.14-1.63-.8-1.88-.89-.25-.09-.43-.14-.61.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.6.07-.27-.14-1.15-.43-2.19-1.36-.81-.72-1.36-1.6-1.52-1.87-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.83-2.02-.22-.53-.44-.46-.61-.47h-.52c-.18 0-.47.07-.72.34-.25.27-.94.92-.94 2.25 0 1.32.96 2.6 1.1 2.78.13.18 1.89 2.9 4.61 4.06.64.28 1.15.45 1.55.57.65.21 1.24.18 1.71.11.52-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.29-.07-.11-.25-.18-.52-.32Z"
        />
      </svg>
    );
  }

  if (label === "Instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="#C13584"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="#C13584" stroke="none" />
      </svg>
    );
  }

  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="#1877F2"
          d="M13.25 21v-8h2.69l.4-3.12h-3.09V7.89c0-.9.25-1.51 1.55-1.51h1.65V3.59c-.29-.04-1.3-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.27v2.15H7.05V13h2.78v8h3.42Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0033" />
      <path d="m10 9 5 3-5 3V9Z" fill="#fff" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0C2745] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 md:py-12 lg:px-12">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1.25fr_1fr] lg:gap-10">
          <div>
            <div className="max-w-[280px] overflow-hidden rounded-lg bg-[#06132E] shadow-sm">
              <img
                src="/images/footer-logo.png"
                alt="AF Creation Corporate Solutions"
                className="block h-auto w-full object-contain"
              />
            </div>
            <p className="mt-4 max-w-[290px] text-[15px] font-medium leading-6 text-white/80">
              Your partner for thoughtful corporate merchandise and branded
              experiences.
            </p>
          </div>

          <nav aria-label="Website pages">
            <h2 className="text-[15px] font-semibold tracking-wide text-white">
              Pages
            </h2>
            <ul className="mt-3 space-y-2.5">
              {pages.map((page) => (
                <li key={page.href}>
                  <a
                    href={page.href}
                    className="text-[15px] font-medium text-white/80 transition-colors hover:text-[#56D1C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
                  >
                    {page.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore products">
            <h2 className="text-[15px] font-semibold tracking-wide text-white">
              Explore
            </h2>
            <ul className="mt-3 space-y-2.5">
              {productCategories.map((category) => (
                <li key={category.slug}>
                  <a
                    href={`/products/${category.slug}`}
                    className="text-[15px] font-medium text-white/80 transition-colors hover:text-[#56D1C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[15px] font-semibold tracking-wide text-white">
              Visit Us
            </h2>
            <a
              href="https://www.google.com/maps/search/?api=1&query=C-55%2C%20Lajpat%20Nagar%20Part%201%2C%20Birbal%20Road%2C%20New%20Delhi%20110024"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-start gap-2.5 text-[15px] font-medium leading-6 text-white/80 transition-colors hover:text-[#56D1C8]"
            >
              <MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" />
              <span>C-55, Lajpat Nagar Part 1, Birbal Road, New Delhi 110024</span>
            </a>
            <div className="mt-4 space-y-2.5 text-sm font-medium text-white/80">
              <a
                href="mailto:info@afcreation.co.in"
                className="flex items-start gap-2.5 transition-colors hover:text-[#56D1C8]"
              >
                <Mail size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>info@afcreation.co.in</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MessageCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p>Phone / WhatsApp:</p>
                  <p className="mt-1 leading-6">
                    {whatsAppNumbers.map((number, index) => (
                      <span key={number.href}>
                        {index > 0 && ", "}
                        <a
                          href={number.href}
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-[#56D1C8]"
                        >
                          {number.label}
                        </a>
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
            <a
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#56D1C8] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
            >
              Get in touch <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <p className="mt-5 text-sm font-semibold text-white/80">Follow us</p>
            <div
              className="mt-2 flex items-center gap-2"
              role="group"
              aria-label="Social media links"
            >
              {socialLinks.map(({ label, href }) => {
                const content = (
                  <>
                    <SocialIcon label={label} />
                    <span className="sr-only">
                      {href ? label : `${label} profile link not added yet`}
                    </span>
                  </>
                );
                const className =
                  "flex h-10 w-10 items-center justify-center rounded-full bg-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#56D1C8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]";

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <span
                    key={label}
                    aria-label={`${label} profile link not added yet`}
                    aria-disabled="true"
                    title={`${label} profile link not added yet`}
                    className={`${className} cursor-not-allowed opacity-60`}
                  >
                    {content}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#071B33]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-4 text-xs font-medium text-white/80 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>© {currentYear} AF Creation Corporate Solutions. All rights reserved.</p>
          <p>Corporate merchandise, made personal.</p>
        </div>
      </div>
    </footer>
  );
}
