import { useEffect, useState } from "react";
import {
  animate,
  MotionConfig,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Building2,
  Boxes,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gift,
  PackageCheck,
  Shirt,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import productCategories from "../data/productCategories";

const scrollReveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

function AnimatedCount({ value }) {
  const target = Number(value.replace(/[^\d]/g, ""));
  const count = useMotionValue(0);
  const displayCount = useTransform(count, (current) =>
    Math.round(current).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      count.set(target);
      return undefined;
    }

    const controls = animate(count, target, {
      duration: 1.5,
      ease: "easeOut",
    });

    return () => controls.stop();
  }, [count, target]);

  return (
    <>
      <motion.span>{displayCount}</motion.span>
      {value.endsWith("+") ? "+" : ""}
    </>
  );
}

const services = [
  {
    title: "Corporate Merchandise",
    description:
      "Source useful branded products for employee kits, company events and everyday business needs.",
    icon: Boxes,
    href: "/products/corporate-kits",
    linkText: "Explore corporate kits",
  },
  {
    title: "Promotional Products",
    description:
      "Explore practical merchandise for campaigns, promotions and branded experiences.",
    icon: Sparkles,
    href: "/products/promotional-merchandise",
    linkText: "Explore promotional products",
  },
  {
    title: "Branded Apparel",
    description:
      "Browse shirts, polos, hoodies and tees for teams, uniforms and events.",
    icon: Shirt,
    href: "/products/formal-shirts",
    linkText: "Explore branded apparel",
  },
  {
    title: "Corporate Gifting",
    description:
      "Plan thoughtful kits and gifts for onboarding, team milestones and business occasions.",
    icon: Gift,
    href: "/products/corporate-kits",
    linkText: "Explore gifting options",
  },
];

const trustStats = [
  { value: "100+", label: "Happy Customers", icon: UsersRound },
  { value: "20+", label: "Corporate Clients", icon: Building2 },
  { value: "5,000+", label: "Products Delivered", icon: PackageCheck },
  { value: "6+", label: "Product Categories", icon: Boxes },
];

const processSteps = [
  {
    number: "01",
    title: "Share your requirement",
    description:
      "Tell us about the products, quantity, branding and timeline you have in mind.",
  },
  {
    number: "02",
    title: "Explore suitable options",
    description:
      "We help identify relevant products from our merchandise categories and supply network.",
  },
  {
    number: "03",
    title: "Plan your order",
    description:
      "Discuss customization, quantities and delivery needs with our team before requesting a quote.",
  },
];

const faqs = [
  {
    question: "What products can I source from AF Creation?",
    answer:
      "Our categories include corporate kits, promotional merchandise, caps, formal shirts, hoodies, polo T-shirts and round-neck T-shirts.",
  },
  {
    question: "Can products be customized with our company branding?",
    answer:
      "Branding options can be discussed for your chosen products. Share your logo and requirements with our team so we can talk through suitable options.",
  },
  {
    question: "How do I request a quote?",
    answer:
      "Use the contact form and tell us which products you need, your approximate quantity, budget and preferred timeline. Our team can then review your requirements.",
  },
  {
    question: "Do you handle bulk and corporate orders?",
    answer:
      "We work with businesses on corporate and bulk merchandise orders. Share your quantity and product needs with us to discuss options.",
  },
  {
    question: "How long will my order take?",
    answer:
      "Timing depends on the selected products, customization and order quantity. Share your deadline with us and we can discuss the available options.",
  },
];

