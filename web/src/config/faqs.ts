export type Faq = {
  id: string;
  question: string;
  answer: string;
  links?: readonly { label: string; href: string }[];
};

export type FaqGroup = { id: string; title: string; description: string; items: readonly Faq[] };

export const homeFaqs: readonly Faq[] = [
  {
    id: "choose-a-service", question: "How do I know which service I need?",
    answer: "Start with what you want to do: register a business or organisation, protect a brand, handle tax-related requirements, or grow your online presence. Each service page explains its scope. If you’re unsure, message us before choosing.",
    links: [{ label: "Compare services", href: "/services" }, { label: "Ask our team", href: "/contact" }],
  },
  {
    id: "nationwide", question: "Can I use Brixer from anywhere in Nigeria?",
    answer: "Yes. Choose and pay for a service online, submit the requested information through your order, and follow its progress without coming to our office. Physical document delivery can be arranged across Nigeria.",
    links: [{ label: "Document delivery", href: "/delivery" }],
  },
  {
    id: "inclusions", question: "What is included in the price?",
    answer: "Check the inclusions on your selected service page before paying. Physical copies, delivery and any additional work are confirmed separately where applicable. Delivery charges depend on the destination.",
    links: [{ label: "View services and inclusions", href: "/services" }],
  },
  {
    id: "requirements", question: "What information and documents will I need?",
    answer: "Each service page lists the information needed to get started. After payment, open your order to submit the requested details and documents securely. If the team needs anything else, the request appears with your order.",
    links: [{ label: "Find your service", href: "/services" }],
  },
  {
    id: "processing-time", question: "How long does a service take?",
    answer: "Your selected service page shows its current processing estimate. This depends on receiving the required information and any checks by the relevant authority. Follow your order for progress and requests from the team.",
    links: [{ label: "View service information", href: "/services" }],
  },
  {
    id: "after-payment", question: "What happens after I pay?",
    answer: "You can pay as a guest. After payment is confirmed, sign in using your checkout contact details, open the order and enter the requested information. Your dashboard shows the stages from review and filing through to completion.",
    links: [{ label: "View my orders", href: "/dashboard/orders" }],
  },
  {
    id: "half-payment", question: "How does the 50% payment option work?",
    answer: "Eligible services priced at ₦10,000 or more can start with half payment. Other items are paid in full. Work can continue while a balance remains, but each item must be fully paid before its completed documents can be downloaded.",
    links: [{ label: "Explore services", href: "/services" }],
  },
  {
    id: "receive-documents", question: "How will I receive my completed documents?",
    answer: "Released documents are available in your private dashboard once the service is completed and fully paid. If you need physical copies or delivery, contact us or check the options available in your order. Delivery is arranged separately based on location.",
    links: [{ label: "How document delivery works", href: "/delivery" }],
  },
  {
    id: "application-changes", question: "What if my preferred name is unavailable or my application needs changes?",
    answer: "The team will explain what needs changing and request the relevant information through your order. If a name is unavailable, you may need to provide alternatives. Approval decisions remain with the relevant authority.",
    links: [{ label: "Get order help", href: "/contact" }],
  },
  {
    id: "cancel-refund", question: "Can I change or cancel an order?",
    answer: "Contact us with your order reference as soon as possible. The available options depend on the work already carried out and any external submissions or charges. Our refund policy explains how requests are reviewed.",
    links: [{ label: "Read the refund policy", href: "/refund-policy" }, { label: "Contact support", href: "/contact" }],
  },
];

export const officeFaqs: readonly Faq[] = [
  {
    id: "office-address", question: "Where is your office?",
    answer: "You’ll find us at Office C3, MIB Plaza, ground floor, opposite Oando in Gwarinpa, Abuja, Nigeria. Call or WhatsApp us if you need help finding the office.",
    links: [{ label: "Contact details", href: "/contact" }],
  },
  {
    id: "remote-service", question: "Do I need to visit to use Brixer?",
    answer: "No. Start an order, submit the required information and follow progress online. Our team is also available by email, phone and WhatsApp.",
    links: [{ label: "Explore services", href: "/services" }],
  },
  {
    id: "document-collection", question: "Can I ask about collecting my documents?",
    answer: "Yes. Send us your order reference so we can confirm which physical documents are available and help with collection or delivery.",
    links: [{ label: "Document delivery", href: "/delivery" }],
  },
];

export const deliveryFaqs: readonly Faq[] = [
  {
    id: "delivery-coverage", question: "Do you deliver documents nationwide?",
    answer: "Yes. Physical document delivery can be arranged across Nigeria. Share your location and order reference with us so we can confirm the arrangements for your documents.",
    links: [{ label: "Ask about your delivery", href: "/contact" }],
  },
  { id: "delivery-cost", question: "How much does delivery cost?", answer: "Delivery charges depend on your location and what is being sent. We confirm the charge separately before you pay for delivery." },
  {
    id: "physical-copies", question: "Are physical copies included with every service?",
    answer: "The documents supplied depend on your selected service. Check its inclusions and ask us about physical copies. The team will confirm what is available and any separate charge.",
    links: [{ label: "View service inclusions", href: "/services" }],
  },
  {
    id: "digital-downloads", question: "Where can I download my completed documents?",
    answer: "Sign in and open your order or document vault. Files become downloadable when they have been released, the service is completed and that service item is fully paid. A separate delivery request does not prevent access to paid, released digital documents.",
    links: [{ label: "Open my dashboard", href: "/dashboard" }],
  },
];

