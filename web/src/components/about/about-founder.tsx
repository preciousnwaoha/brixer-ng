import { publicBusiness, trustPageVideos } from "@/config/trust-pages";
import { TrustVideo } from "@/components/content/trust-video";
import { GrowthEnquiryLink } from "@/components/home/growth-enquiry-link";

export function AboutFounder() {
  return <section id="princess-kingsley" className="bg-[#121816] py-16 text-alt-mint sm:py-24">
    <div className="shell grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
      <div><h2 className="display-title text-4xl font-bold sm:text-6xl">Meet Princess.</h2><p className="mt-6 max-w-xl text-lg leading-8 text-alt-mint/85">{publicBusiness.founder} is the founder of The Brand Fixer, the business behind Brixer.</p><p className="mt-5 max-w-xl text-base leading-8 text-alt-mint/65">From registration and compliance to websites and online visibility, our work is about helping business owners get important things done. Brixer gives that work an online home, with clear services and a way to follow your order.</p><p className="mt-5 max-w-xl text-base leading-8 text-alt-mint/65">You can start online and still reach the people helping with your business.</p><GrowthEnquiryLink className="mt-8" message="Hi Princess, I’d like to learn more about how The Brand Fixer can help my business.">Talk to our team</GrowthEnquiryLink></div>
      <div className="rounded-[2rem] border border-white/10 bg-white/5 px-6 py-8 text-alt-mint/75 sm:px-10"><TrustVideo video={trustPageVideos.about} /></div>
    </div>
  </section>;
}
