import type { TestimonialListQuery } from "@/core/testimonials/private-api";

export const testimonialKeys = {
  all: ["testimonials"] as const,
  privateList: (query: TestimonialListQuery) =>
    [...testimonialKeys.all, "private", query] as const,
  detail: (testimonialId: string) => [...testimonialKeys.all, "detail", testimonialId] as const,
};