const customerReviews = [
  {
    title: "Excellent Quality & Service",
    rating: 5,
    text: "Great service and excellent product quality. The branding on our corporate merchandise looks fantastic. Really happy with the overall experience!",
  },
  {
    title: "Premium T-Shirt Quality",
    rating: 5,
    text: "The T-shirts exceeded our expectations. The fabric is soft, printing is clean, and the finishing is excellent. Our entire team loved them!",
  },
  {
    title: "Customized Hoodies",
    rating: 5,
    text: "We ordered customized hoodies for our corporate event, and the results were amazing. Great fitting, comfortable fabric, and beautiful branding.",
  },
  {
    title: "Professional Corporate Merchandise",
    rating: 5,
    text: "AF Creation made our corporate merchandise requirements easy. The quality, customization and overall coordination were impressive.",
  },
  {
    title: "Timely Delivery",
    rating: 5,
    text: "Really impressed with their service. Our customized products were delivered on time, and everything was exactly as discussed.",
  },
  {
    title: "Excellent Branding & Printing",
    rating: 5,
    text: "The logo printing quality was outstanding. Every product looked professional, and the attention to detail was clearly visible.",
  },
  {
    title: "Corporate Gifting Experience",
    rating: 5,
    text: "We ordered customized corporate gifts for our employees. The packaging and product quality were excellent. Definitely a great experience!",
  },
  {
    title: "Great Product Variety",
    rating: 5,
    text: "From T-shirts to promotional merchandise, AF Creation offers great options for businesses. The quality and customization are worth appreciating.",
  },
  {
    title: "Reliable Service",
    rating: 5,
    text: "Very professional team with good coordination throughout the order process. They understood our requirements and delivered quality products.",
  },
  {
    title: "Highly Recommended",
    rating: 5,
    text: "Had a wonderful experience with AF Creation. Premium merchandise, attractive branding and smooth service. Looking forward to working with them again!",
  },
];

function getReviewVisibleCount() {
  if (typeof window === "undefined") return 3;
  return window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
}

