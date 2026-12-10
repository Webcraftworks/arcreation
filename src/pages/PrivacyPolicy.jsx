import LegalPage from "../components/LegalPage";

const sections = [
  {
    heading: "Information you provide",
    paragraphs: [
      "When you contact us or request a quotation, you may provide your name, company, email address, phone number and details about the products, quantity, budget or customization you need.",
      "The quote form prepares a message in your email application. The information is sent to AF Creation only if you choose to send that email.",
    ],
  },
  {
    heading: "How we use your information",
    bullets: [
      "Respond to enquiries and prepare quotations.",
      "Discuss product options, customization, availability and delivery for a requested order.",
      "Maintain business records and respond to follow-up requests.",
    ],
  },
  {
    heading: "When information may be shared",
    paragraphs: [
      "We do not sell your personal information. We may share relevant enquiry or order details with manufacturing, sourcing or delivery partners when needed to prepare a quotation or fulfil a request. We may also disclose information where required by law.",
    ],
  },
  {
    heading: "Retention and security",
    paragraphs: [
      "We keep enquiry and order information only for as long as reasonably needed to handle the request, maintain business records or meet legal obligations. We take reasonable steps to protect information we hold, but no method of electronic storage or transmission can be guaranteed completely secure.",
    ],
  },
  {
    heading: "External services",
    paragraphs: [
      "Our website may link to services such as Google Maps, WhatsApp or social media platforms. If you use those links, the relevant service handles your information under its own privacy terms.",
    ],
  },
  {
    heading: "Your choices and requests",
    paragraphs: [
      "You can choose what information to include in an enquiry. To ask about, correct or request deletion of information you have shared with us, contact info@afcreation.co.in. We may need to retain certain records where the law requires it.",
    ],
  },
  {
    heading: "Updates and contact",
    paragraphs: [
      "We may update this policy by posting a revised version on this page. For privacy questions, contact info@afcreation.co.in or visit our Contact Us page.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains how AF Creation handles information you choose to share when you enquire about our corporate merchandise and sourcing services."
      sections={sections}
    />
  );
}
