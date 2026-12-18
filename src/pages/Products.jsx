import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import productCategories from "../data/productCategories";
import PageBanner from "../components/PageBanner";

function categoryId(slug) {
  return `category-${slug}`;
}

export default function Products() {
  return (
    <>
      <PageBanner>
        <div className="max-w-[560px]">
          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(12,39,69,0.35)] sm:text-5xl xl:text-6xl">
            Explore All Products
            <span className="block text-[#62D4CC]">By Category</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-base leading-7 text-white/90 drop-shadow-[0_1px_5px_rgba(12,39,69,0.35)] sm:text-lg sm:leading-8">
            Browse our corporate merchandise, promotional products and
            apparel collections. Choose a category to explore product
            examples.
          </p>
          <a
            href={`#${categoryId(productCategories[0].slug)}`}
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#079E96] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0C2745]"
          >
            Browse Categories <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
      </PageBanner>

      <nav
        aria-label="Product categories"
        className="border-b border-[#E3EBF0] bg-white"
      >
        <ul className="mx-auto flex max-w-[1200px] flex-wrap gap-2 px-5 py-5 sm:px-8 lg:px-12">
          {productCategories.map((category) => (
            <li key={category.slug}>
              <a
                href={`#${categoryId(category.slug)}`}
                className="inline-flex min-h-10 items-center rounded-full border border-[#E3EBF0] px-4 text-sm font-semibold text-[#344A63] transition-colors hover:border-[#A9DCD7] hover:bg-[#F3F8FA] hover:text-[#078F88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96]"
              >
                {category.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {productCategories.map((category, categoryIndex) => (
        <section
          key={category.slug}
          id={categoryId(category.slug)}
          aria-labelledby={`${categoryId(category.slug)}-heading`}
          className={categoryIndex % 2 === 0 ? "bg-[#F3F8FA]" : "bg-white"}
        >
          <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 md:py-16 lg:px-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#078F88]">
                  Product Category
                </p>
                <h2
                  id={`${categoryId(category.slug)}-heading`}
                  className="mt-2 text-3xl font-semibold tracking-tight text-[#102D4F] sm:text-4xl"
                >
                  {category.title}
                </h2>
                <p className="mt-3 max-w-[680px] text-sm leading-6 text-[#66778A] sm:text-base">
                  {category.description}
                </p>
              </div>
              <span className="text-sm font-medium text-[#66778A]">
                {category.images.length} product examples
              </span>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {category.images.map((image, index) => {
                const productNumber = index + 1;
                const reference = String(productNumber).padStart(2, "0");

                return (
                  <article
                    key={image}
                    className="group overflow-hidden rounded-2xl border border-[#E3EBF0] bg-white shadow-sm transition-shadow hover:shadow-lg"
                  >
                    <Link
                      to={`/products/${category.slug}/${productNumber}`}
                      aria-label={`View ${category.title} example ${reference}`}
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
                          alt={`${category.title} product example ${reference}`}
                          loading="lazy"
                          className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                        <span className="text-sm font-semibold text-[#102D4F]">
                          {category.title}
                        </span>
                        <span className="flex shrink-0 items-center gap-2 text-xs font-bold tracking-wide text-[#078F88]">
                          {reference}
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
