import Image from "next/image";
import { RevealSection } from "@/components/landing/reveal-section";
import { softCardShadow, StarRating } from "@/components/landing/catalog-shared";
import type { PublicTestimonial } from "@/core/testimonials/public-api";
import { publicTestimonialsApi } from "@/infrastructure/testimonials/http-public-testimonials-api";
import { AnimatedMessage } from "@/components/feedback/animated-message";

const fallbackAvatar = "/testimonials/avatar.jpg";

async function loadStories() {
  try {
    const response = await publicTestimonialsApi.list({ page: 1, size: 10 });
    const rows = response.data?.data;
    if (!response.success || !Array.isArray(rows)) {
      return { items: [] as PublicTestimonial[], error: response.message || "Could not load stories." };
    }
    return { items: rows.filter((story) => story.visible !== false), error: "" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load stories.";
    return { items: [] as PublicTestimonial[], error: message };
  }
}

export async function ReaderStories() {
  const stories = await loadStories();

  return (
    <RevealSection className="px-6 pt-12 pb-16 sm:px-10 lg:px-14" aria-labelledby="reader-stories">
      <div className="landing-piece mx-auto max-w-[1180px]">
        <h2
          id="reader-stories"
          className="text-center font-serif text-[30px] leading-[1.5] font-bold text-[#1a1d21] sm:text-[42px]"
        >
          Words From Readers Whose Lives Were Marked
        </h2>
        <p className="mx-auto mt-2 max-w-[640px] text-center text-[16px] leading-7 text-[#8d939c] sm:text-[17px]">
          Real stories from people who found clarity, courage, and change in these pages.
        </p>
      </div>
      <AnimatedMessage message={stories.error} className="mx-auto mt-8 max-w-[1180px] text-center text-sm text-danger" />
      {!stories.error && stories.items.length === 0 ? (
        <p className="mx-auto mt-8 max-w-[1180px] text-center text-sm text-[#8d939c]">No stories to show yet.</p>
      ) : null}
      {stories.items.length > 0 ? (
        <div className="mt-8 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="landing-stagger mx-auto flex w-max gap-4">
            {stories.items.map((story) => (
              <article
                key={story.id}
                className={`w-[min(84vw,400px)] shrink-0 rounded-[16px] bg-[#f5f6fa] p-6 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-9 ${softCardShadow}`}
              >
                <StarRating />
                <p className="mt-6 text-[16px] leading-[26px] text-[#02033b]/60">{story.message}</p>
                <div className="mt-4 flex items-center gap-2.5">
                  <Image
                    src={story.imageUrl || fallbackAvatar}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="size-8 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[13px] font-extrabold text-[#1c2433]">{story.name}</p>
                    <p className="text-[11.5px] text-[#8d939c]">{story.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </RevealSection>
  );
}