export const helpFaqGroups: readonly FaqGroup[] = [
  {
    id: "getting-started", title: "Choosing a service", description: "Understand your options before starting an order.",
    items: [homeFaqs[0], homeFaqs[1], homeFaqs[2], homeFaqs[3], homeFaqs[4], {
      id: "bank-account-included", question: "Is a business bank account included?",
      answer: "Some CAC packages include a bank-account opening request. Check the inclusions for your chosen package. A standalone request is also available. Each bank carries out its own checks and makes the approval decision.",
      links: [{ label: "Bank-account support", href: "/services/corporate-bank-account" }],
    }, {
      id: "business-name-or-ltd", question: "What is the difference between a Business Name and an LTD?",
      answer: "A Business Name registers the name used by a sole proprietor or partnership. An LTD incorporates a separate company. Compare the packages and talk to us about your ownership and business plans if you need help choosing.",
      links: [{ label: "Business Name", href: "/services/business-name" }, { label: "Limited company", href: "/services/limited-company" }],
    }],
  },
  {
    id: "payments", title: "Payments and account access", description: "Guest checkout, payment questions and signing in.",
    items: [homeFaqs[5], homeFaqs[6], {
      id: "payment-not-showing", question: "I was debited but my payment is not showing. What should I do?",
      answer: "Check the payment confirmation and your dashboard first. If the payment still does not appear, contact us with your payment reference and checkout email or phone number so we can check it. Never share your PIN, password or card security code.",
      links: [{ label: "Contact support", href: "/contact" }],
    }, {
      id: "duplicate-payment", question: "What should I do if I paid twice?",
      answer: "Send both payment references to our support email or WhatsApp. The team will check the transactions and explain the next step.",
      links: [{ label: "Get payment help", href: "/contact" }],
    }, {
      id: "account-access", question: "How do I access an order I paid for as a guest?",
      answer: "Use the email address or phone number entered at checkout to sign in. If you cannot access that contact or used a different email, ask support for help locating your order.",
      links: [{ label: "Sign in", href: "/login" }, { label: "Get account help", href: "/contact" }],
    }],
  },
  {
    id: "orders", title: "Orders and documents", description: "Submit information, follow progress and access your files.",
    items: [{
      id: "upload-information", question: "How do I submit my information and documents?",
      answer: "Open the relevant order in your dashboard and use its details or information-request area. Submit application documents there so they stay attached to the correct service item.",
      links: [{ label: "View my orders", href: "/dashboard/orders" }],
    }, {
      id: "order-status", question: "What do the order statuses mean?",
      answer: "Received confirms the order has started. Enter details means we need your information. Filing covers preparation, Submitted means the application has been sent, Processing means it is being handled, and Completed marks the finished service. Any issue or request for more information is shown alongside your order.",
      links: [{ label: "Check order progress", href: "/dashboard/orders" }],
    }, homeFaqs[8], {
      id: "correct-details", question: "Can I correct information I already submitted?",
      answer: "Contact us promptly with your order reference and the correction. What can be changed depends on the stage of the work. If the team requests new information, respond through that order.",
      links: [{ label: "Get order help", href: "/contact" }],
    }, deliveryFaqs[3], {
      id: "verify-documents", question: "How can I check the documents I receive?",
      answer: "Check that the names and other details match your application. Use the issuing authority’s verification process where available, or contact us with your order reference if something needs checking.",
      links: [{ label: "Contact our team", href: "/contact" }],
    }],
  },
  { id: "delivery", title: "Physical copies and delivery", description: "Receiving documents across Nigeria.", items: [deliveryFaqs[0], deliveryFaqs[1], deliveryFaqs[2], officeFaqs[2]] },
  {
    id: "business-and-support", title: "Brixer and support", description: "Who we are and how to reach us.",
    items: [{
      id: "brand-identity", question: "Is Brixer the same business as The Brand Fixer?",
      answer: "Yes. Brixer is the online home of The Brand Fixer, founded by Princess Kingsley. It brings our business registration, compliance and digital presence services together in one place.",
      links: [{ label: "About Brixer", href: "/about" }],
    }, officeFaqs[0], {
      id: "support-after-payment", question: "How do I get help after paying?",
      answer: "Reach us through the support email, phone number or WhatsApp link on our Contact page. Include your order reference so we can find the right service and help you.",
      links: [{ label: "Contact support", href: "/contact" }],
    }, {
      id: "personal-information", question: "How is my personal information handled?",
      answer: "Use your order’s secure submission area for application documents. Our privacy policy explains the information we collect and how it is used. Contact support if you have a question about your information.",
      links: [{ label: "Privacy policy", href: "/privacy" }],
    }, homeFaqs[9], {
      id: "raise-a-concern", question: "How do I raise a complaint?",
      answer: "Email or WhatsApp us with your order reference, a description of the concern and what you need help resolving. This gives the team the context to review it.",
      links: [{ label: "Contact details", href: "/contact" }],
    }],
  },
];
