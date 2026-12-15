import { ImageReview, TextReview, VideoReview } from "@/types";
import review1 from "@/components/reviews/images/review-1.jpg";
import review2 from "@/components/reviews/images/review-2.jpg";
import review3 from "@/components/reviews/images/review-3.jpg";

export type Review = (TextReview | VideoReview | ImageReview)

export const reviewMarqueeConfig = { fallbackPixelsPerSecond: 36 } as const;

export const reviews: Review[] = [
  {
    quote: "I registered my business name in under 3 hours. Brixer made me feel like I had a whole compliance team on my side.",
    customer: "Adaeze Okonkwo",
    role: "CEO, AdaStyle Lagos",
    initials: "AO"
  },
  {
    quote: "The progress bar is everything. I always knew exactly where my LTD registration was, and my documents came straight to my dashboard.",
    customer: "Emmanuel Musa",
    role: "Founder, TechBridge Nigeria",
    initials: "EM"
  },
 {
    title: "Some title",
    customer: "Adaeze Okonkwo",
    role: "CEO, AdaStyle Lagos",
    provider: "youtube",
    videoUrl: "https://youtube.com/shorts/L-zXQJE6EMo?si=qpBjXKynD8UAVgBV",
    thumbnail: "/images/reviews/adaeze.jpg",
  },
  {
    imgSrc: review1.src,
    alt: "Customer testimonial screenshot",
    title: "Excellent service",
    customer: "Business owner",
  },
   {
    quote: "The progress bar is everything. I always knew exactly where my LTD registration was, and my documents came straight to my dashboard.",
    customer: "Emmanuel Musa",
    role: "Founder, TechBridge Nigeria",
    initials: "EM"
  },
  {
    title: "A Smooth Registration Process",
    customer: "Emmanuel Musa",
    provider: "facebook",
    videoUrl: "https://www.facebook.com/reel/1094750583429588/",
  },
   {
    quote: "The progress bar is everything. I always knew exactly where my LTD registration was, and my documents came straight to my dashboard.",
    customer: "Emmanuel Musa",
    role: "Founder, TechBridge Nigeria",
    initials: "EM"
  },
  {
    imgSrc: review2.src,
    alt: "Customer feedback",
    title: "A smooth registration process",
    customer: "Business owner",
  },

  {
    title: "A Smooth Registration Process",
    customer: "Emmanuel Musa",
    provider: "tiktok",
    videoUrl: "https://www.tiktok.com/@htx_studio/video/7686572987922795806",
  },
   {
    imgSrc: review3.src,
    alt: "Customer testimonial",
    title: "Great value for money",
    customer: "Business owner",
  },
  {
    quote: "I referred four clients and withdrew ₦12,000 last month. The referral programme has become a useful side income.",
    customer: "Fatima Kabiru",
    role: "Business Consultant, Abuja",
    initials: "FK"
  },
  {
    title: "A Smooth Registration Process",
    customer: "Emmanuel Musa",
    provider: "tiktok",
    videoUrl: "https://www.tiktok.com/@htx_studio/video/7686572987922795806",
  },

];

