import { ArrowRight, Check, Eye, Target } from "lucide-react";
import {
  MotionConfig,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import productCategories from "../data/productCategories";

const reasonsToChoose = [
  "Multiple product categories under one roof",
  "Customized branding solutions",
  "Partner-based manufacturing network",
  "Competitive sourcing",
  "Personalized business support",
  "Order coordination and delivery assistance",
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [5, -5]),
    { stiffness: 180, damping: 24 },
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-5, 5]),
    { stiffness: 180, damping: 24 },
  );

  const handleProductCardPointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetProductCardTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <MotionConfig reducedMotion="user">
      <>
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#F3F8FA] text-[#102D4F]"
      >
        <img
          src="/images/banner.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-top lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#079E96]/30 via-[#079E96]/18 to-[#079E96]/0 lg:block"
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-40 z-0 h-[520px] w-[520px] rounded-full border border-[#0C2745]/5"
          animate={{ scale: [1, 1.05, 1], opacity: [0.55, 0.25, 0.55] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 z-0 h-[360px] w-[360px] rounded-full border border-[#079E96]/15"
          animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <p className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              <motion.span
                className="h-2 w-2 rounded-full bg-[#079E96]"
                animate={{ scale: [1, 1.45, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              AF Creation
            </p>
            <h1 className="max-w-[720px] text-4xl font-semibold leading-[1.12] tracking-tight text-[#102D4F] sm:text-5xl lg:text-6xl">
              Your Brand.
              <motion.span
                className="block text-[#078F88]"
                animate={{ color: ["#078F88", "#62D4CC", "#078F88"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                Our Creation.
              </motion.span>
            </h1>
            <p className="mt-5 text-lg font-medium text-[#102D4F] sm:text-xl">
              Your Partner in Corporate Merchandise.
            </p>
            <p className="mt-5 max-w-[650px] text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              AF Creation is a corporate merchandise, promotional products and
              gifting sourcing partner helping businesses find the right
              products to represent their brands.
            </p>
            <p className="mt-4 max-w-[650px] text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              We work with a network of manufacturing and supply partners to
              source, customize and deliver merchandise according to your
              business requirements.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.a
                href="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Request a Quote
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={17} />
                </motion.span>
              </motion.a>
              <motion.a
                href="/about#products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0C2745]/30 px-6 text-sm font-semibold text-[#0C2745] transition-colors hover:border-[#0C2745] hover:bg-[#0C2745]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Products
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={17} />
                </motion.span>
              </motion.a>
            </div>
          </motion.div>

          <div className="relative">
            <motion.div
              id="products"
              className="rounded-3xl border border-white/50 bg-white p-6 text-[#102D4F] shadow-[0_24px_70px_rgba(0,0,0,0.2)] sm:p-8"
              initial={{ opacity: 0, x: 28, y: 0 }}
              animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.65, delay: 0.16 },
                x: { duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 4.5, delay: 0.8, repeat: Infinity, ease: "easeInOut" },
              }}
              onPointerMove={handleProductCardPointerMove}
              onPointerLeave={resetProductCardTilt}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 1100 }
              }
            >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#078F88]">
              What we source
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Our product categories
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {productCategories.map((category, index) => (
                <motion.li
                  key={category.slug}
                  className="rounded-xl bg-[#F3F8FA] text-sm font-medium leading-5 text-[#344A63]"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.35 + index * 0.06 }}
                  whileHover={{ y: -3 }}
                >
                  <Link
                    to={`/products/${category.slug}`}
                    className="flex min-h-[58px] items-center gap-3 rounded-xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D9F3F0] text-[#078F88]">
                      <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {category.title}
                  </Link>
                </motion.li>
              ))}
            </ul>
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="absolute -right-2 top-4 z-20 hidden items-center gap-2 rounded-full border border-[#E3EBF0] bg-white px-4 py-2.5 text-sm font-semibold text-[#102D4F] shadow-lg sm:flex"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 0.8 },
                y: { duration: 3.2, delay: 1, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <span className="h-2 w-2 rounded-full bg-[#079E96]" />
              Made for your brand
            </motion.div>

            <motion.div
              aria-hidden="true"
              className="absolute -bottom-4 left-6 z-20 hidden items-center gap-2 rounded-full bg-[#079E96] px-4 py-2.5 text-sm font-semibold text-white shadow-lg sm:flex"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: [0, 7, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 1 },
                x: { duration: 3.8, delay: 1.2, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <Check size={15} strokeWidth={2.5} />
              Reliable sourcing
            </motion.div>
          </div>
        </div>
        <img
          src="/images/banner.png"
          alt="AF Creation corporate apparel, gifting and branded merchandise"
          className="block h-auto w-full lg:hidden"
        />
      </section>

      <section id="about" className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div
            className="max-w-[800px]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#102D4F] sm:text-4xl">
              Making Corporate Branding Easier
            </h2>
            <p className="mt-6 text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              AF Creation is a B2B sourcing and supply company focused on
              corporate merchandise, promotional products and customized
              gifting solutions.
            </p>
            <p className="mt-4 text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              We understand that businesses need reliable products, consistent
              quality and competitive pricing when ordering merchandise.
            </p>
            <p className="mt-4 text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              Our approach is simple: understand your requirement, identify
              suitable products and coordinate with our manufacturing and
              supply partners to fulfil your order.
            </p>
          </motion.div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <motion.article
              className="rounded-2xl border border-[#E3EBF0] bg-[#F8FAFC] p-6 sm:p-8"
              initial={{ opacity: 0, y: 22 }}
              animate={{
                opacity: 1,
                y: [0, -7, 0],
                boxShadow: [
                  "0 2px 8px rgba(16,45,79,0.04)",
                  "0 14px 28px rgba(16,45,79,0.12)",
                  "0 2px 8px rgba(16,45,79,0.04)",
                ],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.85 },
                y: { duration: 4.2, delay: 0.85, repeat: Infinity, ease: "easeInOut" },
                boxShadow: { duration: 4.2, delay: 0.85, repeat: Infinity, ease: "easeInOut" },
              }}
              whileHover={{ y: -4 }}
            >
              <motion.span
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9F3F0] text-[#078F88]"
                animate={{ scale: [1, 1.12, 1], rotate: [0, 4, -4, 0] }}
                transition={{ duration: 2.8, delay: 0.9, repeat: Infinity, ease: "easeInOut" }}
              >
                <Target size={22} aria-hidden="true" />
              </motion.span>
              <h3 className="mt-5 text-xl font-semibold text-[#102D4F]">
                Our Mission
              </h3>
              <p className="mt-3 text-base leading-7 text-[#52647A]">
                To make corporate merchandise sourcing simple, reliable and
                accessible for businesses.
              </p>
            </motion.article>

            <motion.article
              className="rounded-2xl border border-[#E3EBF0] bg-[#F8FAFC] p-6 sm:p-8"
              initial={{ opacity: 0, y: 22 }}
              animate={{
                opacity: 1,
                y: [0, -7, 0],
                boxShadow: [
                  "0 2px 8px rgba(16,45,79,0.04)",
                  "0 14px 28px rgba(16,45,79,0.12)",
                  "0 2px 8px rgba(16,45,79,0.04)",
                ],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 1 },
                y: { duration: 4.6, delay: 1, repeat: Infinity, ease: "easeInOut" },
                boxShadow: { duration: 4.6, delay: 1, repeat: Infinity, ease: "easeInOut" },
              }}
              whileHover={{ y: -4 }}
            >
              <motion.span
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D9F3F0] text-[#078F88]"
                animate={{ scale: [1, 1.12, 1], rotate: [0, -4, 4, 0] }}
                transition={{ duration: 2.8, delay: 1.15, repeat: Infinity, ease: "easeInOut" }}
              >
                <Eye size={22} aria-hidden="true" />
              </motion.span>
              <h3 className="mt-5 text-xl font-semibold text-[#102D4F]">
                Our Vision
              </h3>
              <p className="mt-3 text-base leading-7 text-[#52647A]">
                To become a trusted corporate merchandise sourcing and supply
                partner for businesses across India.
              </p>
            </motion.article>
          </div>
        </div>
      </section>

      <section id="why-us" className="bg-[#F1F8F8]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div
            className="mx-auto max-w-[680px] text-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              Why Us
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Why Choose AF Creation?
            </h2>
          </motion.div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasonsToChoose.map((reason, index) => (
              <motion.li
                key={reason}
                className="flex min-h-[88px] items-center gap-4 rounded-2xl border border-[#E1ECEC] bg-white p-5 text-base font-medium text-[#344A63] shadow-sm"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 1.2 + index * 0.07 }}
                whileHover={{ y: -3 }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D9F3F0] text-[#078F88]">
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {reason}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
      </>
    </MotionConfig>
  );
}
