import LegalPage from "../components/LegalPage";

const sections = [
  {
    heading: "About these terms",
    paragraphs: [
      "These terms apply to your use of the AF Creation website and the information on it. AF Creation provides corporate merchandise, promotional products and gifting sourcing services.",
    ],
  },
  {
    heading: "Product information and quotations",
    paragraphs: [
      "Product images and descriptions are for general reference. Colours, materials, specifications and availability may vary by supplier and customization. Prices, minimum quantities, artwork, taxes, delivery estimates and payment terms will be confirmed in a written quotation.",
      "A website enquiry is a request for information, not an accepted order. An order is confirmed only after the details and terms have been agreed in writing by AF Creation.",
    ],
  },
  {
    heading: "Customization and customer materials",
    paragraphs: [
      "You are responsible for checking and approving artwork, spellings, quantities and product specifications before production. You confirm that you have the rights and permissions needed for any logos, artwork or other materials you provide.",
      "You give AF Creation permission to use those materials only as needed to prepare your quotation and fulfil your requested order.",
    ],
  },
  {
    heading: "Changes, cancellations and delivery",
    paragraphs: [
      "Any changes or cancellation requests after order confirmation are subject to written agreement and may involve costs already incurred. Delivery dates are estimates unless specifically confirmed in writing; timing may depend on supplier availability, customization and logistics.",
    ],
  },
  {
    heading: "Website content and third-party links",
    paragraphs: [
      "Website text, branding and imagery belong to AF Creation or their respective rights holders and may not be reused without permission. Links to external services are provided for convenience; AF Creation does not control those services or their content.",
    ],
  },
  {
    heading: "Liability and changes to these terms",
    paragraphs: [
      "To the extent permitted by applicable law, AF Creation is not responsible for indirect loss arising from use of this informational website. These terms do not limit any rights or responsibilities that cannot legally be excluded.",
      "We may update these terms by posting a revised version on this page. The version displayed here applies from the date it is posted.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about these terms, contact AF Creation at info@afcreation.co.in or visit our Contact Us page.",
    ],
  },
];

export default function TermsAndConditions() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Please read these terms before using our website or requesting corporate merchandise, promotional products or gifting services."
      sections={sections}
    />
  );
}
