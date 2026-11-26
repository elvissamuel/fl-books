import { landingCard, sectionPadding } from "@/components/landing/catalog-shared";
import { RevealSection } from "@/components/landing/reveal-section";

const reasons = [
  {
    number: "01",
    title: "Fast, Reliable Delivery",
    body: "Track your order from checkout to your doorstep",
  },
  {
    number: "02",
    title: "Secure Checkout, Any Currency",
    body: "Shop confidently in your local currency",
  },
  {
    number: "03",
    title: "100% Authentic Copies",
    body: "Every book sourced and verified directly",
  },
  {
    number: "04",
    title: "Real Reader Support",
    body: "A team that actually answers when you reach out",
  },
] as const;

export function WhyShop() {
  return (
    <RevealSection className={`py-20 ${sectionPadding}`} aria-labelledby="why-shop">
      <div className="landing-piece">
        <h2
          id="why-shop"
          className="text-center font-serif text-[32px] leading-[1.5] font-bold text-[#111111] sm:text-[42px]"
        >
          Why Shop With Us
        </h2>
        <p className="mx-auto mt-2 max-w-[980px] text-center text-[16px] leading-[1.5] text-[#111111]/80 sm:text-[20px]">
          Every book, every order, every delivery, handled with the same care you&apos;ll find in the
          pages themselves.
        </p>
      </div>
      <div className="landing-stagger mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {reasons.map((reason) => (
          <article
            key={reason.number}
            className={`relative h-[268px] overflow-hidden bg-[#f5f6fa] transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${landingCard}`}
          >
            <p className="absolute inset-x-0 top-0 text-center text-[128px] leading-[1.5] font-bold text-brand/50">
              {reason.number}
            </p>
            <div className="absolute inset-x-0 top-[116px] flex h-[152px] flex-col justify-center rounded-[5px] bg-[#f5f6fa] px-[11px] text-center">
              <h3 className="text-[20px] leading-[1.5] font-bold text-[#111111]">{reason.title}</h3>
              <p className="mt-1.5 text-[16px] leading-[1.5] text-[#111111]">{reason.body}</p>
            </div>
          </article>
        ))}
      </div>
    </RevealSection>
  );
}
