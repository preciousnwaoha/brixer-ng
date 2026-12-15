export type WebsiteProject = {
  name: string;
  src: string;
  href: string;
  alt: string;
};

// Add screenshots to public/assets/imgs/websites, then append a project here.
// This order is also the automatic stack's rotation order.
export const websiteProjects: readonly WebsiteProject[] = [
  {
    name: "Mide’s Kitchen",
    src: "/assets/imgs/websites/mideskitchen-dot-food.png",
    href: "https://mideskitchen.food",
    alt: "Food ordering website with Nigerian dishes and a menu for Mide’s Kitchen",
  },
  {
    name: "HumanJobHunter",
    src: "/assets/imgs/websites/humanjobhunter-dot-com.png",
    href: "https://humanjobhunter.com",
    alt: "HumanJobHunter website introducing its personal job application service",
  },
  {
    name: "Includda",
    src: "/assets/imgs/websites/includda-dot-com.png",
    href: "https://includda.com",
    alt: "Includda website empowering healthcare with seamless financing, insurance, and procurement solutions",
  }
];

export const growthEnquiryMessage =
  "Hi, I’d like help with my website, Meta ads, online visibility, AI automation or Google business listing. Can we discuss what my business needs?";

export const growthServices = [
  {
    id: "get-a-website",
    name: "Get a Website",
    description:
      "Give customers a clear picture of your business and an easy way to take the next step. We design and build a website around what you sell and how your customers buy.",
    benefits: [
      "A responsive website that is easy to use on phones and larger screens.",
      "Clear pages for your services or products, with useful content and a design that fits your brand.",
      "Simple paths to enquire, call, message you on WhatsApp or make a purchase, depending on your needs.",
    ],
    enquiryMessage:
      "Hi, I’m interested in getting a website for my business. Can we discuss what I need?",
    cta: "Discuss my website",
  },
  {
    id: "run-meta-ads",
    name: "Run Meta Ads",
    description:
      "Put your business in front of potential customers on Facebook and Instagram. We help plan, set up and manage campaigns around a clear goal, whether that is more enquiries, website visits or sales.",
    benefits: [
      "Campaign planning and audience targeting based on your offer and business goals.",
      "Ad creative and messaging that give people a clear reason to take action.",
      "Tracking, reporting and ongoing optimisation so decisions are based on campaign performance.",
    ],
    enquiryMessage:
      "Hi, I’d like help running Meta ads for my business. Can we discuss my goals and budget?",
    cta: "Discuss my ads",
  },
  {
    id: "rank-online",
    name: "SEO, GEO, & AEO",
    description:
      "Help people discover your business when they search for what you offer. We work on your website’s SEO and the clarity of your business information to support visibility in search and AI-assisted answers.",
    benefits: [
      "Technical and on-page SEO that helps search engines understand your website.",
      "Useful content built around the questions your potential customers actually ask.",
      "Clear, consistent business information and structured data where appropriate, supporting search and AI visibility over time.",
    ],
    enquiryMessage:
      "Hi, I’d like help with SEO and visibility in AI-assisted search. Can we discuss how customers find my business?",
    cta: "Discuss my online visibility",
  },
  {
    id: "ai-automation",
    name: "AI Automation",
    description:
      "Save time on repetitive tasks with AI-assisted workflows built around how your business operates.",
    benefits: [
      "Review recurring tasks and map out a workflow suited to your business.",
      "Set up AI-assisted workflows around the process and scope we agree.",
      "Test the automation and guide your team through using it before handover.",
    ],
    enquiryMessage:
      "Hi, I’m interested in AI automation for my business. Can we discuss the tasks I’d like to automate?",
    cta: "Discuss my automation",
  },
  {
    id: "google-business-listing",
    name: "Google Bis Listing",
    description:
      "Help customers find accurate information about your business with a clear, complete Google business listing.",
    benefits: [
      "Set up the listing with clear business details and relevant categories.",
      "Review contact information, opening hours and service details for accuracy.",
      "Update listing information so it stays consistent with your business.",
    ],
    enquiryMessage:
      "Hi, I’d like help setting up or improving my Google business listing. Can we discuss my business?",
    cta: "Discuss my Google listing",
  },
] as const;
