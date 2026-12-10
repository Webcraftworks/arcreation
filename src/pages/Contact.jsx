import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

const fieldClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[#D8E2EA] bg-white px-4 py-3 text-[15px] text-[#102D4F] outline-none transition placeholder:text-[#8A98A8] focus:border-[#079E96] focus:ring-4 focus:ring-[#079E96]/10";

const businessAddress =
  "C-55, Lajpat Nagar Part 1, Birbal Road, New Delhi 110024";
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`;
const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(businessAddress)}&output=embed&z=16`;

const phoneNumbers = [
  { label: "+91 96549 67304", href: "https://wa.me/919654967304" },
  { label: "+91 82853 33639", href: "https://wa.me/918285333639" },
];

function validateForm(formData) {
  const name = String(formData.get("name") || "").trim();
  const companyName = String(formData.get("companyName") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const mobile = String(formData.get("mobile") || "").trim();
  const productRequirement = String(
    formData.get("productRequirement") || "",
  ).trim();
  const errors = [];

  if (!name) errors.push("Please enter your name.");
  if (!companyName) errors.push("Please enter your company name.");
  if (!email) {
    errors.push("Please enter your email address.");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push("Please enter a valid email address.");
  }
  if (!mobile) {
    errors.push("Please enter your mobile number.");
  } else {
    const digits = mobile.replace(/\D/g, "");
    if (!/^[+\d\s()-]+$/.test(mobile) || digits.length < 10 || digits.length > 15) {
      errors.push("Please enter a valid mobile number (10–15 digits).");
    }
  }
  if (!productRequirement) {
    errors.push("Please describe your product requirement.");
  }

  return errors;
}

async function handleSubmit(
  event,
  setToastErrors,
  setIsSubmitting,
  setSubmissionStatus,
) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const validationErrors = validateForm(formData);
  setSubmissionStatus(null);
  if (validationErrors.length) {
    setToastErrors(validationErrors);
    return;
  }

  setToastErrors([]);
  setIsSubmitting(true);

  try {
    const response = await fetch("/api/send-quote.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    });
    const result = await response.json();

    if (!response.ok) {
      if (Array.isArray(result.errors)) setToastErrors(result.errors);
      setSubmissionStatus({
        type: "error",
        message: result.message || "We couldn't send your request. Please try again.",
      });
      return;
    }

    form.reset();
    setSubmissionStatus({
      type: "success",
      message: result.message || "Your quote request has been sent.",
    });
  } catch (error) {
    console.error("Quote request submission failed:", error);
    setSubmissionStatus({
      type: "error",
      message:
        "We couldn't send your request. Please try again or email info@afcreation.co.in.",
    });
  } finally {
    setIsSubmitting(false);
  }
}

export default function Contact() {
  const [toastErrors, setToastErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);

  useEffect(() => {
    if (toastErrors.length === 0) return undefined;

    const timeoutId = window.setTimeout(() => setToastErrors([]), 6000);
    return () => window.clearTimeout(timeoutId);
  }, [toastErrors]);

  return (
    <MotionConfig reducedMotion="user">
      <main>
      <AnimatePresence>
        {toastErrors.length > 0 && (
          <motion.aside
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed right-4 top-24 z-[60] w-[calc(100vw-2rem)] max-w-[440px] overflow-hidden rounded-2xl border border-[#FECACA] bg-white text-[#102D4F] shadow-[0_20px_60px_rgba(127,29,29,0.18)] sm:right-6 sm:top-28"
            role="alert"
            aria-live="assertive"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#F87171] to-[#DC2626]"
            />
            <div className="flex items-start gap-3 p-4 pl-5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
                <AlertCircle size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="font-semibold">Please check your details</p>
                  <span className="rounded-full bg-[#FEF2F2] px-2 py-0.5 text-[11px] font-semibold text-[#B91C1C]">
                    {toastErrors.length}{" "}
                    {toastErrors.length === 1 ? "issue" : "issues"}
                  </span>
                </div>
                <ul className="mt-3 space-y-1.5 border-t border-[#F1F3F5] pt-3">
                  {toastErrors.map((error) => (
                    <li
                      key={error}
                      className="flex items-start gap-2 text-sm leading-5 text-[#596D80]"
                    >
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5484D]" />
                      {error}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setToastErrors([])}
                className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#66778A] transition-colors hover:bg-[#F3F8FA] hover:text-[#102D4F]"
                aria-label="Dismiss validation errors"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
      <section className="relative isolate overflow-hidden bg-[#F3F8FA] text-[#102D4F] lg:min-h-[695px]">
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
          className="pointer-events-none absolute -right-28 -top-36 h-[460px] w-[460px] rounded-full border border-[#0C2745]/10"
          animate={{ scale: [1, 1.06, 1], opacity: [0.25, 0.55, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[695px] lg:px-12 lg:py-24">
          <motion.div
            className="max-w-[850px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#078F88]">
              <motion.span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#079E96]"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.55, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              Contact Us
            </p>
            <h1 className="text-4xl font-semibold leading-[1.12] tracking-tight text-[#102D4F] sm:text-5xl lg:text-6xl">
              Let&apos;s Discuss Your Next
              <motion.span
                className="block text-[#078F88]"
                animate={{ color: ["#078F88", "#62D4CC", "#078F88"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              >
                Merchandise Requirement
              </motion.span>
            </h1>
            <p className="mt-5 max-w-[720px] text-base leading-7 text-[#52647A] sm:text-lg sm:leading-8">
              Looking for customized corporate merchandise, promotional
              products or business gifts? Connect with AF Creation and share
              your requirements. We will get back to you with suitable options
              and a quotation.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F3F8FA]">
        <div className="contact-page-layout mx-auto grid max-w-[1280px] gap-7 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <motion.aside
            className="h-fit rounded-3xl bg-[#0C2745] p-6 text-white shadow-[0_20px_55px_rgba(12,39,69,0.16)] sm:p-8"
            initial={{ opacity: 0, x: -18 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -7, 0],
              boxShadow: [
                "0 12px 30px rgba(12,39,69,0.12)",
                "0 24px 48px rgba(12,39,69,0.22)",
                "0 12px 30px rgba(12,39,69,0.12)",
              ],
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.08 },
              x: { duration: 0.5, delay: 0.08 },
              y: { duration: 4.2, delay: 0.6, repeat: Infinity, ease: "easeInOut" },
              boxShadow: {
                duration: 4.2,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#62D4CC]">
              AF Creation
            </p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight sm:text-3xl">
              Your Partner in Corporate Merchandise.
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-white/75">
              Share what you need, and we&apos;ll help you explore suitable
              products, customization and sourcing options.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#62D4CC]">
                  <Mail size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-sm font-semibold text-white/65">Email</p>
                  <a
                    href="mailto:info@afcreation.co.in"
                    className="mt-1 block break-all text-[15px] font-medium leading-6 text-white transition-colors hover:text-[#62D4CC]"
                  >
                    info@afcreation.co.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#62D4CC]">
                  <MessageCircle size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-sm font-semibold text-white/65">
                    Phone / WhatsApp
                  </p>
                  <div className="mt-1 text-[15px] font-medium leading-6 text-white">
                    {phoneNumbers.map((number, index) => (
                      <span key={number.href}>
                        {index > 0 && ", "}
                        <a
                          href={number.href}
                          target="_blank"
                          rel="noreferrer"
                          className="transition-colors hover:text-[#62D4CC]"
                        >
                          {number.label}
                        </a>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#62D4CC]">
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <p className="text-sm font-semibold text-white/65">
                    Business Address
                  </p>
                  <p className="mt-1 text-[15px] font-medium leading-6 text-white">
                    {businessAddress}
                  </p>
                  <div className="mt-3 overflow-hidden rounded-xl border border-white/15">
                    <iframe
                      title="Map to AF Creation office"
                      src={mapEmbedUrl}
                      className="h-36 w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#62D4CC] transition-colors hover:text-white"
                  >
                    Open in Google Maps
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.aside>

          <motion.section
            id="quote-form"
            aria-labelledby="quote-form-heading"
            className="h-fit rounded-3xl border border-[#E3EBF0] bg-white p-6 shadow-[0_18px_50px_rgba(16,45,79,0.08)] sm:p-8"
            initial={{ opacity: 0, x: 18 }}
            animate={{
              opacity: 1,
              x: 0,
              boxShadow: [
                "0 12px 34px rgba(16,45,79,0.06)",
                "0 22px 48px rgba(16,45,79,0.13)",
                "0 12px 34px rgba(16,45,79,0.06)",
              ],
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.14 },
              x: { duration: 0.5, delay: 0.14 },
              boxShadow: {
                duration: 4.8,
                delay: 0.9,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#078F88]">
              Request a Quote
            </p>
            <h2
              id="quote-form-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[#102D4F] sm:text-3xl"
            >
              Tell us what you&apos;re looking for
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-[#66778A]">
              Add a few details and our team can understand your merchandise
              requirement.
            </p>

            <form
              className="mt-6"
              noValidate
              onSubmit={(event) =>
                handleSubmit(
                  event,
                  setToastErrors,
                  setIsSubmitting,
                  setSubmissionStatus,
                )
              }
            >
              <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-[#344A63]">
                  Name <span className="text-[#078F88]">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63]">
                  Company Name <span className="text-[#078F88]">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="companyName"
                    autoComplete="organization"
                    placeholder="Your company"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63]">
                  Email Address <span className="text-[#078F88]">*</span>
                  <input
                    className={fieldClassName}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63]">
                  Mobile Number <span className="text-[#078F88]">*</span>
                  <input
                    className={fieldClassName}
                    type="tel"
                    name="mobile"
                    autoComplete="tel"
                    placeholder="Your contact number"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63] sm:col-span-2">
                  Product Requirement <span className="text-[#078F88]">*</span>
                  <textarea
                    className={`${fieldClassName} min-h-24 resize-y`}
                    name="productRequirement"
                    placeholder="Tell us which products you need"
                    rows={3}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63]">
                  Approximate Quantity
                  <input
                    className={fieldClassName}
                    type="text"
                    name="quantity"
                    inputMode="numeric"
                    placeholder="e.g. 100 units"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63]">
                  Budget{" "}
                  <span className="font-normal text-[#7C8B9B]">(Optional)</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="budget"
                    placeholder="Your approximate budget"
                  />
                </label>

                <label className="block text-sm font-semibold text-[#344A63] sm:col-span-2">
                  Additional Requirements
                  <textarea
                    className={`${fieldClassName} min-h-24 resize-y`}
                    name="additionalRequirements"
                    placeholder="Branding, delivery timeline or other details"
                    rows={3}
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#079E96] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#087F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#079E96] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {isSubmitting ? "Sending..." : "Request a Quote"}
                {isSubmitting ? (
                  <LoaderCircle size={17} className="animate-spin" aria-hidden="true" />
                ) : (
                  <ArrowRight size={17} aria-hidden="true" />
                )}
              </button>
              <p
                className={`mt-3 text-xs leading-5 ${
                  submissionStatus?.type === "error"
                    ? "text-[#B91C1C]"
                    : submissionStatus?.type === "success"
                      ? "text-[#087F79]"
                      : "text-[#7C8B9B]"
                }`}
                role={submissionStatus?.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {submissionStatus?.message ||
                  "Submitting sends your enquiry to our team."}
              </p>
            </form>
          </motion.section>
        </div>
      </section>
      <img
        src="/images/banner.png"
        alt="AF Creation corporate apparel, gifting and branded merchandise"
        className="block h-auto w-full lg:hidden"
      />
      </main>
    </MotionConfig>
   );
}
