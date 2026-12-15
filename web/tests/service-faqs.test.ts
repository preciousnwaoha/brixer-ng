import { describe, expect, it } from "vitest";
import { services } from "@/config/services";
import { serviceFaqs } from "@/lib/service-faqs";

const businessName = services.find((service) => service.code === "BN")!;

describe("service FAQs follow the current catalogue", () => {
  it("reflects changed inclusions and required fields without leaking optional requirements", () => {
    const updated = { ...businessName, included: ["New package inclusion"], formFields: [
      { id: "new", label: "Updated requirement", type: "text" as const, required: true },
      { id: "extra", label: "Optional information", type: "text" as const },
    ] };
    const faqs = serviceFaqs(updated);
    expect(faqs.find((faq) => faq.id === "included")?.answer).toContain("New package inclusion");
    expect(faqs.find((faq) => faq.id === "included")?.answer).not.toContain("CAC filing");
    const requirements = faqs.find((faq) => faq.id === "required-information")!.answer;
    expect(requirements).toContain("Updated requirement");
    expect(requirements).not.toContain("Optional information");
  });

  it.each([
    { enabled: true, price: 1_000_000, eligible: true },
    { enabled: true, price: 999_999, eligible: false },
    { enabled: false, price: 6_000_000, eligible: false },
  ])("matches checkout eligibility for $price kobo with eligibility $enabled", ({ enabled, price, eligible }) => {
    const answer = serviceFaqs({ ...businessName, installmentEligible: enabled, priceKobo: price }).find((faq) => faq.id === "payment")!.answer;
    expect(answer.startsWith("Yes.")).toBe(eligible);
    if (eligible) expect(answer).toContain("fully paid");
    else expect(answer).toContain("paid in full");
  });

  it("handles packages with no published inclusions or starting requirements", () => {
    const faqs = serviceFaqs({ ...businessName, included: [], formFields: [] });
    expect(faqs.find((faq) => faq.id === "included")?.answer).toContain("confirm the scope");
    expect(faqs.find((faq) => faq.id === "required-information")?.answer).toContain("confirm what is needed");
  });

  it("adds relevant service answers without borrowing unrelated claims", () => {
    for (const service of services) {
      const faqs = serviceFaqs(service);
      expect(new Set(faqs.map((faq) => faq.id)).size).toBe(faqs.length);
      expect(faqs.some((faq) => faq.id === "bank-approval")).toBe(service.category === "banking");
      expect(faqs.some((faq) => faq.id === "trademark-class")).toBe(service.category === "ip");
    }
  });
});
