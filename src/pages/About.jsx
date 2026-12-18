import { ArrowRight, Check, Eye, Target } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";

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
  return (
    <MotionConfig reducedMotion="user">
      <>
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#0C2745] text-white lg:bg-[#F3F8FA]"
      >
        <img
          src="/images/banner.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden h-full w-full object-contain object-top lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0C2745]/90 via-[#0C2745]/65 to-transparent lg:block"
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

        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-1 lg:items-center lg:px-12 lg:py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={reveal}
          >
            <h1 className="max-w-[720px] text-4xl font-semibold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(12,39,69,0.35)] sm:text-5xl lg:text-6xl">
              Your Brand.
              <motion.span
                className="block text-white"
              >
                Our Creation.
              </motion.span>
            </h1>
            <p className="mt-5 text-lg font-medium text-white drop-shadow-[0_1px_6px_rgba(12,39,69,0.35)] sm:text-xl">
              Your Partner in Corporate Merchandise.
            </p>
            <p className="mt-5 max-w-[650px] text-base leading-7 text-white/90 drop-shadow-[0_1px_5px_rgba(12,39,69,0.35)] sm:text-lg sm:leading-8">
              AF Creation is a corporate merchandise, promotional products and
              gifting sourcing partner helping businesses find the right
              products to represent their brands.
            </p>
            <p className="mt-4 max-w-[650px] text-base leading-7 text-white/90 drop-shadow-[0_1px_5px_rgba(12,39,69,0.35)] sm:text-lg sm:leading-8">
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
                href="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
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

        </div>
        <img
          src="/images/banner.png"
          alt="AF Creation corporate apparel, gifting and branded merchandise"
          className="hidden"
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
