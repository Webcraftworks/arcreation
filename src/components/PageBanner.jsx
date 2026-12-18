// Shared page banner for Home, About and Contact.
//
// The banner artwork (/images/banner.png, 2172x724) has empty space on its
// left ~43% and the products on the right. Instead of laying the text on top
// of the full artwork (which made the text run over the products whenever the
// screen was narrower or taller than the artwork), the text and the products
// get their own columns:
//   - below lg: text first, then the product artwork full width underneath
//   - lg and up: text on the left, product artwork on the right
// The product column crops the artwork to its product area with object-cover
// anchored right, so the products are never covered and no empty colour band
// is left under the image.
export default function PageBanner({
  children,
  imageAlt = "AF Creation corporate apparel, gifting and branded merchandise",
  decorations = null,
}) {
  return (
    <section className="page-banner relative isolate overflow-hidden bg-[#0C2745] text-white lg:bg-[#EEF3F9]">
      <div
        aria-hidden="true"
        className="page-banner-shade pointer-events-none absolute inset-0 hidden lg:block"
      />
      {decorations}

      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-6 lg:px-12 xl:gap-10">
        <div className="px-5 pb-10 pt-12 sm:px-8 sm:pb-12 sm:pt-14 lg:px-0 lg:py-16 xl:py-20">
          {children}
        </div>

        <div className="bg-[#EEF3F9] lg:bg-transparent">
          <div className="page-banner-products mx-auto aspect-[1322/724] w-full max-w-[760px] overflow-hidden lg:max-w-none">
            <img
              src="/images/banner.png"
              alt={imageAlt}
              width="2172"
              height="724"
              fetchPriority="high"
              className="h-full w-full object-cover object-right"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
