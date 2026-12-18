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
      "Source practical and professionally branded products for employee kits, company events and everyday business needs.",
    icon: Boxes,
    href: "/products/corporate-kits",
    linkText: "Explore corporate kits",
  },
  {
    title: "Promotional Products",
    description:
      "Discover useful merchandise for marketing campaigns, promotional activities and brand awareness.",
    icon: Sparkles,
    href: "/products/promotional-merchandise",
    linkText: "Explore promotional products",
  },
  {
    title: "Branded Apparel",
    description:
      "Explore shirts, polo T-shirts, hoodies and T-shirts for teams, uniforms and corporate events.",
    icon: Shirt,
    href: "/products/formal-shirts",
    linkText: "Explore branded apparel",
  },
  {
    title: "Corporate Gifting",
    description:
      "Create thoughtful corporate gift sets for employee onboarding, team celebrations, business occasions and client appreciation.",
    icon: Gift,
    href: "/products/corporate-kits",
    linkText: "Explore gifting options",
  },
];

const brandSolutions = [
  {
    title: "Branded Corporate Wear",
    heading: "Your Brand. Your Team. Your Identity.",
    description:
      "We create premium corporate wear that your team loves to wear — and your customers remember.",
    images: [
      "/products/Our-Services/Branded-Corporate-Wear/Branded-Corporate-Wear.jpeg",
    ],
  },
  {
    title: "Custom Printing",
    heading: "Make Your Brand Stand Out.",
    description:
      "Explore custom printing, embroidery and other suitable branding options for your merchandise.",
    images: [
      "/products/Our-Services/Custom-Printing/Custom-Printin1.jpeg",
      "/products/Our-Services/Custom-Printing/Custom-Printin2.jpeg",
      "/products/Our-Services/Custom-Printing/Custom-Printin3.jpeg",
    ],
  },
  {
    title: "Event Campaign Merchandise",
    heading: "Make your campaign impossible to ignore.",
    description:
      "Branded merchandise that people actually keep, wear & remember.",
    images: [
      "/products/Our-Services/Event-Campaign-Merchandise/Event-Campaign-Merchandise.jpeg",
    ],
  },
  {
    title: "On Demand Apparel Solution",
    heading: "Your Idea. Our Fulfilment. Your Brand Everywhere.",
    description:
      "From a single order to global delivery, we make your brand look big, without you holding a single piece of stock.",
    images: [
      "/products/Our-Services/On-DemandApparel-Solution/On-DemandApparel-Solution.jpeg",
    ],
  },
];

function ServiceImageGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const isCarousel = images.length > 1;

  useEffect(() => {
    if (
      !isCarousel ||
      isPaused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [images.length, isCarousel, isPaused]);

  return (
    <div
      className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-[#F3F8FA]"
      role={isCarousel ? "region" : undefined}
      aria-label={isCarousel ? `${title} image carousel` : undefined}
      aria-roledescription={isCarousel ? "carousel" : undefined}
      aria-live="off"
      onPointerEnter={() => setIsPaused(true)}
      onPointerLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      {images.map((image, imageIndex) => (
        <img
          key={image}
          src={image}
          alt={`${title} example ${imageIndex + 1}`}
          loading="lazy"
          aria-hidden={activeIndex !== imageIndex}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-700 ${
            activeIndex === imageIndex ? "opacity-100" : "opacity-0"
          } motion-reduce:transition-none`}
        />
      ))}
      {isCarousel && (
        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-gradient-to-t from-black/50 to-transparent px-3 pb-3 pt-8">
          {images.map((image, imageIndex) => (
            <button
              key={image}
              type="button"
              aria-label={`Show ${title} image ${imageIndex + 1}`}
              aria-pressed={activeIndex === imageIndex}
              onClick={() => setActiveIndex(imageIndex)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                activeIndex === imageIndex ? "bg-white" : "bg-white/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const reasonsToChoose = [
  {
    title: "Wide Range of Merchandise",
    description:
      "Explore products across multiple corporate and promotional categories.",
  },
  {
    title: "Custom Branding Solutions",
    description:
      "Discuss logo printing, embroidery and other suitable branding options.",
  },
  {
    title: "Flexible Sourcing",
    description:
      "Access products through our supplier and manufacturing network.",
  },
  {
    title: "Dedicated Coordination",
    description:
      "Get support throughout the enquiry and order fulfilment process.",
  },
  {
    title: "Business-Focused Solutions",
    description:
      "Merchandise options for corporate clients, businesses and event partners.",
  },
];

const trustStats = [
  { value: "100+", label: "Happy Customers", icon: UsersRound },
  { value: "20+", label: "Corporate Clients", icon: Building2 },
  { value: "5,000+", label: "Products Delivered", icon: PackageCheck },
  { value: "8+", label: "Product Categories", icon: Boxes },
];

const processSteps = [
  {
    number: "01",
    title: "Share Your Requirements",
    description:
      "Tell us about the products, quantities, branding preferences, budget and delivery timeline you have in mind.",
  },
  {
    number: "02",
    title: "Explore the Right Options",
    description:
      "We help you identify suitable products through our sourcing and supplier network.",
  },
  {
    number: "03",
    title: "Review Your Quote",
    description:
      "Discuss product specifications, customisation, pricing and delivery requirements before confirming your order.",
  },
  {
    number: "04",
    title: "Order Fulfilment",
    description:
      "Once approved, we coordinate with our supply partners to fulfil your order as per the agreed specifications and timeline.",
  },
];

const faqs = [
  {
    question: "What products can I source from AF Creation?",
    answer:
      "We offer corporate kits, promotional merchandise, caps, bags and accessories, formal shirts, hoodies, polo T-shirts and round-neck T-shirts, along with other corporate gifting and promotional products.",
  },
  {
    question: "Can products be customised with our company branding?",
    answer:
      "Yes. Custom branding options can be discussed based on the selected product. You can share your company logo and requirements with us to explore the right options.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Use our contact form and share the product details, approximate quantity, budget and preferred delivery timeline. Our team will review your requirements and get back to you with suitable options.",
  },
  {
    question: "Do you handle bulk and corporate orders?",
    answer:
      "Yes. We work with businesses, corporate clients and event partners on bulk merchandise and corporate gifting requirements.",
  },
  {
    question: "How long does order fulfilment take?",
    answer:
      "Delivery timelines depend on the selected products, order quantity, branding requirements and delivery location. We will discuss the estimated timeline before confirming your order.",
  },
  {
    question: "Where does AF Creation provide its services?",
    answer:
      "We are initially focusing on Delhi NCR, with plans to expand our service coverage across India.",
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
  const collectionCategories = productCategories;
  const promotionalCategory = productCategories.find(
    (category) => category.slug === "promotional-merchandise",
  );
  const promotionalServiceExamples = promotionalCategory.images
    .map((image, index) => ({ image, productNumber: index + 1 }))
    .filter(({ productNumber }) =>
      promotionalCategory.homeServiceProductNumbers.includes(productNumber),
    );

  return (
    <MotionConfig reducedMotion="user">
      <>
      <section className="relative isolate overflow-hidden bg-[#0C2745] text-white lg:bg-[#F3F8FA]">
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
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0C2745]/90 via-[#0C2745]/65 to-transparent lg:block"
        />
        <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[650px] lg:grid-cols-1 lg:items-center lg:px-12 lg:py-20">
          <motion.div
            className="max-w-[680px]"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(12,39,69,0.35)] sm:text-5xl lg:text-6xl">
              Your Brand.
              <span className="block text-white">Our Creation.</span>
            </h1>
            <p className="mt-4 text-lg font-semibold text-white drop-shadow-[0_1px_6px_rgba(12,39,69,0.35)]">
              Your Partner in Corporate Merchandise.
            </p>
            <p className="mt-5 max-w-[620px] text-base leading-7 text-white/90 drop-shadow-[0_1px_5px_rgba(12,39,69,0.35)] sm:text-lg sm:leading-8">
              Corporate merchandise, promotional products and customised
              corporate gifting solutions, sourced to meet your brand, business
              and budget requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
              >
                Explore Our Products <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                to="/contact#quote-form"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
              >
                Request a Quote
              </Link>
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
              On-Demand Merchandise Solutions
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Your Idea. Our Sourcing. Your Brand Everywhere.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#66778A] sm:text-lg">
              From customised apparel to corporate merchandise, we help
              businesses source products through our trusted supplier network.
              Whether you need a small batch or a bulk order, we coordinate
              sourcing, branding and fulfilment to meet your requirements
              without the need for you to manage manufacturing or hold inventory.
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
            {promotionalServiceExamples.map(({ image, productNumber }, index) => (
              <motion.article
                key={productNumber}
                className="group overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: (services.length + index) * 0.09,
                }}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={`/products/${promotionalCategory.slug}/${productNumber}`}
                  aria-label={`View ${promotionalCategory.title} example ${String(productNumber).padStart(2, "0")}`}
                  className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#079E96]"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#F3F8FA]">
                    <img
                      src={image}
                      alt={`${promotionalCategory.title} example ${String(productNumber).padStart(2, "0")}`}
                      loading="lazy"
                      className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#EAF0F3] px-4 py-4">
                    <span className="text-sm font-semibold text-[#102D4F]">
                      {promotionalCategory.title}
                    </span>
                    <ArrowRight
                      size={16}
                      className="shrink-0 text-[#079E96] transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F8FA]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div className="mx-auto max-w-[720px] text-center" {...scrollReveal}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              More ways to build your brand
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Solutions for Teams, Campaigns and Apparel
            </h2>
          </motion.div>
          <div className="mt-9 grid items-start gap-5 md:grid-cols-2">
            {brandSolutions.map((solution, index) => (
              <motion.article
                key={solution.title}
                className="rounded-2xl border border-[#E3EBF0] bg-white p-6 shadow-sm sm:p-7"
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: index * 0.09,
                }}
                whileHover={{ y: -4 }}
              >
                <ServiceImageGallery
                  images={solution.images}
                  title={solution.title}
                />
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#078F88]">
                  {solution.title}
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug text-[#102D4F]">
                  {solution.heading}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#66778A]">
                  {solution.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F8FA]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <motion.div {...scrollReveal}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
                Explore Our Products | Product Collections
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
                Popular Categories
              </h2>
              <p className="mt-4 max-w-[720px] text-base leading-7 text-[#66778A]">
                <span className="block font-semibold text-[#102D4F]">
                  Find the Right Products for Your Brand
                </span>
                <span className="mt-2 block">
                  Explore our range of corporate merchandise and customised
                  promotional products.
                </span>
              </p>
            </motion.div>
          </div>
          <div id="product-collections" className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="mt-8 text-center">
            <Link
              to="/products"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0C2745]/20 bg-white px-6 text-sm font-semibold text-[#0C2745] transition-colors hover:border-[#079E96] hover:text-[#078F88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
            >
              View All Products <ArrowRight size={16} aria-hidden="true" />
            </Link>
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
              A Simple Process from Enquiry to Delivery
            </h2>
          </motion.div>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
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

      <section className="bg-[#F3F8FA]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <motion.div className="mx-auto max-w-[720px] text-center" {...scrollReveal}>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              Why Choose AF Creation?
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl">
              Merchandise Support for Your Business
            </h2>
          </motion.div>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reasonsToChoose.map((reason, index) => (
              <motion.li
                key={reason.title}
                className="rounded-2xl border border-[#E3EBF0] bg-white p-5 sm:p-6"
                {...scrollReveal}
                transition={{
                  ...scrollReveal.transition,
                  delay: index * 0.07,
                }}
              >
                <span
                  aria-hidden="true"
                  className="block h-2.5 w-2.5 rounded-full bg-[#079E96]"
                />
                <h3 className="mt-4 text-lg font-semibold text-[#102D4F]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#66778A]">
                  {reason.description}
                </p>
              </motion.li>
            ))}
          </ul>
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

      <section className="bg-[#F3F8FA] px-5 py-10 sm:px-8 md:py-12 lg:px-12">
        <motion.div
          className="mx-auto flex max-w-[1200px] flex-col gap-6 rounded-3xl bg-[#0C2745] px-6 py-10 text-white shadow-[0_20px_50px_rgba(12,39,69,0.12)] sm:px-8 sm:py-12 md:flex-row md:items-center md:justify-between md:py-14 lg:px-12"
          {...scrollReveal}
        >
          <div className="max-w-[720px]">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#62D4CC]">
              Start a Conversation
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&apos;s Find the Right Merchandise for Your Brand.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
              Looking for corporate merchandise, promotional products or
              customised gifting solutions?
            </p>
            <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
              Share your requirements, and our team will help you find the right
              products for your brand.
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
