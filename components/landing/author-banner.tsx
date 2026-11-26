import Image from "next/image";
import { brandButton } from "@/components/landing/catalog-shared";
import { RevealSection } from "@/components/landing/reveal-section";

export function AuthorBanner() {
  return (
    <RevealSection
      id="learn-more"
      className="relative isolate flex min-h-[380px] scroll-mt-[100px] sm:min-h-[460px] items-center justify-center overflow-hidden bg-[#101412] text-white"
      aria-labelledby="author-banner"
    >
      <Image
        src="/afl-banner.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover [object-position:center_8%]"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="landing-stagger relative z-10 mx-auto flex max-w-[760px] flex-col items-center px-6 py-16 text-center">
        <h2
          id="author-banner"
          className="font-serif text-[34px] leading-[1.5] font-bold text-white sm:text-[42px]"
        >
          One Voice, Many Lives Changed
        </h2>
        <p className="mt-4 max-w-[640px] text-[16px] leading-[1.5] font-medium text-white/90 sm:text-[20px]">
          For over a decade, Femi Lazarus has written and spoken into the lives of thousands, equipping
          them with practical wisdom for faith, leadership, growth, and purposeful living.
        </p>
        <a href="/about" className={`mt-6 ${brandButton}`}>
          Meet The Author
        </a>
      </div>
    </RevealSection>
  );
}
