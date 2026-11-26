import { ChevronRight, Star } from "lucide-react";

export const catalogCanvas = "#f4f5f9";
export const catalogOrange = "#f47832";
export const bookCrop = "[object-view-box:inset(11.6%_20.8%_4.6%_27.4%)]";

const buttonBase =
  "inline-flex h-[43px] shrink-0 items-center justify-center gap-2 rounded-[5px] px-6 font-button text-[16px] leading-[25px] font-medium whitespace-nowrap text-white transition-colors duration-300 ease-out disabled:opacity-60";

export const brandButton = `${buttonBase} bg-brand hover:bg-brand-hover`;
export const orangeButton = `${buttonBase} bg-[#fe7e48] hover:bg-[#ef6d36]`;

export const sectionPadding = "px-6 sm:px-10 lg:px-[70px]";
export const bleedToSectionEdge = "-mx-6 px-6 sm:-mx-10 sm:px-10 lg:-mx-[70px] lg:px-[70px]";
export const softCardShadow = "shadow-[4px_4px_250px_4px_rgba(0,0,0,0.1)]";
export const landingCard = `rounded-[10px] border border-[#ebebeb] ${softCardShadow}`;

export function SectionHeading({
  id,
  title,
  subtitle,
  href,
}: {
  id: string;
  title: string;
  subtitle: string;
  href: string;
}) {
  return (
    <div className="landing-piece mb-8 flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h2
          id={id}
          className="inline-block font-serif text-[26px] leading-[1.5] font-bold text-brand sm:text-[32px]"
        >
          {title}
          <span className="mt-2 block h-[5px] w-full bg-[#fe7e48]" />
        </h2>
        <p className="mt-2 text-[16px] leading-[1.5] font-medium text-[#111111]/80 sm:text-[20px]">{subtitle}</p>
      </div>
      <a
        href={href}
        className="inline-flex h-[43px] shrink-0 items-center gap-1 rounded-[5px] font-button text-[16px] leading-[25px] font-medium whitespace-nowrap text-[#111111] underline underline-offset-4 transition-colors duration-300 ease-out hover:text-brand"
      >
        See All
        <ChevronRight className="size-4" />
      </a>
    </div>
  );
}

export function StarRating() {
  return (
    <div className="flex gap-0.5 text-[#f5b301]" aria-label="5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="size-3.5 fill-current" strokeWidth={0} />
      ))}
    </div>
  );
}

export function PriceLine() {
  return (
    <p className="flex items-baseline gap-2">
      <span className="font-serif text-[15px] font-bold text-[#f47832]">N8,500</span>
      <span className="text-[12px] text-[#b0b6bf] line-through">$17.00 USD</span>
    </p>
  );
}
