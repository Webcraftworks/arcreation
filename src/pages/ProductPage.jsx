import { ArrowDown, ArrowRight, Check, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import productCategories from "../data/productCategories";

export default function ProductPage() {
  const { slug } = useParams();
  const category = productCategories.find((product) => product.slug === slug);

  if (!category) {
    return (
      <section className="bg-[#F3F8FA] px-5 py-20 text-center sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#078F88]">
          Product collection
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-[#102D4F]">
          Product category not found
        </h1>
        <Link
          to="/products"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#079E96] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#087F79]"
        >
          Browse product categories <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    );
  }

  const collectionImages = category.images
    .map((image, index) => ({ image, index }))
    .filter(
      ({ index }) =>
        !category.homeServiceProductNumbers?.includes(index + 1),
    );
  const featuredImage = category.images[0];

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
              to="/products"
              className="transition-colors hover:text-[#078F88]"
            >
              Products
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-[#102D4F]" aria-current="page">
              {category.title}
            </span>
          </nav>

          <div className="mt-7 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="max-w-[620px]">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
                <span className="h-2 w-2 rounded-full bg-[#079E96]" />
                AF Creation Products
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight text-[#102D4F] sm:text-5xl lg:text-6xl">
                {category.title}
              </h1>
              <p className="mt-5 text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
                {category.description}
              </p>

              <ul className="mt-6 grid gap-3 text-sm font-medium text-[#344A63] sm:grid-cols-2">
                {["Branding options", "Corporate & bulk orders"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D9F3F0] text-[#078F88]">
                      <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
                >
                  Request a Quote <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <a
                  href="#collection"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#0C2745]/20 px-6 text-sm font-semibold text-[#0C2745] transition-colors hover:bg-[#F3F8FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2"
                >
                  View collection <ArrowDown size={16} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[620px]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#D9F3F0]"
              />
              <Link
                to={`/products/${category.slug}/1`}
                aria-label={`View ${category.title} product example 01 details`}
                className="group relative block overflow-hidden rounded-3xl border border-[#E3EBF0] bg-[#F3F8FA] p-4 shadow-[0_24px_70px_rgba(16,45,79,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] sm:p-6"
              >
                <img
                  src={featuredImage}
                  alt=""
                  className="h-[300px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] sm:h-[420px]"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-2 text-xs font-semibold text-[#102D4F] shadow-md transition-colors group-hover:text-[#078F88]">
                  View details <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <div className="absolute -bottom-4 left-5 rounded-2xl border border-[#E3EBF0] bg-white px-4 py-3 shadow-lg sm:left-8">
                <p className="text-xs font-medium text-[#718096]">
                  Product collection
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#102D4F]">
                  {collectionImages.length} product examples
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="collection"
        aria-labelledby="product-collection-heading"
        className="bg-[#F3F8FA]"
      >
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-20 lg:px-12">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#078F88]">
                Explore the collection
              </p>
              <h2
                id="product-collection-heading"
                className="mt-2 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl"
              >
                {category.title}
              </h2>
            </div>
            <p className="max-w-[440px] text-sm leading-6 text-[#66778A] sm:text-right">
              Browse product examples and contact us to discuss your branding
              and quantity requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collectionImages.map(({ image, index }) => (
              <figure
                key={image}
                className="group overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <Link
                  to={`/products/${category.slug}/${index + 1}`}
                  aria-label={`View ${category.title} example ${String(index + 1).padStart(2, "0")}`}
                  className="block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#079E96]"
                >
                  <div
                    className={`overflow-hidden bg-[#F3F8FA] ${
                      category.imageRatio === "landscape"
                        ? "aspect-[4/3]"
                        : "aspect-[4/5]"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      loading={index > 2 ? "lazy" : "eager"}
                      className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 px-4 py-3.5">
                    <span className="text-sm font-semibold text-[#102D4F]">
                      {category.title}
                    </span>
                    <span className="shrink-0 text-xs font-bold tracking-wide text-[#078F88]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </Link>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0C2745] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#62D4CC]">
              Need a custom order?
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&apos;s plan your {category.title.toLowerCase()}.
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#62D4CC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
          >
            Talk to our team <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
