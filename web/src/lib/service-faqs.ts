import type { ServiceDefinition } from "@/types";
import type { Faq } from "@/config/faqs";
import { installmentEligible } from "@/lib/commerce";

export function serviceFaqs(service: ServiceDefinition): Faq[] {
  const requirements = service.formFields.filter((field) => field.required).map((field) => field.label);
  const items: Faq[] = [
    {
      id: "included", question: `What is included in ${service.shortName}?`,
      answer: service.included.length ? `This package includes: ${service.included.join("; ")}. Physical copies, delivery and any additional work are confirmed separately where applicable.` : "Contact the team to confirm the scope of this service before starting an order.",
    },
    {
      id: "required-information", question: "What information will I need to provide?",
      answer: requirements.length ? `The current starting requirements are: ${requirements.join("; ")}. Submit these through your order after payment. The team will request any further information needed for your application.` : "The team will confirm what is needed for your application. Submit requested information through the relevant order in your dashboard.",
    },
    {
      id: "payment", question: "Can I start this service with 50% payment?",
      answer: installmentEligible(service) ? "Yes. This service currently qualifies for 50% upfront payment. Work can continue while a balance remains, but the service item must be fully paid before its completed documents can be downloaded." : "This service is currently paid in full. Your cart shows the amount due before you continue to payment.",
    },
  ];

  if (["BN", "LTD"].includes(service.code)) items.push({
    id: "business-structure", question: "Should I choose a Business Name or an LTD?",
    answer: "A Business Name registers the name used by a sole proprietor or partnership. An LTD incorporates a separate company. The right choice depends on how you want to own and run your business. Compare both packages or contact us for help choosing.",
    links: [{ label: service.code === "BN" ? "View LTD registration" : "View Business Name registration", href: service.code === "BN" ? "/services/limited-company" : "/services/business-name" }],
  });
  if (service.code.startsWith("NGO-")) items.push({
    id: "ngo-packages", question: "How do the NGO packages differ?",
    answer: "Compare the inclusions for Standard and Executive before choosing. Your selected package’s scope is listed on this page. The team can help confirm which option fits your organisation and what information is needed from its trustees.",
    links: [{ label: service.code === "NGO-S" ? "View Executive" : "View Standard", href: service.code === "NGO-S" ? "/services/ngo-executive" : "/services/ngo-standard" }],
  });
  if (service.category === "ip") items.push({
    id: "trademark-class", question: "Is trademark registration the same as CAC registration?",
    answer: "No. Registering a business with CAC does not automatically register its trademark. A trademark application relates to the goods or services identified in a class. We’ll help clarify the proposed mark, relevant class and package scope before proceeding.",
    links: [{ label: "Trademark information from IPO Nigeria", href: "https://iponigeria.fmiti.gov.ng/faqs/" }],
  });
  if (service.code === "TIN") items.push({
    id: "existing-tax-id", question: "What if I already have a Tax ID?",
    answer: "Contact us before ordering if you already have a Tax ID or are unsure whether one exists. The team can help clarify whether retrieval is the right service for your situation.",
    links: [{ label: "Ask about Tax ID retrieval", href: "/contact" }],
  });
  if (service.category === "banking") items.push({
    id: "bank-approval", question: "Is opening the account guaranteed?",
    answer: "This service supports an account-opening request. The bank carries out its own checks and makes the approval decision. The team will explain any information or documents the bank requests.",
  });
  items.push({
    id: "documents", question: "How will I receive the completed documents?",
    answer: "Any completed files supplied through Brixer are available in your dashboard when the service is completed, the files are released and the item is fully paid. Ask about available physical copies and location-based delivery separately.",
    links: [{ label: "Document delivery", href: "/delivery" }],
  });
  return items;
}
