import { ArrowLeft, ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import productCategories from "../data/productCategories";

export default function ProductDetailPage() {
  const { slug, productNumber } = useParams();
  const category = productCategories.find((product) => product.slug === slug);
  const imageIndex = Number(productNumber) - 1;
  const image =
    category && Number.isInteger(imageIndex) ? category.images[imageIndex] : null;

  if (!category || !image) {
    return (
      <section className="bg-[#F3F8FA] px-5 py-20 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#078F88]">
          Product details
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#102D4F]">
          Product not found
        </h1>
        <Link
          to={category ? `/products/${category.slug}#collection` : "/about#products"}
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#079E96] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#087F79]"
        >
          Browse products <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const reference = String(imageIndex + 1).padStart(2, "0");

  return (
    <>
      <section className="relative isolate overflow-hidden bg-white text-[#102D4F]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#079E96]/30 via-[#079E96]/18 to-[#079E96]/0"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#718096]"
          >
            <Link to="/" className="transition-colors hover:text-[#078F88]">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link
              to={`/products/${category.slug}#collection`}
              className="transition-colors hover:text-[#078F88]"
            >
              {category.title}
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-[#102D4F]" aria-current="page">
              Example {reference}
            </span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative mx-auto w-full max-w-[640px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#D9F3F0]"
              />
              <div className="relative overflow-hidden rounded-3xl border border-[#E3EBF0] bg-[#F3F8FA] p-4 shadow-[0_24px_70px_rgba(16,45,79,0.12)] sm:p-6">
                <img
                  src={image}
                  alt={`${category.title}, product example ${reference}`}
                  className={`w-full object-contain ${
                    category.imageRatio === "landscape"
                      ? "h-[280px] sm:h-[420px]"
                      : "h-[360px] sm:h-[520px]"
                  }`}
                />
              </div>
              <div className="absolute -bottom-4 left-5 rounded-2xl border border-[#E3EBF0] bg-white px-4 py-3 shadow-lg sm:left-8">
                <p className="text-xs font-medium text-[#718096]">
                  {category.title}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#102D4F]">
                  Product example {reference}
                </p>
              </div>
            </div>

            <div className="max-w-[600px]">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
                <span className="h-2 w-2 rounded-full bg-[#079E96]" />
                Product details
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-[#102D4F] sm:text-5xl lg:text-6xl">
                {category.title}
              </h1>
              <p className="mt-3 text-lg font-semibold text-[#078F88]">
                Product example {reference}
              </p>
              <p className="mt-5 text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
                {category.description}
              </p>

              <div className="mt-7 rounded-2xl border border-[#E3EBF0] bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-base font-semibold text-[#102D4F]">
                  Plan your order
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-[#52647A]">
                  {[
                    "Discuss logo placement and branding options.",
                    "Share your quantity and target budget.",
                    "Tell us your preferred delivery timeline.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        size={18}
                        className="mt-0.5 shrink-0 text-[#079E96]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact#quote-form"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
                >
                  Request a Quote <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link
                  to={`/products/${category.slug}#collection`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0C2745]/20 px-6 text-sm font-semibold text-[#0C2745] transition-colors hover:bg-[#F3F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to collection
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F8FA]">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className="rounded-3xl bg-[#0C2745] px-6 py-8 text-white sm:px-10 sm:py-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#62D4CC]">
              Make it yours
            </p>
            <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[720px]">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Need this product with your branding?
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/75 sm:text-base">
                  Contact our team with your requirements for {category.title.toLowerCase()}.
                  We&apos;ll help you discuss suitable customization and order options.
                </p>
              </div>
              <Link
                to="/contact#quote-form"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62D4CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
              >
                Talk to our team <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
