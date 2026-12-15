export const publicBusiness = {
  founder: "Princess Kingsley",
  founderRole: "Founder, The Brand Fixer / Brixer",
  portrait: "/assets/imgs/author/white-suit.png",
  officePortrait: "/assets/imgs/author/green-suit.png",
  welcomePortrait: "/assets/imgs/author/crops/princess-kingsley-waving-in-green-16.png",
  deliveryPortrait: "/assets/imgs/author/crops/excited-brand-fixer-pointing-down-left-12.png",
} as const;

// Replace each URL here when the final page-specific clips are ready.
// Each slot is independent of the homepage videos in site.ts.
export const trustPageVideos = {
  about: {
    url: "https://www.facebook.com/reel/2195491477910191/",
    title: "From The Brand Fixer",
    caption: "Get to know the business behind Brixer.",
  },
  office: {
    url: "https://www.facebook.com/reel/993520380405828/",
    title: "A moment with The Brand Fixer",
    caption: "More from the people behind your business essentials.",
  },
  officeMore: {
    url: "https://www.facebook.com/reel/2245690646212097/",
    title: "More from Brixer",
    caption: "Watch another update from The Brand Fixer.",
  },
  delivery: {
    url: "https://www.facebook.com/share/r/1GrbYVAEG6/",
    title: "From The Brand Fixer",
    caption: "A closer look at our work with business documents.",
  },
} as const;
