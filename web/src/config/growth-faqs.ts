import type { Faq } from "./faqs";

export const growthFaqs: Record<string, readonly Faq[]> = {
  "get-a-website": [
    { id: "website-scope", question: "What pages and features will my website include?", answer: "We agree the pages, features and content responsibilities around your business goals before work starts. Tell us what customers need to do on the site so we can recommend a suitable scope." },
    { id: "website-ownership", question: "What about the domain, hosting and ongoing support?", answer: "Domain registration, hosting, access, ownership, revisions and ongoing support are covered in the proposal. We’ll clarify what is included and what has a separate or recurring cost before you agree to the work." },
  ],
  "run-meta-ads": [
    { id: "ad-spend", question: "Is advertising spend included in the management fee?", answer: "We confirm the advertising budget and management fee separately in your proposal. The agreed scope explains what you pay for campaign work and what goes towards showing the ads." },
    { id: "ad-assets", question: "Who provides the account, creative and reporting?", answer: "We agree account access, creative responsibilities and reporting before the campaign starts. Tell us what you already have, including your Facebook or Instagram presence, so the plan fits your business." },
  ],
  "rank-online": [
    { id: "seo-results", question: "Can you guarantee a search ranking or an AI mention?", answer: "No. Search engines and AI platforms decide what they display. We focus on useful content, technical improvements and clear business information to support your visibility." },
    { id: "seo-scope", question: "Is SEO a one-time service or ongoing work?", answer: "The scope depends on your site and goals. We confirm the work, access needed, reporting and whether support is one-time or ongoing in your proposal." },
  ],
  "ai-automation": [
    { id: "automation-tasks", question: "What can you help automate?", answer: "Start with a task your team repeats, such as sorting enquiries or moving information between tools. We review the process and agree what can be automated, the required access and where human review is needed." },
    { id: "automation-costs", question: "Are software subscriptions included?", answer: "We identify any tools, subscriptions and usage costs in the agreed scope. Setup, testing, handover and ongoing support are clarified before work starts." },
  ],
  "google-business-listing": [
    { id: "listing-verification", question: "Can you guarantee Google will verify my listing?", answer: "Google controls eligibility and verification. We help prepare accurate business information and support the setup process, but Google makes the final decision." },
    { id: "existing-listing", question: "Can you help with a listing I already have?", answer: "Yes. Share the existing listing and explain what needs attention. We’ll review the information and access available, then agree the work with you." },
  ],
};