function CustomerReviews() {
  const reviews = customerReviews.slice(0, 10);
  const [visibleCount, setVisibleCount] = useState(getReviewVisibleCount);
  const [position, setPosition] = useState(getReviewVisibleCount);
  const [hovered, setHovered] = useState(false);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const trackReviews = [
    ...reviews.slice(-visibleCount),
    ...reviews,
    ...reviews.slice(0, visibleCount),
  ];

  useEffect(() => {
    const updateVisibleCount = () => {
      const nextVisibleCount = getReviewVisibleCount();
      if (nextVisibleCount === visibleCount) return;

      const currentIndex =
        ((position - visibleCount) % reviews.length + reviews.length) %
        reviews.length;
      setTransitionEnabled(false);
      setVisibleCount(nextVisibleCount);
      setPosition(nextVisibleCount + currentIndex);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setTransitionEnabled(true));
      });
    };

    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, [position, reviews.length, visibleCount]);

  useEffect(() => {
    if (
      reviews.length < 2 ||
      hovered ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setPosition((index) => index + 1);
    }, 6000);

    return () => window.clearInterval(intervalId);
  }, [hovered, reviews.length]);

  if (reviews.length === 0) return null;

  const resetTrack = (nextPosition) => {
    setTransitionEnabled(false);
    setPosition(nextPosition);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setTransitionEnabled(true));
    });
  };

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return;
    if (position === 0) resetTrack(reviews.length);
    if (position === reviews.length + visibleCount) resetTrack(visibleCount);
  };

  const showPrevious = () => {
    setPosition((index) => index - 1);
  };
  const showNext = () => {
    setPosition((index) => index + 1);
  };
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
        <div className="mx-auto max-w-[720px] text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
            Customer reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl"
          >
            Feedback from our customers
          </h2>
        </div>

        <div
          className="mx-auto mt-9 max-w-[1200px]"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div className="overflow-hidden">
            <div
              className={`flex ${
                transitionEnabled
                  ? "transition-transform duration-700 ease-in-out"
                  : ""
              }`}
              onTransitionEnd={handleTransitionEnd}
              style={{
                width: `${(trackReviews.length / visibleCount) * 100}%`,
                transform: `translateX(-${
                  (position * 100) / trackReviews.length
                }%)`,
              }}
            >
              {trackReviews.map((review, index) => (
                <motion.article
                  key={`${index}-${review.title}`}
                  className="h-full min-w-0 px-2"
                  style={{ flex: `0 0 ${100 / trackReviews.length}%` }}
                  {...scrollReveal}
                  transition={{
                    ...scrollReveal.transition,
                    duration: 0.35,
                  }}
                >
                  <div className="flex h-full flex-col rounded-3xl border border-[#E3EBF0] bg-[#F8FAFC] p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">
                    <div
                      className="flex items-center gap-1 text-[#E1A42B]"
                      role="img"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={17}
                          fill={
                            starIndex < review.rating
                              ? "currentColor"
                              : "none"
                          }
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[#102D4F]">
                      {review.title}
                    </h3>
                    <blockquote className="mt-2 flex-1 text-sm leading-6 text-[#344A63] sm:text-base sm:leading-7">
                      “{review.text}”
                    </blockquote>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {reviews.length > 1 && (
            <div className="mt-6 flex justify-center px-2">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={showPrevious}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E2EA] bg-white text-[#102D4F] transition-colors hover:border-[#079E96] hover:text-[#078F88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                  aria-label="Previous review"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E2EA] bg-white text-[#102D4F] transition-colors hover:border-[#079E96] hover:text-[#078F88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                  aria-label="Next review"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const featuredCategories = productCategories.slice(0, 4);
  const collectionCategories = productCategories;

  return (
    <MotionConfig reducedMotion="user">
      <>
      <section className="relative isolate overflow-hidden bg-[#F3F8FA] text-[#102D4F]">
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-16 h-80 w-80 rounded-full bg-[#079E96]/10 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-64 w-64 rounded-full bg-[#62D4CC]/10 blur-3xl"
          animate={{ scale: [1.08, 1, 1.08], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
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
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:py-20">
          <motion.div
            className="max-w-[680px]"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              <motion.span
                className="h-2 w-2 rounded-full bg-[#079E96]"
                animate={{ scale: [1, 1.35, 1], opacity: [1, 0.65, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              AF Creation Corporate Solutions
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-[#102D4F] sm:text-5xl lg:text-6xl">
              Your Brand.
              <span className="block text-[#078F88]">Our Creation.</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              Corporate merchandise, promotional products and customized
              gifting—sourced to match your brand and business requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/about#products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
              >
                Explore products <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                to="/contact#quote-form"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0C2745]/20 bg-white/80 px-6 text-sm font-semibold text-[#0C2745] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
              >
                Request a quote
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-[560px]"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
            transition={{
              opacity: { duration: 0.65, delay: 0.12 },
              x: { duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 5, delay: 0.8, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <div className="rounded-3xl border border-white/80 bg-white/95 p-5 shadow-[0_24px_70px_rgba(16,45,79,0.14)] backdrop-blur-sm sm:p-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#078F88]">
                    Explore
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#102D4F]">
                    Popular categories
                  </h2>
                </div>
                <PackageCheck
                  size={28}
                  className="mb-1 shrink-0 text-[#079E96]"
                  aria-hidden="true"
                />
              </div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {featuredCategories.map((category, index) => (
                  <motion.li
                    key={category.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.3 + index * 0.07,
                    }}
                    whileHover={{ y: -3 }}
                  >
                    <Link
                      to={`/products/${category.slug}`}
                      className="group flex min-h-[76px] items-center gap-3 rounded-2xl border border-[#E3EBF0] bg-[#F8FAFC] p-3 transition-all hover:-translate-y-0.5 hover:border-[#A9DCD7] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                    >
                      <img
                        src={category.images[0]}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-xl bg-[#EAF3F4] object-contain p-1"
                      />
                      <span className="min-w-0 flex-1 text-sm font-semibold leading-5 text-[#344A63]">
                        {category.title}
                      </span>
                      <ArrowRight
                        size={15}
                        className="shrink-0 text-[#079E96] transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              {/* <Link
                to="/about#products"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#078F88] transition-colors hover:text-[#0C2745]"
              >
                View all product categories
                <ArrowRight size={15} aria-hidden="true" />
              </Link> */}
            </div>
          </motion.div>
        </div>
      </section>

      <section
        aria-label="AF Creation at a glance"
        className="relative z-10 -mt-7 bg-white"
      >
        <dl className="mx-auto grid max-w-[1120px] grid-cols-2 overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-[0_16px_40px_rgba(16,45,79,0.1)] lg:grid-cols-4">
          {trustStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className={`flex items-center justify-center gap-3 px-3 py-5 sm:gap-4 sm:px-6 sm:py-6 ${
                  index % 2 === 1 ? "border-l border-[#E3EBF0]" : ""
                } ${
                  index > 1 ? "border-t border-[#E3EBF0] lg:border-t-0" : ""
                } ${
                  index > 0 ? "lg:border-l lg:border-[#E3EBF0]" : ""
                }`}
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: index * 0.08,
                }}
                whileHover={{ y: -3 }}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D9F3F0] text-[#078F88] sm:h-12 sm:w-12">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="flex flex-col-reverse">
                  <dt className="mt-0.5 text-xs font-medium text-[#66778A] sm:text-sm">
                    {stat.label}
                  </dt>
                  <dd className="text-2xl font-bold tracking-tight text-[#102D4F] sm:text-3xl">
                    <AnimatedCount value={stat.value} />
                  </dd>
                </div>
              </motion.div>
            );
          })}
        </dl>
      </section>

      <section id="services" className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div className="max-w-[720px]" {...scrollReveal}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              Our services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Merchandise solutions for your brand
            </h2>
            <p className="mt-4 text-base leading-7 text-[#66778A] sm:text-lg">
              From product selection to branding discussions, we help businesses
              plan merchandise orders around their requirements.
            </p>
          </motion.div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.article
                  key={service.title}
                  className="group rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                  {...scrollReveal}
                  transition={{
                    ...scrollReveal.transition,
                    delay: index * 0.09,
                  }}
                  whileHover={{ y: -5 }}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D9F3F0] text-[#078F88]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-[#102D4F]">
                    {service.title}
                  </h3>
                  <p className="mt-3 min-h-[96px] text-sm leading-6 text-[#66778A]">
                    {service.description}
                  </p>
                  <Link
                    to={service.href}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#078F88] transition-colors hover:text-[#0C2745] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                  >
                    {service.linkText}
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F8FA]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...scrollReveal}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
                Product collections
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
                Find the right fit for your brand
              </h2>
            </motion.div>
          </div>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {collectionCategories.map((category, index) => (
              <motion.div
                key={category.slug}
                className="h-full"
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: index * 0.07,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={`/products/${category.slug}`}
                  className="group block h-full overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-white">
                    <img
                      src={category.images[0]}
                      alt={`${category.title} example`}
                      loading="lazy"
                      className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#EAF0F3] px-4 py-4">
                    <span className="text-sm font-semibold text-[#102D4F]">
                      {category.title}
                    </span>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-[#079E96] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div className="mx-auto max-w-[720px] text-center" {...scrollReveal}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              A clear path from idea to order
            </h2>
          </motion.div>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <motion.li
                key={step.number}
                className="rounded-2xl border border-[#E3EBF0] bg-[#F8FAFC] p-6 sm:p-7"
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -4 }}
              >
                <span className="text-sm font-bold tracking-[0.14em] text-[#079E96]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-[#102D4F]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#66778A]">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <CustomerReviews />

      <section id="faq" className="bg-[#F3F8FA]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
          <motion.div {...scrollReveal}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              FAQs
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Got questions?
            </h2>
            <p className="mt-4 text-base leading-7 text-[#66778A]">
              Here are a few helpful details about choosing products and
              planning a merchandise order.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#0C2745]/20 bg-white px-5 text-sm font-semibold text-[#0C2745] transition-colors hover:border-[#079E96] hover:text-[#078F88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
            >
              Ask us a question <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.div
            className="divide-y divide-[#DCE7EC] rounded-2xl border border-[#DCE7EC] bg-white px-5 sm:px-7"
            {...scrollReveal}
            transition={{ ...scrollReveal.transition, delay: 0.12 }}
          >
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              const answerId = `home-faq-answer-${index}`;
              return (
                <motion.article
                  key={faq.question}
                  className="py-1"
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="flex min-h-[66px] w-full items-center justify-between gap-4 py-4 text-left text-base font-semibold text-[#102D4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#079E96] sm:text-lg"
                    >
                      {faq.question}
                      <ChevronDown
                        size={19}
                        className={`shrink-0 text-[#078F88] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={answerId}
                    hidden={!isOpen}
                    className="pb-5 pr-8 text-sm leading-6 text-[#66778A]"
                  >
                    {faq.answer}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0C2745] text-white">
        <motion.div
          className="mx-auto flex max-w-[1200px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between md:py-14 lg:px-12"
          {...scrollReveal}
        >
          <div className="max-w-[720px]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#62D4CC]">
              Start a conversation
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&apos;s find the right merchandise for your brand.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
              Share your requirements and our team will help you explore suitable options.
            </p>
          </div>
          <Link
            to="/contact#quote-form"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62D4CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
          >
            Request a Quote <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </motion.div>
      </section>
      </>
    </MotionConfig>
  );
}
