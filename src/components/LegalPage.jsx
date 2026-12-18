import PageBanner from "./PageBanner";

export default function LegalPage({ title, intro, sections }) {
  return (
    <>
      <PageBanner>
        <div className="max-w-[850px]">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            <span className="h-2 w-2 rounded-full bg-[#079E96]" aria-hidden="true" />
            AF Creation
          </p>
          <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_8px_rgba(12,39,69,0.35)] sm:text-5xl xl:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-[720px] text-base leading-7 text-white/90 drop-shadow-[0_1px_5px_rgba(12,39,69,0.35)] sm:text-lg sm:leading-8">
            {intro}
          </p>
        </div>
      </PageBanner>

      <section className="bg-white">
        <article className="mx-auto max-w-[1040px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          {sections.map((section, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <section
                key={section.heading}
                id={`legal-section-${index + 1}`}
                aria-labelledby={`legal-heading-${index + 1}`}
                className="relative scroll-mt-28 py-7 first:pt-0"
              >
                {index < sections.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-11 left-4 top-4 w-0.5 bg-[#0C2745]"
                  />
                )}
                <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-x-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-x-5">
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#079E96] bg-white text-[11px] font-bold tracking-wide text-[#079E96] sm:text-xs"
                  >
                    {number}
                  </span>
                  <div className="min-w-0">
                    <h2
                      id={`legal-heading-${index + 1}`}
                      className="w-fit max-w-full bg-gradient-to-r from-[#0C2745] via-[#078F88] to-[#079E96] bg-clip-text text-xl font-semibold leading-snug tracking-tight text-transparent sm:text-2xl"
                    >
                      {section.heading}
                    </h2>
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 text-[15px] leading-7 text-[#52647A] sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.bullets && (
                      <ol className="mt-3 list-decimal space-y-2 pl-6 text-[15px] leading-7 marker:font-semibold marker:text-[#079E96] sm:text-base">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="pl-1 text-[#52647A]">
                            {bullet}
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </article>
      </section>
    </>
  );
}
