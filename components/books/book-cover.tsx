import Image from "next/image";
import { BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export function BookCover({
  src,
  title,
  className,
}: {
  src: string | null;
  title: string;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={40}
        height={56}
        unoptimized
        className={cn("h-14 w-10 shrink-0 rounded-[3px] object-cover", className)}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={`No cover for ${title}`}
      className={cn(
        "inline-flex h-14 w-10 shrink-0 items-center justify-center rounded-[3px] bg-neutral-100 text-neutral-400",
        className,
      )}
    >
      <BookOpen className="size-4" strokeWidth={1.75} />
    </span>
  );
}
